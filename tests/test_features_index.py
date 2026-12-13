"""Feature links are authored from the host's available catalogue."""
import json

from gramlot_examples.gallery.collections import collections
from gramlot.collection import grammar_document, standard_collections
from gramlot_examples.gallery.features import feature_index
from gramlot_examples.gallery.page import Page


def walk(bag):
    for node in bag.nodes:
        yield node
        if hasattr(node.value, 'nodes'):
            yield from walk(node.value)


def test_feature_index_declares_optional_links_in_page_data():
    page = Page()
    builder = page.source_builder('main', collections=[
        grammar_document(item.verify()[item.grammar]) for item in (*standard_collections(), *collections())])
    feature_index(builder.root, {'asqueel-only-01': {
        'family': 'cached_selection', 'url': 'pages/84-cached-selection/01-invoice_rows',
        'title': 'Cached rows'}})
    nodes = list(walk(builder.source))
    links = next(node.attr['value'] for node in nodes
                 if node.attr.get('destination_path') == 'galleryIndex.featureExamples')
    assert links.get_node('asqueel-only-01').attr == {
        'family': 'cached_selection', 'url': 'pages/84-cached-selection/01-invoice_rows'}
    assert links.get_node('grid-01') is None
    card = next(node for node in nodes
                if node.attr.get('id') == 'feature-behavior_grid_cached_fetch')
    assert any(node.node_tag == 'button' and node.value == 'Cached rows'
               for node in walk(card.value))
    assert not any(node.attr.get('id') == 'feature-behavior_grid_jsonl' for node in nodes)


def test_specialist_start_links_and_tasks_use_their_own_catalogues():
    from pathlib import Path

    from gramlot_examples.gallery.features import GUIDES

    root = Path(__file__).resolve().parents[1] / 'src/gramlot_examples'
    page = Page()
    grammars = [grammar_document(item.verify()[item.grammar]) for item in (*standard_collections(), *collections())]
    for gallery in ('chart_gallery', 'advanced_gallery', 'asqueel_gallery'):
        examples = {}
        for catalog_file, pages in json.loads((root / gallery / 'catalogs.json').read_text()):
            for group in json.loads((root / catalog_file).read_text())['families']:
                for example in group['examples']:
                    examples[example['key']] = {
                        'family': group['key'], 'title': example['title'], 'url': pages + '/' + example['folder']}
        builder = page.source_builder('main', collections=grammars)
        feature_index(builder.root, examples, gallery)
        nodes = list(walk(builder.source))
        guide = GUIDES[gallery]
        assert any(n.node_tag == 'h2' and n.value == guide['title'] for n in nodes)
        links = [n.value for n in nodes if n.node_tag == 'button']
        assert links[:len(guide['start'])] == [examples[key]['title'] for key in guide['start']]
        assert set(links) == {example['title'] for example in examples.values()}
        assert not any(n.attr.get('id') == 'feature-component_menu' for n in nodes)
