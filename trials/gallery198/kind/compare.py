"""Balanced comparisons on the same hosted node, using new mobile pods each time."""
import asyncio
import hashlib
import json
from pathlib import Path
import subprocess
import time

import httpx
from measure import main as load, pods, kubectl, locate, NODE, READ, ROLES, URL


def snapshot(paths):
    rows = subprocess.check_output(["docker", "exec", NODE, "sh", "-ec", READ, "compare", *paths])
    result = {}
    for role, line in zip(ROLES, rows.splitlines(), strict=True):
        current, peak, inactive, cpu, oom = map(int, line.split())
        assert not oom and current > 0
        result[role] = dict(cpu=cpu, peak=peak, current=current, working=current-inactive)
    return result


async def provider(client, current):
    paths = [locate(current[r]) for r in ROLES]
    expected = Path("results/asset-a").read_text().strip()

    async def get():
        t = time.monotonic()
        response = await client.get("/mobile-application/device-provider.js")
        ms = 1000*(time.monotonic()-t)
        assert response.status_code == 200 and hashlib.sha256(response.content).hexdigest() == expected
        return ms

    await get()
    report = []
    for n in (1, 4):
        before = snapshot(paths)
        times = []
        for _ in range(12//n):
            times.extend(await asyncio.gather(*(get() for _ in range(n))))
        after = snapshot(paths)
        report.append(dict(n=n, times=times, before=before, after=after))
        assert after["mobile"]["peak"] < 100_000_000
    return report


async def main():
    before = pods()
    seen = {before["mobile"]["uid"]}
    digest = None
    # Every ordered triple once. No two adjacent images are the same.
    for block, order in enumerate(("LSC", "SCL", "CLS", "LCS", "CSL", "SLC"), 1):
        for key in order:
            label = f"run-{block}-{key}"
            image = "gallery198:" + dict(L="legacy", S="stream", C="a")[key]
            kubectl("set", "image", "deployment/mobile", "mobile="+image)
            kubectl("rollout", "status", "deployment/mobile", "--timeout=100s")
            current = pods()
            assert current["mobile"]["image"] == image and current["mobile"]["uid"] not in seen
            seen.add(current["mobile"]["uid"])
            assert all(current[r] == before[r] for r in ("primary", "gallery"))
            async with httpx.AsyncClient(base_url=URL, timeout=30) as client:
                for _ in range(5):
                    response = await client.get("/mobile-application/catalog.json")
                    assert response.status_code == 200
                    digest = digest or hashlib.sha256(response.content).hexdigest()
                    assert hashlib.sha256(response.content).hexdigest() == digest
                peak = await load(label)
                assert peak < 100_000_000
                # Never repeat a known over-budget legacy whole-file download.
                transfers = [] if key == "L" else await provider(client, current)
                assert pods() == current
                result = dict(label=label, catalog=digest, peak=peak, transfers=transfers)
                Path("results", label+"-js.json").write_text(json.dumps(result))


if __name__ == "__main__":
    asyncio.run(main())
