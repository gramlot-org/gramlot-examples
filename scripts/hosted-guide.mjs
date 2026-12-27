// The index is organized by teaching goal. Source folders need not match its mounts.
import assert from 'node:assert/strict';
import {guide, lessons} from '../src/gramlot_examples/gallery/guide.js';

export const languages = ['Python', 'JavaScript', 'Rust'];
export const runtimes = ['py','js','rs'];
export function entries(section, language) {
    return section.groups.flatMap(group => group.pages
        .filter(page => !page.runtimes || page.runtimes.includes(runtimes[languages.indexOf(language)]))
        .map(page => ({group, page, variants:page.variants.map(key => lessons.get(key))})));
}
export function lookup(key) {
    for (const section of guide) {
        for (const group of section.groups) {
            const page = group.pages.find(item => item.variants.includes(key));
            if (page) return {section, group, page, variant:lessons.get(key)};
        }
    }
    throw new Error('Unlisted variant '+key);
}
export const tab = (view,name) => view.getByRole('tab',{name,exact:true});
export async function switchSection(page, title) {
    const frame = page.locator('iframe[title="'+title+'"]');
    if (!await frame.isVisible()) {
        await page.locator('#gallery-sections').click();
        await page.getByText(title,{exact:true}).filter({visible:true}).first().click();
    }
    await frame.waitFor();
    await frame.contentFrame().locator('[role=treeitem]').first().waitFor({state:'attached'});
    assert.equal(await frame.contentFrame().locator('html').evaluate(el=>el.ownerDocument.location.pathname),
        '/'+guide.find(s=>s.title===title).mount+'/');
    return frame.contentFrame();
}
export async function openVariant(index, key) {
    const {page,variant,group} = lookup(key);
    await index.getByRole('searchbox').fill(page.title);
    const path = group.key+'.'+page.variants[0];
    await index.locator('[role="treeitem"][data-path="'+path+'"] > .row').click();
    if (page.variants.length > 1) await tab(index,variant.title).click();
    const url = '/'+variant.path+'?wrapper=data,gallery';
    const frame = index.locator('iframe[title="'+variant.title+'"]:visible');
    await frame.waitFor();
    const lesson = frame.contentFrame();
    await lesson.getByRole('toolbar',{name:'Lesson'}).waitFor();
    assert.equal(await lesson.locator('#gallery-direct-link').getAttribute('href'), url);
    return lesson;
}
export async function sourceText(view) {
    const source = view.locator('gramlot-code-mirror:visible,pre:visible').first();
    await source.waitFor();
    return source.evaluate(async el => {
        if (el.localName !== 'gramlot-code-mirror') return el.textContent;
        await el.ready;
        return el.editor.view.state.doc.toString();
    });
}
export async function verifyCode(lesson, language, key) {
    await tab(lesson,'Code').click();
    const selected = lesson.getByRole('tab',{selected:true,exact:true,name:language});
    await selected.waitFor({timeout:4000});
    const tabs = await lesson.getByRole('tab').allTextContents();
    assert.deepEqual(tabs.filter(name=>languages.includes(name)).sort(),
        (key==='options-pane' ? languages.slice(0,2) : [...languages]).sort(),key);
    assert.ok((await sourceText(lesson)).trim().length, key+' empty source');
}
export async function verifyIndex(index,section,language) {
    await index.locator('input[type=search]').first().waitFor({state:'attached'});
    const expected = entries(section,language);
    const rendered = await index.locator('html').evaluate(el=>{
        const tree=el.ownerDocument.defaultView.gramlot.data.getItem('index.navigation');
        return tree.getNodes().slice(1).flatMap(group=>group.getValue().getNodes().slice(1).map(item=>({
            group:group.label,heading:group.attr.title,path:item.label,title:item.attr.title,
            variants:JSON.parse(item.attr.variants)
        })));
    });
    assert.deepEqual(rendered,expected.map(({group,page,variants})=>({
        group:group.key,heading:group.title,path:variants[0].key,title:page.title,
        variants:variants.map(v=>({key:v.key,title:v.title,tags:v.tags ?? [],url:'/'+v.path+'?wrapper=data,gallery'}))
    })), language+' '+section.title+' ordered variants');
    return expected;
}

// These two sections must stay in sync across the guide and the hosted images.
export function verifyLessonKeys(mount, language, keys) {
    assert.ok(['examples_gallery', 'advanced_gallery'].includes(mount));
    const expected = mount === 'examples_gallery'
        ? ['tutorial-01', 'tutorial-02', 'tutorial-03', 'tutorial-04', 'system-monitor-02', 'realtime-03', 'sieve']
        : [...(language === 'Rust' ? [] : ['options-pane']),
            'pagestore-01', 'pagestore-02', 'pagestore-03', 'pagestore-04', 'c19',
            'chat-01', 'ai-01', 'system-monitor-01', 'signal-lab', 'signal-console'];
    assert.deepEqual(keys, expected, language + ' ' + mount + ' lesson keys');
}
