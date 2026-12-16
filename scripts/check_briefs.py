#!/usr/bin/env python3
"""Brief format check (PR-025).

Every brief in state/contracts/*.md SHOULD:
- start with a line beginning with "Allow-list:" (or "Allow-list (" for the older
  parenthetical form), and
- end with a line that names its report path (state/reports/...json or
  state/critique/...json).

Usage:
    python scripts/check-briefs.py                 # scan all briefs (lenient: warn on missing Allow-list)
    python scripts/check-briefs.py <path> [...]    # check named briefs strictly (errors on missing Allow-list)

Exit non-zero on any error. Warnings do not fail the run.
"""
import os, sys, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE = os.path.join(ROOT, "state")
REPORT_PATH_RE = re.compile(r"state/(?:reports|critique)/[A-Za-z0-9._-]+\.json")


def check_brief(path, strict=False):
    errors = []
    warnings = []
    try:
        with open(path, encoding="utf-8") as f:
            lines = f.read().splitlines()
    except Exception as e:
        return [f"{path}: cannot read ({e})"], []
    if not lines:
        return [f"{path}: empty file"], []
    first = lines[0].strip()
    has_allow = first.startswith("Allow-list") or first.startswith("Allow-list (")
    if not has_allow:
        msg = f"{path}: first line does not start with 'Allow-list:'"
        if strict:
            errors.append(msg)
        else:
            warnings.append(msg)
    # report path: last non-empty line should contain a report/critique path
    tail = [l for l in lines if l.strip()]
    last = tail[-1] if tail else ""
    m = REPORT_PATH_RE.search(last)
    if not m:
        # search whole file for a stated report path as a fallback signal
        allpaths = REPORT_PATH_RE.findall("\n".join(lines))
        if not allpaths:
            errors.append(f"{path}: no report path (state/reports/...json or state/critique/...json) found")
        else:
            warnings.append(f"{path}: report path not on the final line (found {allpaths[-1]})")
    return errors, warnings


def main():
    args = sys.argv[1:]
    if args:
        paths = args
        strict = True
    else:
        paths = sorted(glob.glob(os.path.join(STATE, "contracts", "*.md")))
        strict = False
    all_errors = []
    all_warnings = []
    for p in paths:
        errs, warns = check_brief(p, strict=strict)
        all_errors.extend(errs)
        all_warnings.extend(warns)
    for w in all_warnings:
        print("WARN:", w)
    if all_errors:
        print("BRIEF CHECK FAILED:")
        for e in all_errors:
            print(" -", e)
        sys.exit(1)
    print(f"OK: {len(paths)} brief(s) checked ({len(all_warnings)} warning(s)).")


if __name__ == "__main__":
    main()
