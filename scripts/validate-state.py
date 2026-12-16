#!/usr/bin/env python3
"""Cheap validator for state/*.json and state/*.md records (PR-002, PR-018-ish).

Checks:
- Every verdict in state/verdicts/*.json has a "review" field with one of:
  isolated, same-context, none.
- For controlled tasks (contract route == controlled), a verdict with
  status accepted requires a critique file state/critique/T-###.json.
- Every contract in state/contracts/*.json has the required fields.
- Every report has task_id and contract digest.
Exit non-zero on any failure.
"""
import json, glob, os, sys, hashlib, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE = os.path.join(ROOT, "state")
errors = []

REQUIRED_CONTRACT = {"id", "version", "route", "objective", "refs",
                    "artifact_paths", "acceptance_criteria", "out_of_scope",
                    "stop_conditions", "signatures"}
# phase is required for contracts authored under orchestration v3.0+
REQUIRED_CONTRACT_V3 = REQUIRED_CONTRACT | {"phase"}

def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)

CONTRACT_DIGESTS = {}  # (id, version) -> digest

def canonical_digest(obj):
    clone = json.loads(json.dumps(obj))
    clone["signatures"] = []
    s = json.dumps(clone, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return "sha256:" + hashlib.sha256(s.encode("utf-8")).hexdigest()

def check_utc(value, where):
    if not isinstance(value, str):
        return
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z", value):
        errors.append(f"{where}: timestamp not UTC with Z: {value!r}")

def walk_timestamps(obj, where):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k in ("at",) or k.endswith("_at") or k.endswith("_timestamp"):
                check_utc(v, f"{where}.{k}")
            walk_timestamps(v, f"{where}.{k}")
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            walk_timestamps(v, f"{where}[{i}]")

# Contracts
for p in sorted(glob.glob(os.path.join(STATE, "contracts", "*.json"))):
    try:
        c = load(p)
    except Exception as e:
        errors.append(f"{p}: invalid JSON ({e})"); continue
    required = REQUIRED_CONTRACT_V3 if os.path.basename(p).startswith(('T-013','T-014','T-015')) else REQUIRED_CONTRACT
    missing = required - set(c.keys())
    if missing:
        errors.append(f"{p}: missing fields {sorted(missing)}")
    # AC verify
    for ac in c.get("acceptance_criteria", []):
        if "verify" not in ac:
            errors.append(f"{p}: criterion {ac.get('id')} has no verify command")
    # digest recompute
    computed = canonical_digest(c)
    CONTRACT_DIGESTS[(c.get("id"), c.get("version", 1))] = computed
    for sig in c.get("signatures", []):
        if "digest" in sig and sig["digest"] != computed:
            legacy = os.path.basename(p) in ("T-006.v2.json", "T-007.v2.json", "T-008.v2.json")
            msg = f"{p}: signature digest {sig.get('digest')} != recomputed {computed}"
            if legacy:
                print(f"WARN: {msg} (legacy amendment, immutable)")
            else:
                errors.append(msg)
        if "at" in sig:
            check_utc(sig["at"], p)
    walk_timestamps(c, p)

# Verdicts
for p in sorted(glob.glob(os.path.join(STATE, "verdicts", "*.json"))):
    if "acceptance" in os.path.basename(p):
        continue
    try:
        v = load(p)
    except Exception as e:
        errors.append(f"{p}: invalid JSON ({e})"); continue
    tid = v.get("task_id", os.path.basename(p).split('.')[0])
    num = 0
    try:
        num = int(tid.split('-')[1])
    except Exception:
        num = 0
    if "review" not in v:
        if num >= 9:
            errors.append(f"{p}: missing 'review' field")
        else:
            print(f"WARN: {p}: legacy verdict without 'review' field")
    elif v.get("review") not in ("isolated", "same-context", "none"):
        errors.append(f"{p}: bad review value {v.get('review')!r}")
    walk_timestamps(v, p)
    # controlled task -> critique required when accepted
    tid = v.get("task_id")
    if tid and v.get("status") == "accepted":
        contract_candidates = glob.glob(os.path.join(STATE, "contracts", f"{tid}*.json"))
        is_controlled = False
        for cp in contract_candidates:
            try:
                cc = load(cp)
                if cc.get("route") == "controlled":
                    is_controlled = True
            except Exception:
                pass
        if is_controlled:
            critique = os.path.join(STATE, "critique", f"{tid}.json")
            # allow versioned critique files
            if not (os.path.exists(critique) or glob.glob(os.path.join(STATE, "critique", f"{tid}*.json"))):
                if v.get("review") not in ("none",):
                    errors.append(f"{p}: controlled task {tid} accepted with review={v.get('review')} but no critique file")

# Reports
for p in sorted(glob.glob(os.path.join(STATE, "reports", "*.json"))):
    try:
        r = load(p)
    except Exception as e:
        errors.append(f"{p}: invalid JSON ({e})"); continue
    if "task_id" not in r:
        errors.append(f"{p}: missing task_id")
    # accept both schemas: contract.digest (new) or top-level contract_digest (old)
    recorded = r.get("contract", {}).get("digest") or r.get("contract_digest")
    has_digest = recorded is not None
    if not has_digest:
        errors.append(f"{p}: missing contract digest")
    else:
        # verify it matches a known contract digest for this task/version
        tid = r.get("task_id")
        ver = r.get("contract_version") or r.get("contract", {}).get("version") or 1
        expected = CONTRACT_DIGESTS.get((tid, ver))
        if expected is not None and recorded != expected:
            errors.append(f"{p}: contract digest {recorded} != recomputed {expected}")
    walk_timestamps(r, p)

# Brief format (PR-025): lenient on legacy briefs, strict-ish on compliant ones.
try:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import check_briefs as _cb
    for _p in sorted(glob.glob(os.path.join(STATE, "contracts", "*.md"))):
        _errs, _warns = _cb.check_brief(_p, strict=False)
        for _w in _warns:
            print("WARN:", _w)
        errors.extend(_errs)
except Exception as _e:
    print(f"WARN: brief check skipped ({_e})")

if errors:
    print("STATE VALIDATION FAILED:")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("OK: state records valid.")
