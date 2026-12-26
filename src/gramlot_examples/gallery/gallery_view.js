// Only explicitly selected hosted lessons subscribe. Keep each request serial so
// slow responses cannot overwrite a more recent edit. Offline pages never poll.
function watchLesson(gallery, key, frame) {
    const approved = gallery.getItem('approvedOnly') === true;
    function render(update) {
        const language = gramlot.data.getItem('_gramlot.language') || 'en';
        const text = update.texts[language] ?? update.texts.en;
        if (typeof text !== 'string' || typeof update.summary !== 'string') return;
        gallery.setItem('summary', update.summaries?.[language] ?? update.summary);
        gallery.setItem('explanation', text);
        if (update.index) {
            const {labels, heading, title} = update.index;
            gallery.setItem('heading', labels.heading[language] ?? heading);
            gallery.setItem('variantTitle', labels.title[language] ?? title);
        }
    }
    if (approved) {
        const keys = gallery.getItem('editorialBundle') === true ? '*' : key;
        gramlot.galleryEditorial.load(keys, key, update => {
            render(update);
            gallery.setItem('liveRevision', update.revision);
        });
        return;
    }
    const host = gallery.getItem('liveHost');
    const original = host ? gallery.getItem(host) : null;
    const storageKey = 'gallery.live.' + host + '.' + key;
    let revision = 0, timer, stopped = false, fingerprint;
    const controller = new AbortController();
    async function refresh() {
        let delay = 250;
        try {
            if (document.hidden || (frame && !frame.getClientRects().length)) return;
            const response = await fetch('/gallery-live/' + key + '.json', {
                cache:'no-store', signal:AbortSignal.any([controller.signal, AbortSignal.timeout(3000)])
            });
            if (!response.ok) throw new Error('Missing live lesson ' + key);
            const update = await response.json();
            if (stopped || update.schema !== 1 || update.key !== key ||
                !Number.isSafeInteger(update.revision) || update.revision <= revision) return;
            render(update);
            if (host && host !== 'rust' && update.code?.[host] && typeof original === 'string') {
                const expected = update.code[host];
                if (!fingerprint) {
                    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(original));
                    fingerprint = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
                }
                if (stopped) return;
                if (expected === fingerprint) sessionStorage.removeItem(storageKey);
                else if (gallery.getItem(host) !== original) {
                    gallery.setItem('status', 'Source changed on disk. Your draft was retained.');
                    return;
                } else if (sessionStorage.getItem(storageKey) !== expected) {
                    sessionStorage.setItem(storageKey, expected);
                    location.reload();
                } else {
                    console.warn('Gallery source did not reload', key);
                }
            }
            revision = update.revision;
            gallery.setItem('liveRevision', revision);
        } catch (error) {
            delay = 2000;
            if (!stopped) console.warn('Live lesson unavailable', error);
        } finally {
            if (!stopped) timer = setTimeout(refresh, delay);
        }
    }
    window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        stopped = true;
        clearTimeout(timer);
        controller.abort();
    });
    refresh();
}

// Each lesson reads its own selection before rendering. An already open
// index needs no event listener or callback from the same release.
function mount() {
    const frame = window.frameElement;
    const gallery = gramlot.data.getItem('_gramlot.gallery');
    const key = gallery?.getItem('liveKey');
    if (key && /^[a-zA-Z0-9_-]+$/.test(key)) watchLesson(gallery, key, frame);
    if (!frame?.ownerDocument.defaultView.gramlot?.gallery_index) return;
    const files = gramlot.src.source.getNodeByAttr('id', 'gallery-sources');
    if (!files) return;
    const pages = files.value.getNodes().map(child => child.attr.pageName);
    const index = frame.ownerDocument.defaultView;
    const host = index.frameElement?.id?.startsWith('multiframe-') ? index.parent : index;
    const view = host.gramlot.data;
    // Only a visible lesson can change the preference. A missing file leaves it intact.
    const restore = () => {
        const panel = view.getItem('index.lessonPanel');
        const source = view.getItem('index.lessonSource');
        const match = pages.find(name => name.toLowerCase() === source);
        if (match) gallery.setItem('sourceLanguage', match);
        if (panel) gallery.setItem('panel', panel);
    };
    restore();
    // Initial selection by the source tabs is not a user change of language.
    if (!gallery.getItem('sourceLanguage') && pages.length) gallery.setItem('sourceLanguage', pages[0]);
    gallery.subscribe('galleryView', {any: ({node}) => {
        if (!frame.getClientRects().length) return;
        if (node.label === 'panel') view.setItem('index.lessonPanel', node.getValue());
        if (node.label === 'sourceLanguage') {
            const name = node.getValue()?.toLowerCase();
            if (name && !name.startsWith('helper_')) view.setItem('index.lessonSource', name);
        }
    }});
    // Existing frames keep their demo state when the reader returns to them.
    let visible = Boolean(frame.getClientRects().length);
    const observer = new index.ResizeObserver(() => {
        const shown = Boolean(frame.getClientRects().length);
        if (shown && !visible) restore();
        visible = shown;
    });
    observer.observe(frame);
    window.addEventListener('pagehide', () => observer.disconnect(), {once:true});
}

gramlot.addProxy('gallery_view', {mount});
