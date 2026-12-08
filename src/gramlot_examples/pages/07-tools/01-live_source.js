import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const main_content = root.main({node_label: 'main_content', class: 'example-page stack'});
        const heading = main_content.h1('Editable heading', {node_label: 'heading'});
        this.workspace(main_content, heading);
        this.motion(main_content);
    }

    workspace(main_content, heading) {
        const work = main_content.section({node_label: 'work', class: 'card stack'});
        work.h2('Build a list live');
        const toolbar = work.menu({presentation: 'bar'});
        const items = work.ul({node_label: 'items', class: 'live-items'});
        for (const title of ['Explore the Source', 'Try a live change']) items.li(title, {class: 'card'});

        toolbar.menuline({caption: 'Add item', items,
            action: "this.builder.wrapSource(items).li('A new item', {class: 'card'})"});
        toolbar.menuline({caption: 'Remove last', items,
            action: "const last = items.value.getNodes().at(-1); if (last) items.value.popNode(last.label)"});
        toolbar.menuline({caption: 'Clear list', items, action: 'items.value.clear()'});
        toolbar.menuline({caption: 'Change heading', heading, action: "heading.setValue('Source is alive!')"});
    }

    motion(main_content) {
        const motion = main_content.section({node_label: 'motion', class: 'card stack'});
        motion.h2('An animated Source attribute');
        motion.dataController({func: 'animate', _timing: 0.05});
        const scene = motion.svg({node_label: 'scene', viewBox: '0 0 320 100', role: 'img', aria_label: 'A circle moving from side to side'});
        scene.line({x1: 30, y1: 50, x2: 290, y2: 50, stroke: 'var(--gramlot-action)', stroke_width: 2});
        const ball = scene.circle({node_label: 'ball', cx: 160, cy: 50, r: 16, fill: 'var(--gramlot-action)'});
        const toolbar = motion.menu({presentation:'bar'});
        toolbar.menuline({caption: 'Change ball color', ball,
            action: "ball.setAttr({fill: 'var(--gramlot-warning)'})"});
        toolbar.menuline({caption: 'Remove animation', motion, action: 'motion.parentBag.popNode(motion.label)'});
    }
}
