"""One continuous mixed workload on the restored mobile worker, after Chromium."""
import asyncio
import hashlib
import json
import math
from pathlib import Path
import time

import httpx
from genro_tytx import to_tytx
from gramlot.documents import read_answer
from test_new_gallery import opened
from measure import pods, locate, ROLES, URL
from compare import snapshot

SECONDS = 900
LIMIT = 100_000_000
ROOT = Path("results")
JS = "/mobile-application/device-provider.js"
CAT = "/mobile-application/catalog.json"


async def main():
    current = pods()
    assert current == json.loads((ROOT / "provider.json").read_text())["pods"]
    paths = [locate(current[r]) for r in ROLES]
    expected = (ROOT / "asset-a").read_text().strip()
    clients = [httpx.AsyncClient(base_url=URL, timeout=25) for _ in range(20)]
    pairs, bursts, readings = [], [], []
    done = asyncio.Event()
    clock = time.monotonic

    async def open_pages(c):
        _, _, page = await opened(c, "/gallery/04-rpc/01-server_calls/01-endpoint")
        await opened(c, "/mobile-application/")
        return page

    async def wait(offset):
        await asyncio.sleep(max(0, start + offset - clock()))

    async def user(c, page):
        for i in range(SECONDS * 2):
            await wait(i * .5)
            t = clock()
            price = 100 + i % 30
            body = to_tytx(dict(id=str(i), pageId=page, contentType="data",
                                name="with_vat", params=dict(price=price, rate=20)))
            rpc, cat = await asyncio.gather(
                c.post("/gramlot/rpc", content=body, headers={"content-type":"application/json"}),
                c.get(CAT))
            assert rpc.status_code == cat.status_code == 200
            answer = read_answer(rpc.text)[0]
            assert answer["id"] == str(i) and answer["value"] == price*120/100
            assert cat.content == catalog
            pairs.append((t-start, clock()-start))

    async def download(client):
        t = clock()
        response = await client.get(JS)
        stop = clock()
        assert response.status_code == 200 and len(response.content) == 9912021
        assert hashlib.sha256(response.content).hexdigest() == expected
        return t-start, stop-start

    async def transfers():
        async with httpx.AsyncClient(base_url=URL, timeout=30) as client:
            for i in range(0, SECONDS, 5):
                await wait(i)
                group = await asyncio.gather(*(download(client) for _ in range(4)))
                bursts.append(group)

    async def sample():
        row = await asyncio.to_thread(snapshot, paths)
        row["s"] = clock()-start
        row["pairs"], row["bursts"] = len(pairs), len(bursts)
        readings.append(row)
        with (ROOT / "soak.jsonl").open("a") as out:
            print(json.dumps(row), file=out)
        if len(readings) % 60 == 1:
            print("mixed", round(row["s"]), len(pairs), len(bursts), row["mobile"], flush=True)

    async def observe():
        while not done.is_set():
            await sample()
            try:
                await asyncio.wait_for(done.wait(), 1)
            except TimeoutError:
                pass

    try:
        ids = await asyncio.gather(*(open_pages(c) for c in clients))
        assert len(set(ids)) == len(clients)
        ref = await clients[0].get(CAT)
        assert ref.status_code == 200 and ref.json()["id"] == "mobileApplication"
        catalog = ref.content
        start = clock()
        async with asyncio.TaskGroup() as group:
            group.create_task(observe())
            try:
                async with asyncio.TaskGroup() as traffic:
                    traffic.create_task(transfers())
                    for c, page in zip(clients, ids):
                        traffic.create_task(user(c, page))
                await wait(SECONDS)
            finally:
                done.set()
        duration = clock()-start
    finally:
        await asyncio.gather(*(c.aclose() for c in clients))
    await sample()
    await asyncio.sleep(10)
    await sample()
    assert pods() == current
    overlap = 0
    for group in bursts:
        a, b = max(t for t,_ in group), min(t for _,t in group)
        overlap += a < b and any(t < b and u > a for t,u in reversed(pairs))
    peak = max(r["mobile"]["peak"] for r in readings)
    def p95(values):
        return sorted(1000*(b-a) for a,b in values)[math.ceil(.95*len(values))-1]
    result = dict(peak=peak, limit=LIMIT, seconds=duration, mixed_bursts=overlap,
                  pairs=len(pairs), downloads=len(bursts)*4, sha256=expected,
                  pair_p95_ms=p95(pairs), js_p95_ms=p95([x for g in bursts for x in g]))
    print(result, flush=True)
    (ROOT / "soak.json").write_text(json.dumps(dict(summary=result, pods=current,
                                    pairs=pairs, bursts=bursts)))
    assert duration >= SECONDS and len(pairs) == 40*SECONDS
    assert len(bursts) == SECONDS//5 and overlap == len(bursts)
    assert peak < LIMIT, result


if __name__ == "__main__":
    asyncio.run(main())
