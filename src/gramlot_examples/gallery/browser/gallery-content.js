import {highlightCode} from './code-highlight.js';
import {renderReadme} from './markdown.js';

/** Load teaching content when its actual panel is visible, retaining it in Source. */
export function mountGalleryContent(renderer, root) {
    const document = renderer.destination.ownerDocument;
    const byId = id => document.getElementById(id);
    const node = element => renderer.elements.get(element).node;
    const entries = new Map();
    let disposed = false;

    async function format({key, view}) {
        if (view === 'description') {
            const readme = byId(`readme-${key}`);
            readme.textContent = node(readme).value;
            const lessons = root.builder.data.getItem('galleryIndex.featureExamples');
            await renderReadme(readme, {base: lessons?.getNode(key)?.attr.url ?? null, lessons});
            return;
        }
        const code = byId(`code-${key}`);
        const panel = code.closest('.gallery-source-tabs');
        for (const listing of panel.querySelectorAll('pre > code')) {
            listing.textContent = node(listing).value;
            highlightCode(listing);
        }
    }

    async function load(entry) {
        if (entry.loading) return;
        entry.loading = true;
        const targetId = entry.view === 'code' ? `code-tabs-${entry.panelKey}` : entry.element.id;
        const target = node(byId(targetId));
        const current = () => {
            const element = byId(targetId);
            return entries.get(entry.element) === entry && element && renderer.elements.get(element)?.node === target ? element : null;
        };
        // A rebuilt gallery can observe the same Source while its request is pending: the request
        // belongs to the target Source node (`_internal`).
        let request = target._internal.galleryContentRequest;
        if (!request) {
            request = renderer.binding.gramlot.src.remoteSource(target, 'lesson', {key: entry.key, view: entry.view});
            target._internal.galleryContentRequest = request;
        }
        try {
            const mounted = await request;
            if (disposed || !current() || !mounted) return;
            if (entry.view === 'code') {
                const nativePanel = node(byId(`code-panel-${entry.key}`));
                target.setAttr({selectedPage:nativePanel.attr.pageName});
            }
            await format(entry);
            if (!current()) return;
            observer.unobserve(entry.element);
            entries.delete(entry.element);
        } catch {
            if (disposed || !current()) return;
            const status = current().querySelector('[role="status"]');
            node(status).setValue('Could not load this content. Close and reopen the panel to retry.');
        } finally {
            if (target._internal.galleryContentRequest === request) delete target._internal.galleryContentRequest;
            entry.loading = false;
        }
    }

    const observer = new document.defaultView.IntersectionObserver(records => {
        for (const record of records) {
            const entry = entries.get(record.target);
            if (!entry) continue;
            const visible = record.isIntersecting && record.intersectionRect.width > 0 && record.intersectionRect.height > 0;
            if (visible && !entry.visible) void load(entry);
            entry.visible = visible;
        }
    });

    const dispose = () => { disposed = true; observer.disconnect(); entries.clear(); };
    renderer.onDispose(root, dispose);
    return {
        reset(panelKey) {
            for (const [element, entry] of entries) if (entry.panelKey === panelKey) {
                observer.unobserve(element); entries.delete(element);
            }
            for (const [view, id] of [['description', `description-${panelKey}`], ['code', `code-tabs-${panelKey}`]]) {
                const target = node(byId(id));
                target.requests.inflight?.cancel();
                delete target._internal.galleryContentRequest;
                for (const child of target.value.getNodes()) target.value.popNode(child.label);
                const body = target.builder.wrapSource(target);
                if (view === 'code') {
                    target.setAttr({selectedPage:null});
                    body.contentPane({title:'Code'}).p('Loading code…', {role:'status'});
                } else body.p('Loading explanation…', {role:'status'});
            }
        },
        observe(key, panelKey=key) {
            for (const [view, id, loaded] of [
                ['code', `codepane-${panelKey}`, `code-${key}`],
                ['description', `description-${panelKey}`, `readme-${key}`],
            ]) {
                const element = byId(id);
                const entry = {key, panelKey, view, element, visible: false, loading: false};
                if (byId(loaded)) format(entry).catch(error => console.error(error));
                else if (!entries.has(element)) {
                    entries.set(element, entry);
                    observer.observe(element);
                }
            }
        },
        dispose,
    };
}
