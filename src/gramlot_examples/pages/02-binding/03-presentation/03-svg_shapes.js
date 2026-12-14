import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'shapes'});
        const work = pane.formlet({col_min_width: "22rem"});
        const controls = work.formlet({class: "card"});
        controls.horizontalSlider({lbl: "Rectangle width", min: 20, max: 95, live: true, id: "width", value: "^.width"});
        controls.horizontalSlider({lbl: "Circle radius", min: 10, max: 45, live: true, id: "radius", value: "^.radius"});
        controls.horizontalSlider({lbl: "Ellipse height", min: 10, max: 45, live: true, id: "ry", value: "^.ry"});
        controls.horizontalSlider({lbl: "Stroke width", min: 1, max: 14, live: true, id: "stroke", value: "^.stroke"});
        controls.colorpicker({lbl: "Triangle color", default: "#456bc4", id: "triangle", value: "^.triangle"});
        controls.textbox({lbl: "Label", default: "rectangle · circle · ellipse · line · polyline · polygon", id: "label", live: true, value: "^.label"});
        const figure = work.figure({class: 'card'});
        const art = figure.svg({viewBox: '0 0 480 200', role: 'img', aria_labelledby: 'shapes-title', class: 'example-art'});
        art.title('Six geometric shapes', {id: 'shapes-title'});
        art.rect({default_width: 95, x: 15, y: 20, width: '^.width', height: 75, rx: 14, fill: 'var(--gramlot-action)', id: 'rect'});
        art.circle({default_r: 38, cx: 172, cy: 58, r: '^.radius', fill: 'var(--gramlot-warning)', id: 'circle'});
        art.ellipse({default_ry: 38, cx: 263, cy: 58, rx: 26, ry: '^.ry', fill: 'var(--gramlot-selected)', stroke: 'var(--gramlot-action)', stroke_width: 2, id: 'ellipse'});
        art.line({default_stroke_width: 7, x1: 294, y1: 20, x2: 315, y2: 98, stroke: 'currentColor', stroke_width: '^.stroke', stroke_linecap: 'round'});
        art.polyline({points: '325,95 345,25 365,70 385,25 405,95', fill: 'none', stroke: 'var(--gramlot-success)',
            stroke_width: '^.stroke', stroke_linejoin: 'round', id: 'polyline'});
        art.polygon({points: '430,95 450,20 470,95', fill: '^.triangle', id: 'polygon'});
        art.text('^.label', {x: 18, y: 150, fill: 'currentColor', font_size: 17, id: 'caption'});
        figure.figcaption('The shape attributes are pointers into the Data.');

    }
}
