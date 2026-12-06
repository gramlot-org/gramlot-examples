import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const section = root.section({padding: '16px', border_radius: '8px',
            background: 'var(--gramlot-surface-subtle)'});
        section.h2('Learning topics', {color: 'var(--gramlot-action)'});
        const items = section.ul();
        for (const name of ['HTML', 'SVG', 'Data']) items.li(name);
    }
}
