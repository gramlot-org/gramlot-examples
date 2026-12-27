"""Loopback only. Serve a disposable editorial revision alongside the real mounts."""
import asyncio
from contextlib import AsyncExitStack
import os
from pathlib import Path
import re
import sys
import tempfile

import uvicorn
from kajenn import AsgiServer
from gramlot_examples.site import kajenn_site
from test_gallery_workers import platform_workers


async def run(mode):
    async with AsyncExitStack() as stack:
        recipe = kajenn_site(subprocess=mode == "subprocess")
        if mode == "prepared":
            folder = Path(stack.enter_context(tempfile.TemporaryDirectory(dir="/tmp")))
            recipe, _, _ = await stack.enter_async_context(
                platform_workers(folder, ["galleries", "mobile_application"]))
        app = AsgiServer(config=recipe)
        root = Path(os.environ["BUNDLE"])

        async def front(scope, receive, send):
            if scope["type"] != "http" or not scope["path"].startswith("/gallery-live/"):
                return await app(scope, receive, send)
            key = scope["path"].removeprefix("/gallery-live/")
            status, body, cache = 404, b"", b"no-store"
            if scope["method"] != "GET":
                status = 405
            elif re.fullmatch(r"manifest\.json|objects/[0-9a-f]{64}\.json", key) and (root / key).is_file():
                status, body = 200, (root / key).read_bytes()
                if key.startswith("objects/"):
                    cache = b"public, max-age=31536000, immutable"
            await send(dict(type="http.response.start", status=status,
                            headers=[(b"content-type", b"application/json"), (b"cache-control", cache)]))
            await send(dict(type="http.response.body", body=body))

        await uvicorn.Server(uvicorn.Config(front, host="127.0.0.1", port=8198, lifespan="on",
                                            access_log=False, log_level="warning")).serve()


if __name__ == "__main__":
    asyncio.run(run(sys.argv[1]))
