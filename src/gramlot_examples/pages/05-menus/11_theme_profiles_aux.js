/**
 * The browser file of the lesson 11_theme_profiles. It adds its methods to the proxy `logic`:
 * the name `save` in the page names the method `gramlot.logic.save`.
 */
gramlot.addProxy('logic', {
    mountLook(node) {
        // The page takes the presentation settings at `look`: theme, appearance and spacing.
        const release = gramlot.dom.mountIndexTheme('look');
        gramlot.src.renderer.onDispose(node.parentNode, release);
    },
    save(node) { node.SET('preview.notice', `Saved locally: ${node.GET('preview.name')}`); },
    reset(node) { node.SET('preview.name', 'North studio'); node.SET('preview.notice', 'Draft reset'); },
    toggleDetails(node) { node.SET('preview.details', !node.GET('preview.details')); },
    openDialog(node) { node.SET('preview.open', true); },
    openFloating(node) { node.SET('preview.floating', true); },
    closeWindow(node, message) { node.SET(message.parameters.path, false); },
});
