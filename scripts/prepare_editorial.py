"""Render one review candidate from a trusted checkout or the tested Python image.

Only the GitOps reviewer can promote these bytes to the read-only origin.
No preview store, watch process or application credential is involved.
"""
import argparse
import json
import re
import sys

from live_lesson import snapshot


def candidate(key, source, revision):
    if not re.fullmatch("[0-9a-f]{40}", source) or not 1 <= revision < 2**53:
        raise ValueError("Expected the source commit and a positive safe revision")
    row = snapshot(key, code=False)
    return dict(row, schema=2, revision=revision, status="approved", source=source)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("key")
    parser.add_argument("--source", required=True)
    parser.add_argument("--revision", required=True, type=int)
    args = parser.parse_args()
    payload = json.dumps(candidate(args.key, args.source, args.revision),
                         ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
    if len(payload) > 256 * 1024:
        sys.exit("Snapshot exceeds the editorial size limit")
    sys.stdout.buffer.write(payload + b"\n")
