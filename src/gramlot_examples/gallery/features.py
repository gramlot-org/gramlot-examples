"""Feature-first navigation. All progress lives in the gallery's Data Bag."""
import json
from genro_bag import Bag
from pathlib import Path

FEATURES = json.loads(Path(__file__).with_name('features.json').read_text())


GUIDES = json.loads(Path(__file__).with_name('feature-guides.json').read_text())


def feature_index(pane, examples, gallery='gallery'):
    guide = GUIDES[gallery]
    groups = FEATURES if gallery == 'gallery' else guide['groups']
    tree = Bag()
    available = []
    for group in groups:
        children = Bag()
        for feature in group['features']:
            if any(key in examples for key in feature['examples']):
                children.set_item(feature['id'], None, {'caption': feature['label'], 'feature': feature['id']})
                available.append(feature)
        if len(children):
            tree.set_item(group['id'], children, {'caption': group['title']})

    index = pane.section(id='gallery-features', class_='gallery-features', hidden=True)
    index.dataSetter('galleryIndex.featureTree', tree)
    links = Bag()
    for key, example in examples.items():
        links.set_item(key, None, {name: example[name] for name in ('family', 'url', 'group', 'lessonPath')
                                   if example.get(name) is not None})
    index.dataSetter('galleryIndex.featureExamples', links)
    index.h2(guide['title'])
    index.p(guide['intro'])
    index.p('^galleryIndex.featureSummary', role='status', class_='feature-summary')
    index.p('^galleryIndex.featureStorageNotice', role='status')
    layout = index.formlet(col_min_width='18rem', gap='16px', class_='feature-layout')
    layout.tree(storepath='galleryIndex.featureTree', selectedPath='^galleryIndex.featureSelection',
                labelAttribute='caption', hideValues=True, class_='feature-tree', id='feature-tree')
    details = layout.stackContainer(selectedPage='^galleryIndex.featureSelected',
                                    class_='feature-details', id='feature-details')
    welcome = details.contentPane(pageName='welcome')
    welcome.h3('Start here')
    lesson_links(welcome, guide['start'], examples)
    welcome.p('Choose a task in the tree for more lessons. Open a lesson to mark it seen, '
              'or mark the task Tried after experimenting.')
    for feature in available:
        feature_card(details.contentPane(pageName=feature['id']), feature, examples)


def feature_card(parent, feature, examples):
    card = parent.article(class_='feature-card', id='feature-' + feature['id'])
    card.h3(feature['label'])
    card.p(feature['description'])
    if feature['status'] != 'Exercise':
        card.p('Coverage: ' + feature['status'], class_='feature-evidence')
    lesson_links(card, feature['examples'], examples)
    control = card.select(value='^galleryIndex.featureProgress.' + feature['id'], default='new',
                          aria_label=feature['title'] + ' progress')
    for value, caption in (('new', 'To discover'), ('seen', 'Seen'), ('tried', 'Tried')):
        control.option(caption, value=value)

def lesson_links(pane, keys, examples):
    links = pane.div(class_='feature-links')
    for key in keys:
        if key in examples:
            links.button(examples[key]['title'], node_label=key, type='button', action='galleryOpenFeature')
