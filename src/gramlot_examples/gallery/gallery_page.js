import {renderMarkdownHtml} from '@gramlot/gramlot';

const rendering = new WeakMap();

/**
 * The browser methods of GalleryPage (gallery_page.py): the proxy `gramlot.gallery`.
 *
 * The page above a lesson sends its settings: they arrive below `_gramlot.settings` in the Data of the lesson.
 * A lesson with no page above it receives nothing.
 */
gramlot.addProxy('gallery', {
    /** The setting `touchMode` changed: set the touch mode of the page to `auto`, `on` or `off`. */
    setTouchMode(node, {mode}) {
        // Standalone lessons have no parent settings during initialization.
        if (mode != null) gramlot.dom.setTouchMode(mode);
    },

    overview(node, {texts}) {
        const key = window.location.hash.slice(1);
        // A fragment selects an existing entry, never a dynamic Data path.
        const text = texts.getNodes().find(item => item.label === key)?.getValue();
        node.SET('.overview', Boolean(text));
        if (text) node.SET('.explanation', text);
    },

    async showExplanation(node, {text, target: source, lesson}) {
        const target = gramlot.dom.getDomNode(source);
        const token = Symbol();
        rendering.set(target, token);
        // The build callback can carry the embedded Markdown even after the
        // edition has resolved. Use the same pinned object as the header.
        const gallery = gramlot.data.getItem('_gramlot.gallery');
        if (gallery?.getItem('approvedOnly') === true) {
            const key = gallery.getItem('liveKey');
            const keys = gallery.getItem('editorialBundle') === true ? '*' : key;
            await gramlot.galleryEditorial.load(keys, key, row => {
                text = row.texts[gramlot.data.getItem('_gramlot.language')] ?? row.texts.en;
            });
        }
        if (!text || rendering.get(target) !== token) return;
        const html = await renderMarkdownHtml(text, target.ownerDocument);
        if (rendering.get(target) !== token) return;
        target.innerHTML = html;
        const view = target.ownerDocument.defaultView;
        for (const anchor of target.querySelectorAll('a[href]')) {
            const url = anchor.getAttribute('href');
            // Only the links resolved by the gallery application carry this Markdown title.
            if (anchor.title !== 'gallery') {
                Object.assign(anchor, {target: '_blank', rel: 'noopener'});
                continue;
            }
            anchor.removeAttribute('title');
            anchor.setAttribute('href', '../'.repeat(lesson.split('/').length - (view.location.pathname.endsWith('/index.html') ? 0 : 1)) + url);
            if (view.parent === view) continue;
            anchor.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                gramlot.publish({topic: 'galleryOpen', parent: true}, {url});
            });
        }
    },
});
