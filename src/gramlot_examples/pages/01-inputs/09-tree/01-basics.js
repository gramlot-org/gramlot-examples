import {Page as BasePage} from '@gramlot/gramlot/page';
import {Bag} from '@gramlot/gramlot';

export class Page extends BasePage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const tabs = root.tabContainer({height: "min(38rem, 70vh)", tabMode: "underline"});
        this.navigation(tabs.contentPane({title: "Navigation", pageName: "navigation", datapath: "treeDemo", padding: "12px", class: "example-page stack"}));
        this.styles(tabs.contentPane({title: "Row styles", pageName: "styles", datapath: "treeStyle", padding: "12px", class: "example-page stack"}));
        this.labels(tabs.contentPane({title: "Labels and icons", pageName: "labels", datapath: "treeLabels", padding: "12px", class: "example-page stack"}));
        this.drag(tabs.contentPane({title: "Drag and drop", pageName: "drag", datapath: "treeDrag", padding: "12px", class: "example-page stack"}));
        this.checks(tabs.contentPane({title: "Checkboxes", pageName: "checks", datapath: "checks", padding: "12px", class: "example-page stack"}));
        this.row_actions(tabs.contentPane({title: "Row actions", pageName: "row_actions", datapath: "rowActionsDemo", padding: "12px", class: "example-page stack"}));
    }

    navigation(main_content) {
        main_content.checkbox({default: false, value: '^.hideValues', lbl: 'Hide scalar values', id: 'tree-hide-values'});
        main_content.tree({storepath: '.nodes', hideValues: '^.hideValues', labelAttribute: 'caption', selectedPath: '^.selection', id: 'example-tree', class: 'example-bag-tree'});
        main_content.code('^.selection', {lbl: 'Selected path', id: 'tree-selected-path'});
        const actions = main_content.formlet({columns: 3, col_min_width: "8rem"});
        actions.button('Select notes', {id: 'tree-select-notes', action: "this.SET('.selection', 'documents.notes')"});
        actions.button('Add document', {id: 'tree-add', action: "this.SET('.nodes.documents.new_document', 'New text')"});
        actions.button('Rename notes', {id: 'tree-rename', action: "this.SET('.nodes.documents.notes?caption', 'Meeting notes')"});
    }

    styles(main_content) {
        main_content.tree({storepath: '.nodes', labelAttribute: 'caption', hideValues: true, selectedPath: '^.selection', selectedLabelClass: 'caption-selected', id: 'styled-tree', class: 'styled-tree'});
        main_content.code('^.selection', {lbl: 'Selected path', id: 'styled-selection'});
        main_content.button('Rename notes', {id: 'styled-rename', action: "this.SET('.nodes.documents.notes?caption', 'Updated notes')"});
    }

    labels(main_content) {
        main_content.h2('labelCb: computed text');
        main_content.tree({storepath: '.nodes', hideValues: true, labelCb: 'plainCaption', id: 'text-callback-tree', class: 'callback-tree'});
        main_content.h2('getLabel: explicit text or HTML');
        main_content.tree({storepath: '.nodes', hideValues: true, labelAttribute: 'caption', getLabel: 'richCaption', getIconClass: 'rowIcon', getLabelClass: 'rowClass', selectedLabelClass: 'selected-caption', selectedPath: '^.selection', id: 'rich-callback-tree', class: 'callback-tree'});
        main_content.button('Toggle rich Documents', {id: 'toggle-rich', action: "this.SET('.nodes.documents?rich', !this.GET('.nodes.documents?rich'))"});
        main_content.code('^.selection', {lbl: 'Selected path', id: 'callback-selection'});
    }

    drag(main_content) {
        const columns = main_content.formlet({columns: 2, col_min_width: "13rem"});
        const origin = columns.contentPane();
        origin.h2('Documents');
        origin.tree({storepath: '.documents', hideValues: true, labelAttribute: 'caption', draggable: true,
            dragTags: 'document', effectAllowed: 'copy', onDrag: 'prepareDocument', onDragEnd: 'dragFinished', id: 'drag-documents'});
        const target = columns.contentPane();
        target.h2('Folders');
        target.tree({storepath: '.folders', hideValues: true, labelAttribute: 'caption', dropTargetCb: 'acceptDocument',
            dropTypes: 'app/document', dropTags: 'document', dropEffect: 'copy', onDrop: 'copyDocument', id: 'drop-folders'});
        main_content.p('^.lastDrop', {id: 'last-drop'});
        main_content.p('^.lastEnd', {id: 'last-drag-end'});
    }

    checks(main_content) {
        main_content.tree({storepath: '.nodes', checkedPaths: '^.checked', checkChildren: true,
            labelAttribute: 'caption', hideValues: true, id: 'checkbox-tree'});
        main_content.button('Clear checks', {action: "this.SET('.checked', '')"});
        main_content.div('Checked paths', {class: 'muted'});
        main_content.code('^.checked', {id: 'checked-paths'});
    }

    row_actions(content) {
        content.h2('Act on a row without selecting it');
        const tree = content.tree({
            storepath: '.nodes',
            labelAttribute: 'caption',
            hideValues: true,
            selectedPath: '^.selected',
            id: 'row-actions-tree',
            class: 'row-actions-demo-tree'
        });
        const actions = tree.rowActions({position: 'end', actionState: 'presentRowAction'});
        actions.button({icon: 'info', rowAction: 'inspect', action: 'inspectRow', id: 'inspect-row'});
        const more = actions.dropDownButton('More', {action: 'inspectRow', id: 'row-more'});
        more.menu().menuline({caption: 'Record row path', code: 'record'}).dataController({func: 'recordRow'});

        const results = content.formlet({columns: 3, col_min_width: '10rem'});
        results.code('^.selected', {lbl: 'Selected path', id: 'selected-row-path'});
        results.code('^.acted', {lbl: 'Last acted-on path', id: 'acted-row-path'});
        results.div('^.message', {lbl: 'Last action', id: 'row-action-message'});
    }
}

