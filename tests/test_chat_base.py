"""The credential-free chat is an ordinary optional gallery catalogue."""
import importlib.util
from pathlib import Path
from uuid import uuid4

from genro_bag import Bag
from genro_tytx import from_tytx
from gramlot import GramlotBuilder
import gramlot_examples
from gramlot_examples.gallery.collections import collections
from gramlot.collection import grammar_document, standard_collections
from chat_server import ChatServer, settle

ADVANCED = Path(gramlot_examples.__file__).parent / 'advanced_gallery'


def load_page():
    spec = importlib.util.spec_from_file_location('gallery_chat_base', ADVANCED / 'pages/92-chat/01-echo.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_chat_catalogue_keeps_source_logic_styles_and_explanation_together():
    gallery = gramlot_examples.build_gallery([(ADVANCED / 'catalog.json', ADVANCED / 'pages')])
    route = gallery['routes']['chat-01']
    assert route['url'] == 'pages/92-chat/01-echo'
    assert route['page'].is_file() and route['logic'].is_file() and route['stylesheet'].is_file()
    assert route['page'].with_suffix('.md').is_file()
    assert 'chat' in [collection.name for collection in (*standard_collections(), *gallery['collections'])]
    assert not any('trials/chat/pages' in str(item['page']) for item in gallery['routes'].values())
    page = load_page().Page()
    builder = GramlotBuilder(collections=[grammar_document(c.verify()[c.grammar]) for c in (*standard_collections(), *collections())])
    page.main(builder.root)
    assert 'chatMessages' in builder.to_tytx()


def test_base_hook_echo_in_parts_source_feedback_and_reset():
    module = load_page()
    chat = ChatServer(module.PageStore, module.Page)
    store = chat.store
    try:
        updates = []
        store.subscribe('chat', 'chats.main', lambda wire: updates.append(from_tytx(wire)))
        def send(text, action='send'):
            store.change('chat', dict(path='request', evt='upd_value', attr={}, value=Bag(dict(
                id=uuid4().hex, action=action, text=text, attachments=Bag()))))
            settle(store)
            assert store.data.get_item('chats.main.response.accepted') is True
        send('Hello world')
        messages = store.data.get_item('chats.main.messages')
        assert [node.value for node in messages] == ['Hello world', 'Hello world']
        parts = [update['value'] for update in updates
                 if update.get('evt') == 'upd_value' and update['path'].startswith('messages.')]
        assert parts[:2] == ['Hello', 'Hello world']
        send('/source')
        reply = messages.nodes[-1].value.to_tytx()
        assert all(word in reply for word in ('order-panel', 'tabContainer', 'formlet', 'totalize', 'Confirm'))
        assert store.data.get_item('chats.main.feedback') == ''
        send(None, 'reset')
        assert len(store.data.get_item('chats.main.messages')) == 0
    finally:
        chat.close()
