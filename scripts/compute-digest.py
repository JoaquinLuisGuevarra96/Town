#!/usr/bin/env python3
"""Print the canonical digest of a contract JSON file.

Usage: python scripts/compute-digest.py <path-to-contract.json>
"""
import json, hashlib, sys

def canonical_digest(obj):
    clone = json.loads(json.dumps(obj))
    clone["signatures"] = []
    s = json.dumps(clone, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return "sha256:" + hashlib.sha256(s.encode("utf-8")).hexdigest()

def main():
    if len(sys.argv) != 2:
        print("Usage: python scripts/compute-digest.py <path-to-contract.json>", file=sys.stderr)
        sys.exit(2)
    with open(sys.argv[1], encoding="utf-8") as f:
        obj = json.load(f)
    print(canonical_digest(obj))

if __name__ == "__main__":
    main()