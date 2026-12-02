import {Bag} from '@gramlot/gramlot';
import guides from './feature-guides.json' with {type:'json'};
import features from './features.json' with {type: 'json'};

/** Declare the same feature-first navigation as the Python gallery. */
export function featureIndex(pane, examples, gallery) {
    const guide = guides[gallery];
    const groups = (gallery === 'gallery' ? features : guide.groups)
        .map(group => ({...group, features:group.features.filter(item => item.examples.some(key => examples[key]))}))
        .filter(group => group.features.length);
    const index = pane.section({id:'gallery-features', class:'gallery-features', hidden:true});
    index.dataSetter({destination_path:'galleryIndex.featureTree', value:featureTree(groups)});
    const links = new Bag();
    for (const [key, example] of Object.entries(examples)) {
        links.setItem(key, null, {family:example.family, url:example.url,
            ...(example.group && {group:example.group}), ...(example.lessonPath && {lessonPath:example.lessonPath})});
    }
    index.dataSetter({destination_path:'galleryIndex.featureExamples', value:links});
    index.h2(guide.title);
    index.p(guide.intro);
    index.p('^galleryIndex.featureSummary', {role:'status', class:'feature-summary'});
    index.p('^galleryIndex.featureStorageNotice', {role:'status'});
    const layout = index.formlet({col_min_width:'18rem', gap:'16px', class:'feature-layout'});
    layout.tree({storepath:'galleryIndex.featureTree', selectedPath:'^galleryIndex.featureSelection',
        labelAttribute:'caption', hideValues:true, class:'feature-tree', id:'feature-tree'});
    const details = layout.stackContainer({selectedPage:'^galleryIndex.featureSelected',
        class:'feature-details', id:'feature-details'});
    const welcome = details.contentPane({pageName:'welcome'});
    welcome.h3('Start here');
    lessonLinks(welcome, guide.start, examples);
    welcome.p('Choose a task in the tree for more lessons. Open a lesson to mark it seen, or mark the task Tried after experimenting.');
    for (const group of groups) for (const feature of group.features) {
        featureCard(details.contentPane({pageName:feature.id}), feature, examples);
    }
}

function featureCard(parent, feature, examples) {
    const card = parent.article({class:'feature-card', id:`feature-${feature.id}`});
    card.h3(feature.label);
    card.p(feature.description);
    if (feature.status !== 'Exercise') card.p(`Coverage: ${feature.status}`,  {class:'feature-evidence'});
    lessonLinks(card, feature.examples, examples);
    const control = card.select({value:`^galleryIndex.featureProgress.${feature.id}`, default:'new',
        aria_label:`${feature.title} progress`});
    for (const [value, caption] of [['new','To discover'], ['seen','Seen'], ['tried','Tried']]) {
        control.option(caption, {value});
    }
}


function lessonLinks(pane, keys, examples) {
    const links = pane.div({class:'feature-links'});
    for (const key of keys) if (examples[key]) links.button(examples[key].title,
        {node_label:key, type:'button', action:'galleryOpenFeature'});
}

export function featureTree(groups) {
    const tree = new Bag();
    for (const group of groups) {
        const children = new Bag();
        for (const feature of group.features) children.setItem(feature.id, null, {caption:feature.label, feature:feature.id});
        tree.setItem(group.id, children, {caption:group.title});
    }
    return tree;
}
