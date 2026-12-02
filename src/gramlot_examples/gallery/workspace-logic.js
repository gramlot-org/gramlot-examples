/** Commands shared by the persistent gallery workspace on all hosts. */
export class Logic {
    mountGalleryWorkspace(node) {
        const release = this.page.dom.mountIndexTheme('galleryWorkspace');
        const portrait = window.matchMedia('(max-width: 1023px) and (orientation: portrait)');
        const position = () => node.SET('.portrait', portrait.matches);
        position();
        portrait.addEventListener('change', position);
        this.page.src.renderer.onDispose(node.parentNode, () => {
            portrait.removeEventListener('change', position);
            release();
        });
    }

    switchGallery(node) {
        this.switchLinkedGallery(node, node.getAttr('parameters'));
    }

    switchLinkedGallery(node, {key}) {
        const url = node.GET('.urls').getNode([key]);
        if (!url) return;
        const position = node.GET('.positions.' + key);
        node.SET('.toolsReady', !!position);
        if (key !== 'documentation') node.SET('.position', position || 'auto');
        if (!node.GET('.opened.' + key)) node.SET('.opened.' + key, url.getValue());
        node.SET('.active', key);
        node.SET('.error', null);
    }

    catalogueReady(node, {key, position}) {
        node.SET('.positions.' + key, position);
        if (node.GET('.active') === key) {
            node.SET('.position', position);
            node.SET('.toolsReady', true);
        }
    }

    workspaceCommand(node) {
        const {topic} = node.getAttr('parameters');
        try {
            this.page.publish({topic, iframe:'catalogue-' + node.GET('.active')});
            node.SET('.error', null);
        } catch (error) {
            node.SET('.error', error.message);
        }
    }

    async workspaceLogout(node) {
        try {
            const response = await fetch('/_auth/logout', {method:'POST', credentials:'same-origin'});
            if (!response.ok || (await response.json()).status !== 'ok') throw new Error('Logout failed.');
            window.location.replace('/');
        } catch (error) {
            node.SET('.error', error.message);
        }
    }
}
