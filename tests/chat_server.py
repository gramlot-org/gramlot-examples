"""Open a chat PageStore through GramlotServer, with the server loop in a separate thread.

ChatPageStore runs each chat request as a task on the server loop. The tests stay synchronous:
they change Data from the test thread, then call settle to wait for the tasks of the loop.
"""
import asyncio
import threading
from gramlot import Page
from gramlot.server import GramlotServer
from gramlot_examples.gallery.collections import collections


class EmptyPage(Page):
    def main(self, root):
        root.div('Chat test')


class ChatServer:
    """One GramlotServer and one open page; ``store`` is the PageStore of that page."""

    def __init__(self, store_class, page_class=EmptyPage):
        self.loop = asyncio.new_event_loop()
        self.thread = threading.Thread(target=self.loop.run_forever, daemon=True)
        self.thread.start()

        class Server(GramlotServer):
            def resolve_page(self, path):
                return page_class

            def resolve_page_store(self, page):
                return store_class

            def resolve_resources(self, path, cls):
                return {'css': [], 'js': []}

        self.server = Server(collections=collections(), websocket_url='/gramlot/store', css_theme=False)
        self.bootstrap = self.call(self.server.open_page('/', owner='alice'))
        self.store = self.server.page_store(self.bootstrap.page_id, owner='alice')
        self.call(tasks_done())

    def call(self, coroutine):
        return asyncio.run_coroutine_threadsafe(coroutine, self.loop).result(timeout=20)

    def close(self):
        self.server.close_all()
        self.call(tasks_done())
        self.loop.call_soon_threadsafe(self.loop.stop)
        self.thread.join()
        self.loop.close()


async def tasks_done():
    """Wait until every other task of the loop is done, also the tasks that a task starts."""
    current = asyncio.current_task()
    while tasks := {task for task in asyncio.all_tasks() if task is not current}:
        await asyncio.wait(tasks)


def settle(store):
    """Wait for the chat requests and the other tasks that a Data change started on the server loop."""
    asyncio.run_coroutine_threadsafe(tasks_done(), store._loop).result(timeout=20)
