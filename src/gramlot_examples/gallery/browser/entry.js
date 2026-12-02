export {Logic as WorkspaceLogic} from '../workspace-logic.js';
import {openFeatureExample} from './gallery-features.js';
import {mountGalleryModules} from './gallery-modules.js';
import {GalleryCodeLogic} from './gallery-code-logic.js';
import {mountGallery, initializeNavigation} from './gallery.js';
import {mountGalleryInspector} from './gallery-inspector.js';

/** The gallery uses the ordinary Page Logic lifecycle. */
export class Logic {
    announceCatalogue(node, {key, position}) {
        if (window.parent !== window && this.page.state === 'started') {
            queueMicrotask(() => this.page.publish({topic:'galleryReady', parent:true}, {key, position}));
        }
    }
    selectLinkedGallery(node, {key}) {
        this.page.publish({topic:'gallerySelection', parent:true}, {key});
    }
    galleryOpenFeature(node) {
        const renderer = this.page.src.renderer;
        const root = renderer.elements.get(renderer.destination.ownerDocument.getElementById('gallery')).node;
        return openFeatureExample(root, node.label);
    }
    galleryCodeMount(node, args) { return GalleryCodeLogic.prototype.galleryCodeMount.call(this, node, args); }
    galleryCodeSave(node, args) { return GalleryCodeLogic.prototype.galleryCodeSave.call(this, node, args); }
    galleryCodeRevert(node, args) { return GalleryCodeLogic.prototype.galleryCodeRevert.call(this, node, args); }
    galleryInitialize() {
        const renderer = this.page.src.renderer;
        const root = renderer.elements.get(renderer.destination.ownerDocument.getElementById('gallery')).node;
        initializeNavigation(renderer, root);
    }
    galleryMount() {
        const renderer = this.page.src.renderer;
        const document = renderer.destination.ownerDocument;
        const root = renderer.elements.get(document.getElementById('gallery')).node;
        const inspector = mountGalleryInspector(renderer, root, document.getElementById('gallery-inspector-panel'));
        mountGallery(renderer, root, inspector);
        void mountGalleryModules(this.page, root).catch(error => {
            if (this.page.state !== 'disposed') root.builder.nodeById('gallery-load-status').setValue(`Mobile application: ${error.message}`);
        });
    }
}
