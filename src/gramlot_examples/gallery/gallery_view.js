function variantGroup() {
    const frame = window.frameElement;
    return frame?.ownerDocument.defaultView.gramlot?.gallery_index?.variantGroup?.(frame);
}

function mountVariants() {
    const group = variantGroup();
    if (!group) return;
    const slot = gramlot.src.source.getNodeByAttr('id', 'gallery-variant-slot');
    const pane = gramlot.src.builder.wrapSource(slot);
    const selector = pane.div({display:'flex', align_items:'center', min_width:0, gap:'0.3rem'});
    selector.span('–', {font_weight:700});
    const menu = selector.menu({presentation:'bar', aria_label:'Variant', min_width:0});
    const list = menu.menuline({id:'gallery-variant', caption:group.active.title, font_weight:700}).menu();
    for (const item of group.items) {
        list.menuline({caption:item.title}).dataController({func:'gramlot.gallery_view.choose', url:item.url});
    }
}

// Each lesson reads its own selection before rendering. An already open
// index needs no event listener or callback from the same release.
function mount() {
    const frame = window.frameElement;
    if (!frame?.ownerDocument.defaultView.gramlot?.gallery_index) return;
    const files = gramlot.src.source.getNodeByAttr('id', 'gallery-sources');
    if (!files) return;
    const pages = files.value.getNodes().map(child => child.attr.pageName);
    const gallery = gramlot.data.getItem('_gramlot.gallery');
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

gramlot.addProxy('gallery_view', {
    mount() {
        mount();
        mountVariants();
    },
    choose(node, {url}) {
        const group = variantGroup();
        if (group?.items.some(item => item.url === url)) group.select(url);
    }
});
