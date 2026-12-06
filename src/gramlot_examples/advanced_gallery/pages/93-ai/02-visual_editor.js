import {readFileSync} from 'node:fs';
import {createHash, randomUUID} from 'node:crypto';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Bag, ChatPane, ChatPageStore, SourceImport, VisualEditor, IndexPage} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {loadModels, unavailable, unavailableNotice, SessionUsage, message, completedText} from '../../providers.js';

const assistant = new URL('../../../trials/visual_editor_chat/',import.meta.url);
const tools = JSON.parse(readFileSync(new URL('assistant.tools.json',assistant)));
const manifest = JSON.parse(readFileSync(new URL('documentation.json',assistant)));
const config = process.env.GRAMLOT_DOCS_ROOT ? await loadModels() : {error:unavailable};

function sections(content) {
    const items = [];
    let fence = '', anchors = [];
    for (const line of content.match(/[^\n]*\n|[^\n]+$/g) || []) {
        const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
        if (!fence) {
            const anchor = line.match(/^\s*<a id="([^"]+)"><\/a>\s*$/);
            if (anchor) { anchors.push(anchor[1]); continue; }
            const heading = line.match(/^(#{1,6}) (.+?)\s*$/);
            if (heading) {
                items.push({section:heading[2],level:heading[1].length,anchors,text:line});
                anchors = [];
                continue;
            }
            if (marker) fence = marker[1];
        } else if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = '';
        if (items.length) items.at(-1).text += line;
        if (line.trim()) anchors = [];
    }
    if (!items.length || new Set(items.map(s => s.section)).size !== items.length) throw new Error('Manual requires distinct section headings.');
    return items;
}

function manual() {
    const roots = {gramlot:process.env.GRAMLOT_DOCS_ROOT,'gramlot-examples':fileURLToPath(new URL('../../../',import.meta.url))};
    const index = manifest.documents.map(entry => {
        const content = readFileSync(join(roots[entry.repository],entry.path),'utf8');
        return {...entry,digest:createHash('sha256').update(content).digest('hex'),sections:sections(content)};
    });
    return {
        index:{topics:manifest.topics,documents:index.map(({sections,...entry}) => entry)},
        read(document, section) {
            const doc = index.find(d => d.id === document);
            if (!doc) throw new Error('Choose a document ID from the topic index.');
            const {sections,...metadata} = doc;
            if (section === undefined) return {...metadata,sections:sections.map(({text,...entry}) => entry)};
            const entry = sections.find(s => s.section === section);
            if (!entry) throw new Error('Choose an exact section heading.');
            return {...metadata,...entry};
        }
    };
}

export class Page extends GalleryPage {
    static devices = ['desktop','tablet'];
    main(root) {
        if (config.error) return unavailableNotice(root,config.error);
        const editor = new VisualEditor(root,{datapath:'__editor',dataRoot:'',height:'100dvh'});
        const pane = editor.pane;
        pane.dataSetter({destination_path:'.chatOpen',value:true});
        editor.toolButton(editor.rail.menuline({group:true}),'Chat',"this.SET('.chatOpen', !this.GET('.chatOpen'))",'chat',{title:"^.chatOpen:={} ? 'Hide chat' : 'Show chat'"});
        pane.dataBinder({destination_path:'.assistant',server_path:'editing'});
        pane.dataController({func:'assistantApply',operations:'^.assistant.operations'});
        pane.dataController({func:'assistantState',active:'^.assistant.active'});
        const right = editor.frame.right;
        right.setAttr({width:'min(340px, 35vw)',hidden:'^.chatOpen:=!{}',splitter:true,minSize:320,title:'Chat',detachable:true,class:'visual-editor-chat'});
        const ui = new ChatPane(right,{datapath:'.chat',height:'100%',width:'100%',min_width:0,flex:1,design:'sidebar',id:'visual-editor-chat'});
        const anchor = '^#' + pane.getAttr('visualEditorId') + 'Editor';
        ui.composer.top.setAttr({height:'22px'});
        ui.composer.top.div(anchor + '.assistantStatus',{role:'status',font_size:'11px',padding:'2px 12px'});
        ui.toolbar.select({value:anchor + '.editingMode',aria_label:'Editing target',width:'76px'}).option('Source',{value:'source'});
        const models = ui.toolbar.select({value:anchor + '.assistant.model',aria_label:'Editing model',width:'100px'});
        for (const [value,info] of Object.entries(config.models)) models.option(info.name.replace(/^Claude /,''),{value,title:info.name});
    }
    import_source(metadata) {
        if (!metadata.name.toLowerCase().endsWith('.grmlt')) throw new Error('Expected a .grmlt file');
        return new SourceImport();
    }
}
Page.registerUpload('import_source');

function outline(wire) {
    function visit(bag) {
        return [...bag].map(node => {
            const {_meta,...attributes} = node.attr;
            return {label:node.label,tag:node.nodeTag,attributes,content:node.value instanceof Bag ? visit(node.value) : node.value};
        });
    }
    return visit(Bag.fromTytx(wire));
}

function operation(input) {
    const fields = ['operation','path','parent','tag','label','attributes','text'];
    if (!input || !['insert','update','remove','move'].includes(input.operation) || typeof input.path !== 'string' ||
        Object.keys(input).some(k => !fields.includes(k))) throw new Error('Invalid Source operation.');
    const attrs = input.attributes === undefined ? {} : input.attributes;
    if (!attrs || typeof attrs !== 'object' || Array.isArray(attrs) || Object.values(attrs).some(v => v !== null && typeof v === 'object')) throw new Error('Attributes must be scalar values.');
    return input;
}

export class PageStore extends ChatPageStore {
    main(root) {
        super.main(root);
        if (config.error) return;
        this.usage = new SessionUsage();
        this.pending = [];
        this.data.setItem('editing',new Bag({context:new Bag(),operations:new Bag(),ack:null,active:false,model:Object.keys(config.models)[0]}));
        root.dataController({func:'assistantAck',ack:'^editing.ack'});
    }

    async processMessage(text,{attachments}) {
        if (config.error) throw new Error(config.error);
        if (this.run) throw new Error('An edit is already running.');
        if (attachments.length) throw new Error('Use text instructions for this Source editing trial.');
        const model = this.data.getItem('editing.model');
        if (!Object.hasOwn(config.models,model)) throw new Error('Choose an available model.');
        const ctx = this.data.getItem('editing.context');
        if (!ctx?.getItem('source')) throw new Error('The current Source is missing.');
        this.usage.count('messages');
        this.docs ??= manual();
        if (!this.data.getItem('chats.main.messages').length) this.pending = [];
        const context = {instruction:text,mode:'source',codeWritable:false,selected:ctx.getItem('selected'),source:outline(ctx.getItem('source')),
            metadata:JSON.parse(ctx.getItem('schema')),documentationIndex:this.docs.index,pendingRequest:this.pending};
        this.run = {id:ctx.getItem('run'),index:0,reads:0,model,text,assessed:false,messages:[{role:'user',content:JSON.stringify(context)}]};
        this.data.setItem('editing.operations',new Bag());
        this.data.setItem('editing.active',true);
        try { return (await this.nextEdit()) ?? 'Editing started. Each change is validated in the editor before I continue.'; }
        catch (error) { this.finish(); throw error; }
    }

    finish() {
        this.run = null;
        this.data.setItem('editing.active',false);
        this.data.setItem('chats.main.feedback','');
    }
    async nextEdit() {
        const run = this.run;
        while (true) {
            this.data.setItem('chats.main.feedback',run.assessed ? 'Preparing change ' + (run.index + 1) + '…' : 'Assessing request…');
            const available = [];
            if (!run.assessed) available.push(tools.ASSESS_TOOL);
            else if (run.index < 12) available.push(tools.EDIT_TOOL);
            if (run.reads < 8) available.push(tools.READ_TOOL);
            const result = await message({model:run.model,max_tokens:8192,system:tools.PREFLIGHT_SYSTEM + tools.SYSTEM,messages:run.messages,
                tools:available.length ? available : [tools.EDIT_TOOL],tool_choice:available.length ? {type:'auto',disable_parallel_tool_use:true} : {type:'none'}});
            if (result.stop_reason === 'end_turn') {
                const text = completedText(result);
                this.keepReply(text,!run.assessed);
                return text;
            }
            const calls = result.content.filter(b => b.type === 'tool_use');
            if (result.stop_reason !== 'tool_use' || calls.length !== 1 || !available.some(t => t.name === calls[0].name)) throw new Error('Expected one available tool operation.');
            const {name,id,input} = calls[0];
            run.messages.push({role:'assistant',content:result.content});
            const reply = {type:'tool_result',tool_use_id:id};
            if (name === 'assess_request') {
                if (Object.keys(input).length !== 2 || !['edit','clarify'].includes(input.decision) || typeof input.message !== 'string' || !input.message.trim()) throw new Error('Invalid assessment.');
                if (input.decision !== 'edit') {
                    this.keepReply(input.message,input.decision === 'clarify');
                    return input.message;
                }
                run.assessed = true;
                reply.content = JSON.stringify({mode:'source',editingAllowed:true});
            } else if (name === 'read_gramlot_doc') {
                run.reads++;
                try {
                    const doc = this.docs.read(input.document,input.section);
                    this.data.setItem('chats.main.feedback','Reading ' + doc.title);
                    reply.content = JSON.stringify(doc);
                } catch (error) { reply.is_error = true; reply.content = JSON.stringify({error:error.message}); }
            } else {
                this.pending = [];
                run.callId = id;
                this.data.getItem('editing.operations').setItem('op_' + run.index,JSON.stringify(operation(input)),{run:run.id,index:run.index});
                return;
            }
            run.messages.push({role:'user',content:[reply]});
        }
    }
    keepReply(text, keep) {
        this.pending = keep ? [...this.pending,{role:'user',content:this.run.text},{role:'assistant',content:text}] : [];
        this.finish();
    }
    assistantAck(node,{ack}) {
        const run = this.run;
        if (!(ack instanceof Bag) || !run?.callId || ack.getItem('run') !== run.id || ack.getItem('index') !== run.index) return;
        const id = run.callId;
        run.callId = null;
        const append = text => this.data.getItem('chats.main.messages').setItem('m_' + randomUUID().replaceAll('-',''),text,{role:'assistant',author:'Assistant'});
        if (ack.getItem('stop')) { this.finish(); append('Editing stopped: ' + ack.getItem('error')); return; }
        try {
            const payload = {applied:ack.getItem('applied'),error:ack.getItem('error'),mode:'source',selected:ack.getItem('selected'),source:outline(ack.getItem('source'))};
            run.messages.push({role:'user',content:[{type:'tool_result',tool_use_id:id,is_error:!payload.applied,content:JSON.stringify(payload)}]});
            run.index++;
            void this.nextEdit().then(text => { if (text !== undefined) append(text); }).catch(error => { this.finish(); append('Editing stopped: ' + error.message); });
        } catch (error) { this.finish(); append('Editing stopped: ' + error.message); }
    }
}
