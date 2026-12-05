/**
 * The browser methods of GalleryPage (gallery_page.py): the proxy `gramlot.gallery`.
 *
 * The page above a lesson sends its values with the publication `parent_change`:
 * `{changes: [{name, old, new}]}`. A lesson knows the values `labelPosition` and `touchMode`.
 * A lesson with no page above it receives nothing and keeps what its Source says.
 */
const LABEL_POSITIONS = ['example', 'TL', 'TC', 'TR', 'L', 'R', 'BL', 'BC', 'BR'];
const TOUCH_MODES = ['auto', 'on', 'off'];
// The `lbl_position` that the Source of the lesson gave to each node, before the first change.
const originals = new Map();

gramlot.addProxy('gallery', {
    /** The page above changed some values: apply the values that a lesson knows. */
    parentChange({changes}) {
        for (const change of changes) {
            if (change.name === 'labelPosition') this.setLabelPosition(change.new);
            else if (change.name === 'touchMode') this.setTouchMode(change.new);
        }
    },

    /** Put the label of each field at `position`; `example` gives back what the lesson wrote. */
    setLabelPosition(position) {
        if (!LABEL_POSITIONS.includes(position)) throw new Error(`Unknown label position: ${position}`);
        const renderer = gramlot.src.renderer;
        if (position === 'example') {
            for (const [node, attrs] of originals) if (renderer.records.has(node)) node.setAttr(attrs);
            originals.clear();
            return;
        }
        for (const [node] of renderer.records) {
            if (node.getAttr('lbl') == null) continue;
            const component = node._getMeta('gramlot_component');
            if (component && !component.parameters.value) continue;
            if (!originals.has(node)) originals.set(node, {lbl_position: node.getAttr('lbl_position')});
            node.setAttr({...originals.get(node), lbl_position: position});
        }
    },

    /** Set the touch mode of the page: `auto`, `on` or `off`. */
    setTouchMode(mode) {
        if (!TOUCH_MODES.includes(mode)) throw new Error(`Unknown touch mode: ${mode}`);
        gramlot.dom.setTouchMode(mode);
    },
});

gramlot.subscribe('parent_change', payload => gramlot.gallery.parentChange(payload));
