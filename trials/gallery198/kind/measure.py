"""Read pod cgroups from the kind node without running probes inside the targets."""
import asyncio
import json
from pathlib import Path
import statistics
import subprocess
import sys
import time

import httpx
from genro_tytx import to_tytx
from gramlot.documents import read_answer
from test_new_gallery import opened

ROLES = ("primary", "gallery", "mobile")
URL = "http://127.0.0.1:8198"
NODE = "g198-control-plane"


def kubectl(*args):
    return subprocess.check_output(["kubectl", "--context=kind-g198", "-n", "g198", *args], text=True)


def pods():
    result = {}
    for p in json.loads(kubectl("get", "pods", "-o", "json"))["items"]:
        if p["metadata"].get("deletionTimestamp"):
            continue
        role = p["metadata"]["labels"]["app"]
        status, = p["status"]["containerStatuses"]
        assert status["ready"] and not status["restartCount"] and role not in result, role
        result[role] = dict(uid=p["metadata"]["uid"], image=p["spec"]["containers"][0]["image"],
                            imageID=status["imageID"], name=p["metadata"]["name"])
    assert set(result) == set(ROLES)
    return result


def locate(pod):
    uid = pod["uid"]
    paths = subprocess.check_output(["docker", "exec", NODE, "find", "/sys/fs/cgroup", "-type", "d",
                                     "(", "-name", "*pod"+uid.replace("-", "_")+".slice", "-o",
                                     "-name", "pod"+uid, ")"], text=True).splitlines()
    assert len(paths) == 1, (uid, paths)
    return paths[0]


READ = """
for dir; do
    cd "$dir"
    read -r bytes <memory.current
    read -r peak <memory.peak
    inactive=$(awk '$1=="inactive_file"{print $2}' memory.stat)
    cpu=$(awk '$1=="usage_usec"{print $2}' cpu.stat)
    oom=$(awk '$1=="oom_kill"{print $2}' memory.events)
    echo "$bytes $peak $inactive $cpu $oom"
done
"""


async def main(label=None):
    before = pods()
    paths = [locate(before[r]) for r in ROLES]
    samples, times = [], []
    endpoints = {"rpc": [], "catalog": []}
    phase = "ready"
    start = time.monotonic()

    async def sample():
        proc = await asyncio.create_subprocess_exec("docker", "exec", NODE, "sh", "-ec", READ,
                                                    "read-pods", *paths, stdout=asyncio.subprocess.PIPE)
        out, _ = await proc.communicate()
        assert proc.returncode == 0
        row = dict(s=time.monotonic()-start, phase=phase)
        for role, line in zip(ROLES, out.splitlines(), strict=True):
            current, peak, inactive, cpu, oom = map(int, line.split())
            assert current > 0 and not oom
            row[role] = dict(current=current, peak=peak, working=max(0,current-inactive), cpu_us=cpu)
        samples.append(row)

    async def observe():
        while phase != "end":
            await sample()
            await asyncio.sleep(.2)

    await sample()
    phase = "opening"
    clients = [httpx.AsyncClient(base_url=URL, timeout=20) for _ in range(20)]
    async with asyncio.TaskGroup() as group:
        group.create_task(observe())
        try:
            async def pages(c):
                _, _, page = await opened(c, "/gallery/04-rpc/01-server_calls/01-endpoint")
                await opened(c, "/mobile-application/")
                return page
            ids = await asyncio.gather(*(pages(c) for c in clients))
            assert len(set(ids)) == 20
            await sample()
            first = samples[-1]
            phase = "load"

            async def timed(key, call):
                t = time.monotonic()
                response = await call
                endpoints[key].append((time.monotonic()-t)*1000)
                return response

            async def user(c, page):
                for i in range(30):
                    now = time.monotonic()
                    payload = to_tytx(dict(id=str(i), pageId=page, contentType="data",
                                          name="with_vat", params=dict(price=100+i, rate=20)))
                    rpc, catalog = await asyncio.gather(
                        timed("rpc", c.post("/gramlot/rpc", content=payload, headers={"content-type":"application/json"})),
                        timed("catalog", c.get("/mobile-application/catalog.json")))
                    assert rpc.status_code == catalog.status_code == 200
                    reply = read_answer(rpc.text)[0]
                    assert reply["id"] == str(i) and reply["value"] == (100+i)*120/100
                    assert catalog.json()["id"] == "mobileApplication"
                    times.append((time.monotonic()-now)*1000)
                    await asyncio.sleep(max(0,.5-(time.monotonic()-now)))

            await asyncio.gather(*(user(c, page) for c,page in zip(clients,ids)))
            phase = "settled"
            await sample()
            last = samples[-1]
            await asyncio.sleep(2)
        finally:
            phase = "end"
            await asyncio.gather(*(c.aclose() for c in clients))
    assert before == pods()
    rows = [s for s in samples if s["phase"] == "load"]
    assert len(times) == 600 and len(rows) >= 20
    summary = dict(pairs=len(times), samples=len(rows), p95_ms=round(sorted(times)[569],2))
    for role in (*ROLES, "all"):
        def get(s, field):
            return sum(s[r][field] for r in ROLES) if role=="all" else s[role][field]
        def mib(n):
            return round(n / 2**20,2)
        summary[role] = dict(ready=mib(get(samples[0],"current")),
            mean=mib(statistics.mean(get(s,"current") for s in rows)),
            max=mib(max(get(s,"current") for s in rows)),
            working=mib(statistics.mean(get(s,"working") for s in rows)),
            millicores=round((get(rows[-1],"cpu_us")-get(rows[0],"cpu_us"))/1000/
                             (rows[-1]["s"]-rows[0]["s"]),2))
        if role != "all":
            summary[role]["lifetime_peak"] = mib(get(samples[-1],"peak"))
    summary["cpu_ms"] = {r: (last[r]["cpu_us"]-first[r]["cpu_us"])/1000 for r in ROLES}
    summary["endpoint_p95"] = {k: sorted(v)[569] for k,v in endpoints.items()}
    print(label,summary["cpu_ms"],summary["p95_ms"],flush=True)
    Path("results",(label or sys.argv[1])+".json").write_text(json.dumps(dict(
        summary=summary, pods=before, samples=samples, pair_latency_ms=times, endpoints=endpoints)))
    return samples[-1]["mobile"]["peak"]


if __name__ == "__main__":
    asyncio.run(main())
