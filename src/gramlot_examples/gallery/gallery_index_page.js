/**
 * The browser methods of GalleryIndexPage (gallery_index_page.py): the proxy `gramlot.gallery_index`.
 */
import {Bag, createDOMPurify, loadMarkdown} from '@gramlot/gramlot';

/** The path in the navigation of each lesson, by the address of the lesson. */
function lessonPaths(navigation, prefix = '', paths = new Map()) {
    for (const node of navigation.getNodes()) {
        const path = prefix + node.label;
        if (node.attr.url) paths.set(node.attr.url, path);
        if (node.value instanceof Bag) lessonPaths(node.value, `${path}.`, paths);
    }
    return paths;
}

gramlot.addProxy('gallery_index', {
    openLesson(node, {url, navigation, tree, globalSearch}) {
        const path = navigation.forEach((item, {_pathlist}) => {
            if (item.attr.url === url) return _pathlist.join('.');
        }, {deep:true, kwargs:{_pathlist:[]}});

        if (!path) return;
        if (globalSearch) {
            node.SET('.navigationSearch', '');
            node.SET('.navigationOpen', true);
            // The selected leaf may be inside a branch the reader has since collapsed.
            if (node.GET('.navigationSelection') === path) gramlot.dom.getDomNode(tree).retrySelection();
        }
        node.SET('.navigationSelection', path);
    },

    /**
     * Write the Markdown `text` of a lesson in the element `target`. The server wrote the address of a lesson
     * in each link to a lesson. A click on a link to a lesson of `navigation` writes the path of the lesson at
     * the Data path `selection`: the index opens the lesson. Each other link opens in a new tab of the browser.
     */
    async showExplanation(node, {text, target, navigation, selection}) {
        const {default: MarkdownIt} = await loadMarkdown();
        const purifier = createDOMPurify(target.ownerDocument.defaultView);
        target.innerHTML = purifier.sanitize(new MarkdownIt({html: true}).render(text), {
            USE_PROFILES: {html: true}, FORBID_TAGS: ['style', 'form', 'input', 'button', 'select', 'textarea'],
        });
        const paths = lessonPaths(navigation);
        for (const anchor of target.querySelectorAll('a[href]')) {
            const path = paths.get(anchor.getAttribute('href'));
            if (path === undefined) {
                Object.assign(anchor, {target: '_blank', rel: 'noopener'});
                continue;
            }
            anchor.addEventListener('click', event => {
                event.preventDefault();
                gramlot.data.setItem(selection, path);
            });
        }
    },
});
