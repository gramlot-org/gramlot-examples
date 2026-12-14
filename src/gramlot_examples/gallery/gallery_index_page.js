/**
 * The browser methods of GalleryIndexPage (gallery_index_page.py): the proxy `gramlot.gallery_index`.
 */
gramlot.addProxy('gallery_index', {
    openLesson(node, {url, navigation, tree, globalSearch}) {
        const path = navigation.forEach((item, {_pathlist}) => {
            if (item.attr.url === url) return _pathlist.join('.');
        }, {deep:true, kwargs:{_pathlist:[]}});

        if (!path) return;
        if (globalSearch) {
            node.SET('.navigationSearch', '');
            node.SET('.navigationOpen', true);
            // The selected leaf may be inside a branch the reader has since collapsed.
            if (node.GET('.navigationSelection') === path) gramlot.dom.getDomNode(tree).retrySelection();
        }
        node.SET('.navigationSelection', path);
    },
});