export class Logic {
    plainCaption(source, {item}) { return {text: `${item.label} — ${item.staticValue instanceof Bag ? 'group' : 'entry'}`}; }
    richCaption(source, {item, opened}) {
        const caption = item.attr.caption ?? item.label;
        return item.attr.rich ? {html: `<strong>${caption}</strong> <em>(${opened ? 'open' : 'ready'})</em>`} : {text: caption};
    }
    rowIcon(source, {item, opened}) {
        if (item.label === 'starred') return 'favorite-icon';
        if (item.staticValue instanceof Bag) return opened ? 'opened-icon' : 'branch-icon';
        return 'leaf-icon';
    }
    rowClass(source, {opened}) { return opened ? 'expanded-caption' : 'regular-caption'; }

    prepareDocument(source, {dragValues, item}) {
        dragValues['app/document'] = {code: item.label, caption: item.attr.caption, content: item.staticValue};
    }
    acceptDocument(source, {item}) {
        return item.attr.accepts === true;
    }
    copyDocument(source, {dropValues, item}) {
        const document = dropValues['app/document'];
        item.staticValue.setItem(document.code, document.content, {caption: document.caption});
        source.SET('.lastDrop', `Copied ${document.caption} to ${item.attr.caption}`);
    }
    dragFinished(source, {dropEffect}) {
        source.SET('.lastEnd', `Browser gesture: ${dropEffect}`);
    }

    presentRowAction(source, {item, action}) {
        const mode = item.attr.actionMode;
        const checklist = action === 'inspect' && mode === 'checklist';
        return {
            hidden: action === 'inspect' && mode === 'menu',
            icon: checklist ? 'confirm' : 'info',
            title: checklist ? 'Inspect checklist' : 'Inspect row'
        };
    }

    inspectRow(source, {item, path}) {
        source.SET('.acted', path);
        source.SET('.message', `Inspected ${item.attr.caption}`);
    }

    recordRow(source, {path}) {
        source.SET('.acted', path);
        source.SET('.message', 'Recorded the row path');
    }
}
