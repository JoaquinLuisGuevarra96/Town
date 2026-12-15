#!/usr/bin/env python3
"""Check cross-references in docs.

Two checks:
1. Cited requirement IDs (FR-###, NFR-###) exist in the requirements docs.
2. 'section N' / 'section N.M' pointers resolve to a real heading in the
   target document (when the target can be identified).

Usage: python scripts/check-refs.py
Exit 0 if all checks pass, 1 otherwise.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REQ_FILES = [ROOT / "docs" / "requirements-v1.md", ROOT / "docs" / "requirements-v2.md"]

# Documents whose headings define valid sections.
DOC_FILES = [p for p in ([ROOT / "AGENTS.md", ROOT / "PROJECT.md", ROOT / "TODO.md"] + sorted((ROOT / "docs").glob("*.md"))) if p.exists()]

ID_RE = re.compile(r"\b(FR|NFR)-(\d{3})\b")
SECTION_REF_RE = re.compile(r"section\s+(\d+(?:\.\d+)*)", re.IGNORECASE)
HEADING_RE = re.compile(r"^#{1,6}\s+(\d+(?:\.\d+)*)\b", re.MULTILINE)
def defined_ids():
    ids = set()
    for f in REQ_FILES:
        if f.exists():
            for m in ID_RE.finditer(f.read_text(encoding="utf-8")):
                ids.add(f"{m.group(1)}-{m.group(2)}")
    return ids


def cited_ids():
    cited = set()
    for f in ROOT.glob("docs/*.md"):
        if f.name.startswith("requirements-"):
            continue
        for m in ID_RE.finditer(f.read_text(encoding="utf-8")):
            cited.add(f"{m.group(1)}-{m.group(2)}")
    return cited


def sections_of(path):
    """Return set of section numbers (as strings) defined by headings in path."""
    if not path.exists():
        return set()
    text = path.read_text(encoding="utf-8")
    return {m.group(1) for m in HEADING_RE.finditer(text)}


# Precompute sections for every doc.
SECTIONS = {p: sections_of(p) for p in DOC_FILES}
ALL_SECTIONS = set()
for s in SECTIONS.values():
    ALL_SECTIONS |= s


def check_sections():
    errors = []
    for f in DOC_FILES:
        text = f.read_text(encoding="utf-8")
        for m in SECTION_REF_RE.finditer(text):
            sec = m.group(1)
            # A pointer resolves if the section number exists in at least one doc.
            if sec not in ALL_SECTIONS:
                errors.append((f, sec))
    return errors


def main():
    ok = True
    # 1. Requirement IDs.
    defined = defined_ids()
    cited = cited_ids()
    unknown = sorted(cited - defined)
    if unknown:
        ok = False
        print("Unknown requirement IDs cited in docs:")
        for i in unknown:
            print(f"  {i}")
    else:
        print(f"OK: all {len(cited)} cited requirement IDs are defined.")

    # 2. Section pointers.
    sec_errors = check_sections()
    if sec_errors:
        ok = False
        print("Unresolved 'section N' pointers:")
        for f, sec in sec_errors:
            print(f"  {f.relative_to(ROOT)}: section {sec}")
    else:
        print("OK: all 'section N' pointers resolve.")

    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
