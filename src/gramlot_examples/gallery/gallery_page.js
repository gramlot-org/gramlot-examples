/**
 * The browser methods of GalleryPage (gallery_page.py): the proxy `gramlot.gallery`.
 *
 * The page above a lesson sends its settings: they arrive below `_gramlot.settings` in the Data of the lesson.
 * A lesson with no page above it receives nothing.
 */
gramlot.addProxy('gallery', {
    /** The setting `touchMode` changed: set the touch mode of the page to `auto`, `on` or `off`. */
    setTouchMode(node, {mode}) {
        gramlot.dom.setTouchMode(mode);
    },
});
