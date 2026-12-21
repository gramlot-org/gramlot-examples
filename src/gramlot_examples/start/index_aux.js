// Keep separate preferences for the two schemes, including System changes.
// Only adjust theme backgrounds. Literal colors in the sample code stay intact.
const storageKey = scheme => 'gramlot.gallery.backgroundTone.' + scheme;
const clamp = value => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
function readLevel(scheme) {
    try {
        const saved = localStorage.getItem(storageKey(scheme));
        if (saved !== null && Number.isFinite(Number(saved))) return clamp(saved);
    } catch { /* Storage is optional. */ }
    return 50;
}
const levels = {light:readLevel('light'), dark:readLevel('dark')};
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function scheme(doc) {
    const mode = doc.documentElement.dataset.theme;
    return mode === 'dark' || mode === 'light' ? mode : systemDark.matches ? 'dark' : 'light';
}
const watched = new WeakSet();

// The midpoint is the recommended shade. Keep the surface hierarchy while
// moving toward white on the left in Light and black on the right in Dark.
const midpoint = {
    light: {base:250, container:245, layout:235, elevated:252},
    dark: {base:22, container:32, layout:24, elevated:43},
};
// Underlined tabs have a transparent strip above an opaque panel. Give
// their host the same surface as menu bars without changing panel colors.
const lightBars = `
:root {
    --gallery-bar: color-mix(in srgb, var(--gramlot-background) 92%, #263f61);
    --gallery-edge: color-mix(in srgb, var(--gramlot-background) 76%, #263f61);
    --gramlot-comp-tab-bar-track: var(--gallery-bar);
    --gramlot-tab-background: var(--gallery-bar);
    --gramlot-tab-border: var(--gallery-edge);
    --gramlot-tab-color: var(--gramlot-ink);
}
.gramlot-index-header { --gramlot-header-color: var(--gramlot-ink); }
:where(gramlot-tab-container, gramlot-tab-bar) {
    background-color: var(--gallery-bar);
}
:is(.gramlot-index-header, .gallery-variant-bar, .gramlot-grid-toolbar, .visual-editor-toolbar),
:where(gramlot-menu[role=toolbar]:not(.gramlot-toolbar-graphite, .gramlot-toolbar-graphite *, .gramlot-index-header *)) {
    background-color: var(--gallery-bar);
    box-shadow: inset 0 -1px var(--gallery-edge);
}
gramlot-menu[role=toolbar][aria-orientation=vertical]:not(.gramlot-toolbar-graphite, .gramlot-toolbar-graphite *) {
    box-shadow: inset -1px 0 var(--gallery-edge);
}
`;

const insetKey = 'gramlot.gallery.treeInset';
let treeInset = 1;
try {
    const saved = localStorage.getItem(insetKey);
    if (saved !== null && /^[0-4]$/.test(saved)) treeInset = Number(saved);
} catch { /* Storage is optional. */ }

const headerStyles = `
.gramlot-index-header > gramlot-menu:has(> #multiframe-settings-button) {
    min-inline-size: calc(var(--gramlot-touch-target, 0px) + 4px);
}
.gramlot-index-header #gallery-sections { font-weight: 700; }
.gramlot-index-header > .gallery-title { margin-inline-end: -6px; }
.gramlot-index-header > .gramlot-labelbox:has(#gallery-search) { flex-shrink: 0; }
@media (max-width: 700px) {
    .gramlot-index-header { flex-wrap: wrap; --gallery-search-width: 100%; }
    .gramlot-index-header > .gramlot-labelbox:has(#gallery-search) { order: 1; flex: 0 0 100%; margin-block-end: 6px; }
}
@media (max-width: 410px) {
    .gramlot-index-header > img:first-child { display: none; }
}
@media (max-width: 360px) {
    .gramlot-index-header { padding-inline: 4px !important; }
    .gramlot-index-header > .gallery-title { font-size: .9em; }
}
`;

