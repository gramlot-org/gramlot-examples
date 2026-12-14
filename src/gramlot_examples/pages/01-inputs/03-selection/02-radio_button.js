import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const options = root.details({max_width: "24rem"});
        options.summary("Options · change the behavior");
        const controls = options.formlet({class: "stack", width: "100%", max_width: "24rem"});
        controls.checkbox({default: false, id: "locked", value: "^locked", lbl: "State", label: "Disable controls"});
        const fields = root.formlet({class: "card stack", width: "100%", max_width: "24rem"});
        for (const [code, caption] of [["standard", "Standard"], ["express", "Express"], ["pickup", "Pick up"]]) {
            fields.radioButton({id: code, value: `^${code}`, group: "delivery", label: caption,
                 disabled: "^locked"});
        }
        fields.radioButton({id: "independent", value: "^independent", group: "other", label: "Independent choice", lbl: "Another group", disabled: "^locked"});
        const facts = root.formlet({columns: 2, col_min_width: '12rem'});
        for (const code of ["standard", "express", "pickup", "independent"]) {
            facts.div(`^${code}`, {lbl: code, id: `${code}-value`});
        }
    }
}
