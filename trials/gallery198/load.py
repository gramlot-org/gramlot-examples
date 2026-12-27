"""Sample the application tree from a separate client. Linux only."""
import asyncio
import json

from pathlib import Path
import sys
import time

import httpx
import psutil
from genro_tytx import to_tytx
from gramlot.documents import read_answer
from test_new_gallery import opened

mode, pid, output = sys.argv[1:]
parent = psutil.Process(int(pid))
url = "http://127.0.0.1:8198"
samples, latencies = [], []
phase = "ready"
started = time.monotonic()


def sample():
    tree = [parent, *parent.children(recursive=True)]
    assert len(tree) == (1 if mode == "local" else 3), [p.name() for p in tree]
    rows = []
    for proc in tree:
        fields = {}
        for line in Path(f"/proc/{proc.pid}/smaps_rollup").read_text().splitlines():
            key, _, value = line.partition(":")
            if key in ("Pss", "Rss", "Private_Clean", "Private_Dirty"):
                fields[key] = int(value.split()[0])
        rows.append(dict(pid=proc.pid, pss=fields["Pss"], rss=fields["Rss"],
                         uss=fields["Private_Clean"] + fields["Private_Dirty"]))
    samples.append(dict(phase=phase, elapsed=round(time.monotonic()-started, 3), processes=rows,
                        **{k:sum(r[k] for r in rows) for k in ("pss", "rss", "uss")}))


async def observe():
    while True:
        sample()
        await asyncio.sleep(.2)


async def main():
    global phase
    async with httpx.AsyncClient(base_url=url, timeout=12) as probe:
        for _ in range(90):
            try:
                if all([r.status_code == 200 for r in await asyncio.gather(
                        probe.get("/"), probe.get("/mobile-application/"))]):
                    break
            except httpx.TransportError:
                pass
            await asyncio.sleep(.5)
        else:
            raise RuntimeError("The two mounts did not become ready")
    sample()
    phase = "opening"
    clients = [httpx.AsyncClient(base_url=url, timeout=15) for _ in range(20)]
    observer = asyncio.create_task(observe())
    try:
        async def open_pair(client):
            _, _, page = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
            await opened(client, "/mobile-application/")
            return page
        pages = await asyncio.gather(*(open_pair(c) for c in clients))
        assert len(set(pages)) == len(clients)
        phase = "load"
        async def user(c, page):
            for i in range(30):
                now = time.monotonic()
                payload = to_tytx(dict(id=str(i), pageId=page, contentType="data",
                                      name="with_vat", params=dict(price=100+i, rate=20)))
                reply, catalog = await asyncio.gather(
                    c.post("/gramlot/rpc", content=payload, headers={"content-type":"application/json"}),
                    c.get("/mobile-application/catalog.json"))
                assert reply.status_code == catalog.status_code == 200
                value = read_answer(reply.text)[0]
                assert value["value"] == (100+i)*120/100 and value["id"] == str(i)
                assert catalog.json()["id"] == "mobileApplication"
                latencies.append(1000*(time.monotonic()-now))
                await asyncio.sleep(max(0, .5-(time.monotonic()-now)))
        await asyncio.gather(*(user(c, page) for c,page in zip(clients,pages)))
        phase = "settled"
        await asyncio.sleep(2)
    finally:
        observer.cancel()
        await asyncio.gather(*(c.aclose() for c in clients))
        if not observer.cancelled():
            observer.result()
    sample()
    assert len(latencies) == 600
    during = [s for s in samples if s["phase"] == "load"]
    assert len(during) >= 20
    def mib(kb):
        return round(kb/1024, 2)
    summary = dict(mode=mode, pairs=len(latencies), samples=len(during),
                   ready_pss=mib(samples[0]["pss"]), peak_pss=mib(max(s["pss"] for s in samples)),
                   after_pss=mib(samples[-1]["pss"]), p95_pair_ms=round(sorted(latencies)[569],2))
    for k in ("pss","rss","uss"):
        summary["mean_"+k] = mib(sum(s[k] for s in during)/len(during))
    summary["mean_pss_by_process"] = {
        str(p["pid"]):mib(sum(next(x["pss"] for x in s["processes"] if x["pid"]==p["pid"])
                              for s in during)/len(during)) for p in during[0]["processes"]}
    print(json.dumps(summary),flush=True)
    Path(output,mode+".json").write_text(json.dumps(dict(summary=summary, samples_kib=samples,
                                                       pair_latency_ms=latencies)))

asyncio.run(main())
