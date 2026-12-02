const lessonFields = `input:not([type=checkbox],[type=radio],[type=button],[type=submit],[type=reset]), select, textarea,
    gramlot-textbox, gramlot-passwordbox, gramlot-text-box-area, gramlot-number-text-box,
    gramlot-date-text-box, gramlot-time-text-box, gramlot-filtering-select, gramlot-combo-box,
    gramlot-db-select, gramlot-db-combo-box, gramlot-horizontal-slider`;
const lessonStyles = `
.example-page :where(${lessonFields}),
.example-page .gramlot-labelbox:has(> .control-box > :is(${lessonFields})) {
    max-inline-size: min(100%, 28rem);
}
.example-page.stack > :is(button, input[type=button], input[type=submit], input[type=reset]) {
    inline-size: fit-content;
    justify-self: start;
    align-self: start;
}
`;

/** Size lesson controls and honor the standalone appearance requested by the launcher. */
export function mountFramePresentation(renderer, node) {
    const window = renderer.destination.ownerDocument.defaultView;
    const appearance = node.getAttr('data_appearance');
    if (window.parent === window && appearance == null) return;
    if (appearance != null) renderer.binding.gramlot.dom.setFrameAppearance(appearance);
    const style = node.builder.wrapSource(node.parentBag).style(lessonStyles);
    renderer.onDispose(node, () => { if (style.parentBag) style.parentBag.popNode(style.label); });
}
