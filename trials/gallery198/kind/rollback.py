"""Keep one real Gallery socket open across a mobile replacement and rollback."""
import asyncio
import hashlib
import json
from pathlib import Path
import time
import subprocess
import sys
from urllib.parse import urlencode

import httpx
from websockets.asyncio.client import connect
from genro_tytx import to_tytx
from gramlot.documents import read_answer
from test_new_gallery import opened
from measure import pods, kubectl, URL, locate, READ, NODE


def cgroup(directory):
    line = subprocess.check_output(["docker", "exec", NODE, "sh", "-ec", READ, "mobile", directory])
    current, peak, inactive, cpu, oom = map(int, line.split())
    assert oom == 0
    return dict(current=current, peak=peak, working=current-inactive, cpu_us=cpu)


async def check_asset(client, rev, mobile):
    directory = await asyncio.to_thread(locate, mobile)
    before = await asyncio.to_thread(cgroup, directory)
    asset = await client.get("/mobile-application/device-provider.js")
    digest = hashlib.sha256(asset.content).hexdigest()
    assert asset.status_code == 200 and digest == Path("results/asset-"+rev).read_text().strip()
    await asyncio.sleep(.5)
    after = await asyncio.to_thread(cgroup, directory)
    return dict(asset=digest, size=len(asset.content), before=before, after=after)



async def main():
    start = time.monotonic()
    evidence = dict(revisions=[], calls=[], availability=[])
    async with httpx.AsyncClient(base_url=URL,timeout=8) as client:
        if sys.argv[1:] == ["prime"]:
            fresh = pods()
            probe = await check_asset(client, "a", fresh["mobile"])
            await opened(client, "/mobile-application/")
            await opened(client, "/", language="it")
            Path("results/warmup.json").write_text(json.dumps(dict(pods=fresh, **probe)))
            return
        _, _, page = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
        cookie = client.build_request("GET","/").headers["cookie"]
        target = URL.replace("http://","ws://") + "/gramlot/store?" + urlencode({"pageId":page})
        active = True
        stage = "initial"
        async with connect(target, origin=URL, additional_headers={"Cookie":cookie}, proxy=None) as ws:
            async def continuity():
                while active:
                    i = len(evidence["calls"])
                    await ws.send(to_tytx(dict(id=str(i), pageId=page, contentType="data", name="with_vat",
                                               params=dict(price=100+i,rate=20))))
                    reply = read_answer(await asyncio.wait_for(ws.recv(),5))[0]
                    assert reply["id"] == str(i) and reply["value"] == (100+i)*120/100
                    evidence["calls"].append([time.monotonic()-start,stage])
                    res = await client.get("/mobile-application/catalog.json")
                    assert res.status_code in (200,503), res.status_code
                    evidence["availability"].append([time.monotonic()-start,stage,res.status_code])
                    await asyncio.sleep(.2)

            async def verify(rev):
                current = await asyncio.to_thread(pods)
                probe = await check_asset(client, rev, current["mobile"])
                assert current["mobile"]["image"] == "gallery198:"+rev
                await opened(client,"/mobile-application/")
                await opened(client,"/",language="it")
                evidence["revisions"].append(dict(s=time.monotonic()-start, pods=current, **probe))

            async with asyncio.TaskGroup() as group:
                group.create_task(continuity())
                try:
                    await verify("a")
                    for stage, args, rev in [
                        ("change", ("set","image","deployment/mobile","mobile=gallery198:b"),"b"),
                        ("rollback", ("rollout","undo","deployment/mobile","--to-revision=1"),"a")]:
                        print(await asyncio.to_thread(kubectl,*args), flush=True)
                        print(await asyncio.to_thread(kubectl,"rollout","status","deployment/mobile","--timeout=100s"),flush=True)
                        await verify(rev)
                finally:
                    active = False
    a,b,c = evidence["revisions"]
    for role in ("primary","gallery"):
        assert a["pods"][role] == b["pods"][role] == c["pods"][role]
    assert len({r["pods"]["mobile"]["uid"] for r in (a,b,c)}) == 3
    assert a["pods"]["mobile"]["imageID"] == c["pods"]["mobile"]["imageID"] != b["pods"]["mobile"]["imageID"]
    assert a["asset"] == c["asset"] != b["asset"]
    assert all(any(stage==expected for _,stage in evidence["calls"]) for expected in ("change","rollback"))
    print("A/B/A verified",len(evidence["calls"]),"Gallery RPCs, mobile 503 samples",
          sum(r[2]==503 for r in evidence["availability"]))
    Path("results/rollback.json").write_text(json.dumps(evidence))


asyncio.run(main())
