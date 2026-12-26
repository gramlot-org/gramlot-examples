/** The same middleware builds a lesson on the host and in an exported Worker. */
import {Bag} from '@gramlot/gramlot/page';
import {INDEX, lessonUrl} from './lesson-url.js';

const INSPECT = "this.SET('.panel', 'example'); gramlot.dev.openInspector()";

export const galleryLesson = Base => class extends Base {
    // The files of the Code panel: the title of the tab, the suffix of the file and the language of the text.
    static codeFiles = [['Python', '.py', 'gramlot-py'], ['JavaScript', '.js', 'gramlot-js'], ['Rust', '.rs', 'gramlot-rs'],
        ['Logic', '_aux.js', 'javascript'], ['CSS', '.css', 'css'], ['Data', '_data.tytx', 'text']];

    wrapperData(root, next) {
        const text = this.lessonData(this.lessonPath());
        if (text !== null) {
            for (const node of Bag.fromTytx(text).getNodes()) {
                root.dataSetter({destination_path: node.label, value: node.getValue()});
            }
        }
        return next(root);
    }

    wrapperGallery(root, next) {
        const lesson = this.lessonPath();
        root.dataController({func: 'gramlot.gallery.setTouchMode', mode: '^_gramlot.settings.touchMode'});
        if (lesson === INDEX) root = this.introduction(root);
        else if (!lesson.endsWith('/' + INDEX)) root = this.examplePane(root, lesson);
        return next(root);
    }

    /** Keep Example at the original Data root. Only the surrounding controls have a gallery scope. */
    examplePane(root, lesson) {
        const card = this.lessonCard(lesson);
        const texts = this.lessonTexts(lesson, card);
        texts.setItem('panel', 'example');
        texts.setItem('sourceLanguage', 'javascript');
        const title = '# ' + card.title + '\n';
        let body = (texts.getItem('explanation') || '').trim();
        if (body.startsWith(title)) body = body.slice(title.length).trim();
        for (const prefix of ['**Try this:** ', '']) {
            const intro = prefix + card.description;
            if (body.startsWith(intro)) body = body.slice(intro.length).trim();
        }
        texts.setItem('explanation', body || 'Open Code to compare the source with the result in Example.');
        const direct = this.lessonGallery && lessonUrl('/' + this.lessonGallery.code + '/' + lesson);
        const lessonTitle = this.application?.galleryTitles?.get(direct);
        const live = texts.getItem('liveKey');
        if (live) {
            texts.setItem('heading', lessonTitle ?? card.title);
            texts.setItem('variantTitle', card.title);
        }
        root.dataSetter({destination_path: '_gramlot.gallery', value: texts});
        root.dataController({script:'gramlot.gallery_view?.mount()',
            _init:true});
        const frame = root.borderContainer({class: 'gramlot-gallery-frame', height: '100dvh'});
        const header = frame.contentPane({region:'top', datapath:'_gramlot.gallery'}).header({
            class:'gallery-lesson-header', border_bottom:'1px solid var(--gramlot-border)'});
        const bar = header.div({role:'toolbar', aria_label:'Lesson', display:'flex', align_items:'center',
            flex_wrap:'wrap', gap:'0.35rem 0.75rem', padding:'6px 0.75rem'});
        bar.h2(live ? '^.heading' : (lessonTitle ?? card.title) + '::[en]', {title:live ? '^.variantTitle' : card.title + '::[en]', margin:'0', font_size:'1.08rem', line_height:'1.3', overflow_wrap:'anywhere'});
        const actions = bar.div({class:'gallery-lesson-actions', display:'flex', align_items:'center',
            gap:'0.25rem', margin_left:'auto', style:'--gramlot-button-padding:4px'});
        header.p(texts.getItem('liveKey') ? '^.summary' : card.description + '::[en]', {margin:'0', padding:'0.5rem 0.75rem', line_height:'1.45',
            background:'var(--gramlot-surface-subtle)', border_top:'1px solid var(--gramlot-border)'});
        if (direct) {
            actions.a({id:'gallery-direct-link', href:direct, target:'_blank', rel:'noopener', hidden:true});
            actions.button({aria_label:'Direct link', icon:'link', title:'Open this variant in a new tab',
                action:"document.getElementById('gallery-direct-link').click()"});
        }
        actions.button({icon:'tree', aria_label:'Inspector', title:'Open Inspector', action:INSPECT});
        const tabs = frame.contentPane({region: 'center'}).tabContainer(
            {tabMode: 'underline', height: '100%', selectedPage: '^_gramlot.gallery.panel'});
        const example = tabs.contentPane({title: 'Example', pageName: 'example', height: '100%', overflow: 'auto',
            detachable: true});
        this.galleryExplanation(tabs.contentPane({title: 'Description', pageName: 'explanation', height: '100%',
                datapath: '_gramlot.gallery', overflow: 'auto', detachable: true}));
        const code = tabs.contentPane({title: 'Code', pageName: 'code', height: '100%', detachable: true,
            datapath: '_gramlot.gallery'});
        const files = code.tabContainer({id:'gallery-sources', tabMode: 'underline', height: '100%', selectedPage:'^.sourceLanguage'});
        const icons = this.constructor.sourceIcons ?? {};
        for (const [caption, , language] of this.constructor.codeFiles) {
            const name = caption.toLowerCase();
            if (texts.getNode(name) === null) continue;
            const file = files.contentPane({title: caption, pageName: name, icon:icons[name] ?? '', icon_size:16, height: '100%'});
            if (name === 'javascript' && this.remoteEdit) this.javascriptEditor(file, lesson, language);
            else file.codeMirror({value: `^.${name}`, language, readonly: true, height: '100%', box_height: '100%'});
        }
        const offline = (!live || texts.getItem('approvedOnly')) && this.offlineLesson?.(lesson);
        if (offline) {
            const pane = files.contentPane({title:'Serverless', pageName:'serverless', icon:icons.serverless ?? '', icon_size:16, overflow:'auto',
                padding:'12px', height:'100%'});
            const base = '/serverless/' + offline.stem;
            actions.a({id:'gallery-offline-file', href:base+'.html', download:card.key+'.html', hidden:true});
            const download = "document.getElementById('gallery-offline-file').click()";
            actions.button({aria_label:'Download HTML', icon:'download', action:download,
                title:'Download the serverless example for offline use'});
            pane.button('Download serverless example', {margin_right:'0.5rem', action:download});
            pane.a('Download .grmlt', {href:base+'.grmlt', download:card.key+'.grmlt'});
            pane.p('Open the HTML file offline. The .grmlt file contains editable Source for Gramlot.');
            pane.pre(offline.text, {white_space:'pre-wrap', overflow_wrap:'anywhere', user_select:'text'});
        }
        for (const {label, attr} of texts.getNodes()) {
            if (!label.startsWith('helper_')) continue;
            const file = files.contentPane({title: attr.title, pageName: label, height: '100%'});
            file.codeMirror({value: `^.${label}`, language: attr.language, readonly: true, height: '100%', box_height: '100%'});
        }
        return card.presentation === 'content' ? example.main({class: 'example-page stack'}) : example;
    }

    introduction(root) {
        const texts = this.overviews();
        if (!texts.length) return root;
        root.dataSetter({destination_path: '_gramlot.gallery.overviews', value: texts});
        const welcome = root.div({hidden: '^_gramlot.gallery.overview', height: '100%'});
        const pane = root.div({datapath: '_gramlot.gallery', hidden: '^.overview:=!{}', height: '100%', overflow: 'auto'});
        pane.dataController({func: 'gramlot.gallery.overview', texts: '=.overviews', _onStart: true});
        this.galleryExplanation(pane);
        return welcome;
    }

    galleryExplanation(pane) {
        const text = pane.div({class: 'example-page'});
        pane.dataController({func: 'gramlot.gallery.showExplanation', text: '^.explanation', lesson: this.lessonPath(),
            target: text, _onBuilt: true});
    }
};
