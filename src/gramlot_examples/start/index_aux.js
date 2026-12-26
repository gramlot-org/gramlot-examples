const systemDark = matchMedia('(prefers-color-scheme: dark)');
function scheme(doc) {
    const mode = doc.documentElement.dataset.theme;
    return mode === 'dark' || mode === 'light' ? mode : systemDark.matches ? 'dark' : 'light';
}
const watched = new WeakSet();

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

const headerStyles = `
.gramlot-index-header #gallery-sections { font-weight: 700; }
@media (max-width: 700px) {
    .gramlot-index-header { position: relative; container-type: inline-size; margin-block-end: calc(max(var(--gramlot-field-height, 32px), var(--gramlot-touch-target, 0px)) + 12px); }
    #gallery-search-group { position: absolute; inset-inline-start: 10px; top: 100%; }
    #gallery-search-group .gramlot-labelbox { position: absolute; top: 4px; min-inline-size: calc(100cqi - 20px); --gallery-search-width: 100%; }
}
@media (max-width: 460px) {
    #multiframe-menubar { gap: 2px; }
    #gallery-brand { max-inline-size: 34vw; }
    #gallery-title { overflow: hidden; text-overflow: ellipsis; }
    #gallery-brand img:first-child { display: none; }
    .gramlot-index-header { padding-inline: 2px !important; }
    #gallery-title, .gramlot-index-header #gallery-sections { font-size: min(1em, max(12px, 3vw)); }
    .gramlot-index-header #gallery-sections { max-inline-size: 25vw; }
}
`;

// Core Settings owns surface colors in each document. Keep Gallery styling on the bars.
function updateBars(doc) {
    if (!doc?.head || doc.URL === 'about:blank') return;
    if (!watched.has(doc)) {
        watched.add(doc);
        doc.addEventListener('load', event => {
            if (event.target.localName === 'iframe') updateBars(event.target.contentDocument);
        }, true);
        const style = doc.createElement('style');
        style.id = 'gallery-bars';
        doc.head.append(style);
        const refresh = () => {
            style.textContent = (scheme(doc) === 'light' ? lightBars : '')
                + (doc === document ? headerStyles : '');
        };
        doc.addEventListener('index:theme-applied', refresh);
        systemDark.addEventListener('change', refresh);
        doc.defaultView.addEventListener('pagehide', () => systemDark.removeEventListener('change', refresh), {once:true});
        refresh();
    }
    for (const frame of doc.querySelectorAll('iframe')) updateBars(frame.contentDocument);
}

gramlot.addProxy('logic', {
    setupGalleryBars(node, {liveKeys = '', approvedOnly = false} = {}) {
        if (liveKeys) gramlot.galleryLabels.watchIndex(liveKeys, approvedOnly, entry => {
            for (const item of node.GET('.searchIndex').getNodes()) {
                const url = item.attr.key.split('|')[1].split('?')[0];
                if (url === '/' + entry.path) {
                    item.setAttr({tags:entry.tags.join(' '), description:entry.heading,
                        trail:[entry.section, entry.group]});
                    item.setValue(entry.title);
                } else if (url === '#' + entry.mount) {
                    item.setAttr({trail:[entry.section]});
                } else if (url === '#' + entry.mount + '-' + entry.groupKey) {
                    item.setAttr({trail:[entry.section, entry.group]});
                }
            }
        });
        const captions = node.GET('.captions');
        for (const item of captions.getNodes()) {
            captions.setItem(item.label, gramlot.galleryLabels.text(item.getValue()));
        }
        updateBars(document);
    },
    searchGalleries(node, {_querystring = '', _id}) {
        const query = (_querystring ?? '').trim().toLowerCase();
        const words = query.split(/\s+/);
        const rows = [];
        for (const item of node.GET('.searchIndex').getNodes()) {
            const id = item.attr.key;
            const {code, description, trail} = item.attr;
            const parts = [item.getValue()];
            if (code) parts.push(code, description);
            parts.push(trail.join(' › '));
            const name = parts.join(' · ');
            if (_id != null) {
                if (id === _id) {
                    rows.push({id, name});
                    break;
                }
                continue;
            }
            const title = name.toLowerCase();
            const text = title + ' ' + (item.attr.tags ?? '').toLowerCase() + ' ' + id.slice(id.indexOf('|') + 1).split('?')[0].toLowerCase();
            if (!words.every(word => text.includes(word))) continue;
            const rank = code?.toLowerCase() === query ? 0 : title.startsWith(query) ? 1 : 2;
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
