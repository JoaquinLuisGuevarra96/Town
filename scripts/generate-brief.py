#!/usr/bin/env python3
"""Generate a cold-instance brief template from a contract.

Usage: python scripts/generate-brief.py <contract.json> [output.md]
Writes state/contracts/<T-###>.brief.md by default.
"""
import json, sys, os

def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/generate-brief.py <contract.json> [output.md]", file=sys.stderr)
        sys.exit(2)
    contract_path = sys.argv[1]
    with open(contract_path, encoding="utf-8") as f:
        c = json.load(f)
    tid = c["id"]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join("state", "contracts", f"{tid}.brief.md")
    acs = "\n".join(f"- {a['id']}: {a['statement']}  (verify: {a.get('verify','director-judgement')})" for a in c.get("acceptance_criteria", []))
    paths = "\n".join(f"- {p}" for p in c.get("artifact_paths", []))
    oos = "\n".join(f"- {x}" for x in c.get("out_of_scope", [])) or "- (none)"
    stops = "\n".join(f"- {x}" for x in c.get("stop_conditions", [])) or "- (none)"
    refs = ", ".join(c.get("refs", [])) or "none"
    body = f"""# {tid} brief (cold instance)

Allowed files to read:
- {contract_path}
- PROJECT.md
- the files listed in artifact_paths below
- documents in context_refs

Do not read other files.

## Objective
{c.get('objective')}

## Refs
{refs}

## Artifact paths
{paths}

## Acceptance criteria
{acs}

## Out of scope
{oos}

## Stop conditions
{stops}

## Report format
Write the delivery report to state/reports/{tid}.json with: task_id, contract_version, contract_digest, builder (agent, fresh_context), artifacts_changed (path, digest, lines), criteria_results (id, status, evidence), deviations, gaps, risks, stop_condition_hit, confidence.
"""
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write(body)
    print(f"Wrote {out}")

if __name__ == "__main__":
    main()