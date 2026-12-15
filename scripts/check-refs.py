#!/usr/bin/env python3
"""Check that cited requirement IDs (FR-###, NFR-###) exist in the requirements docs.

Usage: python scripts/check-refs.py
Exit 0 if all cited IDs are defined, 1 otherwise.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REQ_FILES = [ROOT / "docs" / "requirements-v1.md", ROOT / "docs" / "requirements-v2.md"]
SCAN_GLOB = "docs/*.md"

ID_RE = re.compile(r"\b(FR|NFR)-(\d{3})\b")

def defined_ids():
    ids = set()
    for f in REQ_FILES:
        if f.exists():
            for m in ID_RE.finditer(f.read_text(encoding="utf-8")):
                ids.add(f"{m.group(1)}-{m.group(2)}")
    return ids

def cited_ids():
    cited = set()
    for f in ROOT.glob(SCAN_GLOB):
        if f.name.startswith("requirements-"):
            continue
        for m in ID_RE.finditer(f.read_text(encoding="utf-8")):
            cited.add(f"{m.group(1)}-{m.group(2)}")
    return cited

def main():
    defined = defined_ids()
    cited = cited_ids()
    unknown = sorted(cited - defined)
    if unknown:
        print("Unknown requirement IDs cited in docs:")
        for i in unknown:
            print(f"  {i}")
        return 1
    print(f"OK: all {len(cited)} cited requirement IDs are defined.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
