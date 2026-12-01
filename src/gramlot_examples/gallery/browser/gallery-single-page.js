import {renderReadme} from './markdown.js';

/** Single-page presentation reuses the ordinary lesson shell, Source and content loader. */
export function mountSinglePage(renderer, root, state, content) {
    const document = renderer.destination.ownerDocument;
    const element = id => document.getElementById(id);
    const node = id => renderer.elements.get(element(id)).node;
    const shell = node('gallery-single');
    const clear = () => {
        shell.requests.inflight?.cancel();
        if (element('preview-single')) content.reset('single');
        if (shell.value) for (const child of shell.value.getNodes()) shell.value.popNode(child.label);
        root.singlePanelRequest = null;
        state.setItem('singleUrl', null);
    };
    /** A directory with a Markdown index has no page to load: its text goes in Explanation. */
    const showDirectory = (entry, markdown) => {
        const description = node('description-single');
        for (const child of description.value.getNodes()) description.value.popNode(child.label);
        description.builder.wrapSource(description).div(markdown, {class:'gallery-directory-markdown', padding:'24px'});
        const text = element('description-single').querySelector('.gallery-directory-markdown');
        renderReadme(text, {base:entry.url, lessons:state.getItem('featureExamples')}).catch(error => console.error(error));
        state.setItem('lessonViews.single', 'explanation');
    };
    let viewBeforeDirectory = null;
    return {
        async ensure() {
            if (element('preview-single')) return;
            if (!root.singlePanelRequest) {
                root.singlePanelRequest = renderer.binding.gramlot.src.remoteSource(shell, 'single_panel');
            }
            const request = root.singlePanelRequest;
            try { await request; }
            finally { if (root.singlePanelRequest === request) root.singlePanelRequest = null; }
        },
        prepare(entry) {
            entry.panel = element('gallery-single');
            entry.frame = element('frame-single');
            entry.code = element('codepane-single');
        },
        update(entry) {
            if (state.getItem('singleUrl') === entry.url) return;
            content.reset('single');
            state.setItem('singleUrl', entry.url);
            const header = entry.panel.querySelector('header');
            renderer.elements.get(header.querySelector('h2')).node.setValue(entry.title);
            renderer.elements.get(header.querySelector('p')).node.setValue(entry.node.attr.description ?? '');
            const markdown = Object.hasOwn(entry.node.attr, 'markdown') ? entry.node.attr.markdown : null;
            const lesson = entry.node.attr.key != null && !entry.node.attr.category && entry.node.attr.module == null;
            // The view chosen on lessons is restored when a page follows the directory.
            // Read it before Example is hidden: hiding the selected tab changes the selection.
            if (markdown !== null && viewBeforeDirectory === null) viewBeforeDirectory = state.getItem('lessonViews.single') ?? 'example';
            node('preview-stage-single').setAttr({hidden:markdown !== null});
            node('description-single').setAttr({hidden:!lesson && markdown === null});
            node('codepane-single').setAttr({hidden:!lesson});
            node('gallery-guide').setAttr({hidden:entry.key !== 'l04'});
            if (markdown !== null) {
                showDirectory(entry, markdown);
                return;
            }
            if (viewBeforeDirectory !== null) {
                // With "Keep view between examples" the settings copy lessonView to the next lesson:
                // while the directory showed Explanation, lessonView followed it.
                state.setItem('lessonView', viewBeforeDirectory);
                state.setItem('lessonViews.single', viewBeforeDirectory);
                viewBeforeDirectory = null;
            }
            node('frame-single').setAttr({src:entry.url, title:entry.title});
            if (lesson) content.observe(entry.key, 'single');
        },
        clear,
    };
}
