/** A selection waits in Data until its own managed frame announces readiness. */
gramlot.addProxy('logic', {
    focusSearch(node, {field}) {
        this.page.dom.getDomNode(field).focus();
    },
    openSearchResult(node, {choice, frame, ready, target}) {
        if (!choice) return;
        const [destination, url] = choice.split('|');
        if (destination !== frame) return;
        node.SET('.searchOpen', false);
        node.SET('.active', frame);
        if (!ready) return;
        this.page.publish({topic:'galleryOpen', iframe:target}, {url, globalSearch:true});
        node.SET('.searchChoice', null);
    },
});
