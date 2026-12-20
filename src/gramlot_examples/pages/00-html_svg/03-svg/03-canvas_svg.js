import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const canvas = root.canvasSvg({height:'350px', width:'100%'});
        const svg = canvas.svg({movable:true, width:600, height:280, style:'max-inline-size:none', viewBox:'0 0 600 280'});
        svg.line({moveFrom:'A', moveTo:'B', x1:90, y1:80, x2:260, y2:80,
            stroke:'slategray', stroke_width:2});
        svg.path({moveFrom:'B', moveTo:'C', d:'M260 80 C390 80 390 200 510 200',
            stroke:'slategray', stroke_width:2, fill:'none'});

        for (const [key, parent, x, y] of [['A', null, 90, 80], ['B', 'A', 260, 80], ['C', 'B', 510, 200]]) {
            const node = svg.g({movable:true, moveId:key, moveParent:parent, transform:`translate(${x} ${y})`});
            node.circle({r:26, fill:'teal'});
            node.text(key, {text_anchor:'middle', y:5, fill:'white'});
        }
    }
}