function soften(doc) {
    const mode = scheme(doc);
    const distance = (mode === 'dark' ? 100 - levels.dark : levels.light) / 50;
    let style = doc.getElementById('gallery-surface-adjustment');
    if (!style) {
        style = doc.createElement('style');
        style.id = 'gallery-surface-adjustment';
        doc.head.append(style);
    }
    const rules = Object.entries(midpoint[mode]).map(([role, center]) => {
        const gray = Math.round(mode === 'dark' ? center * distance : 255 - (255 - center) * distance);
        return '--gramlot-color-bg-' + role + ':rgb(' + gray + ' ' + gray + ' ' + gray + ');';
    });
    rules.push('--gramlot-tree-inset-width:' + treeInset + 'px;');
    style.textContent = ':root{' + rules.join('') + '}' + (mode === 'light' ? lightBars : '')
        + (doc === document ? headerStyles : '');
}

// The gallery, its index and the current lessons are separate documents.
function updateSurfaces(doc, syncControl) {
    if (!doc?.head || doc.URL === 'about:blank') return;
    if (!watched.has(doc)) {
        watched.add(doc);
        doc.addEventListener('load', event => {
            if (event.target.localName === 'iframe') updateSurfaces(event.target.contentDocument, syncControl);
        }, true);
        doc.addEventListener('index:theme-applied', () => soften(doc));
        new MutationObserver(() => {
            if (doc === document) syncControl();
            soften(doc);
        }).observe(doc.documentElement, {attributes:true, attributeFilter:['data-theme']});
    }
    soften(doc);
    for (const frame of doc.querySelectorAll('iframe')) updateSurfaces(frame.contentDocument, syncControl);
}

/** A selection waits in Data until its own managed frame announces readiness. */
gramlot.addProxy('logic', {
    setupSoftness(node) {
        const sync = () => {
            const mode = scheme(document);
            node.SET('.softness', levels[mode]);
        };
        this.syncSoftness = sync;
        node.SET('.treeInset', treeInset);
        sync();
        updateSurfaces(document, sync);
        systemDark.addEventListener('change', () => {
            sync();
            updateSurfaces(document, sync);
        });
    },
    changeTreeInset(node, {width}) {
        if (width == null || !this.syncSoftness || treeInset === Number(width)) return;
        treeInset = Math.min(4, clamp(width));
        try { localStorage.setItem(insetKey, String(treeInset)); }
        catch { /* Keep the setting for the current page. */ }
        updateSurfaces(document, this.syncSoftness);
    },
    changeSoftness(node, {level}) {
        if (level == null || !this.syncSoftness) return;
        const mode = scheme(document);
        if (levels[mode] === clamp(level)) return;
        levels[mode] = clamp(level);
        try { localStorage.setItem(storageKey(mode), String(levels[mode])); }
        catch { /* The preference still works for the current page. */ }
        updateSurfaces(document, this.syncSoftness);
    },
    searchGalleries(node, {_querystring = '', _id}) {
        const query = (_querystring ?? '').trim().toLowerCase();
        const words = query.split(/\s+/);
        const rows = [];
        for (const item of node.GET('.searchIndex').getNodes()) {
            const id = item.attr.key;
            const name = item.getValue();
            if (_id != null) {
                if (id === _id) {
                    rows.push({id, name});
                    break;
                }
                continue;
            }
            const title = name.toLowerCase();
            const text = title + ' ' + id.slice(id.indexOf('|') + 1).split('?')[0].toLowerCase();
            if (!words.every(word => text.includes(word))) continue;
            const rank = title.split(' · ')[1] === query ? 0 : title.startsWith(query) ? 1 : 2;
            rows.push({id, name, rank});
        }
        rows.sort((a, b) => a.rank - b.rank);
        return {rows:rows.slice(0, 40), identifier:'id', caption:'name'};
    },
    openSearchResult(node, {choice, frame, ready, target}) {
        if (!choice) return;
        const [destination, url] = choice.split('|');
        if (destination !== frame) return;
        node.SET('.active', frame);
        if (!ready) return;
        this.page.publish({topic:'galleryOpen', iframe:target}, {url, globalSearch:true});
        node.SET('.searchChoice', null);
    },
});
