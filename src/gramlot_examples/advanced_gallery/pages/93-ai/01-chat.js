import {Bag, ChatPane, ChatPageStore, IndexPage} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {basePrompt, efforts, loadModels, unavailableNotice, SessionUsage, chatAnswer, generateImage} from '../../providers.js';

const config = await loadModels(true);
const emptySettings = () => new Bag({title:'', instructions:'', notes:''});

export class Page extends GalleryPage {
    main(root) {
        if (config.error) return unavailableNotice(root,config.error);
        const ui = new ChatPane(root, {datapath:'chat', height:'100dvh', id:'chat-frame'});
        const frame = ui.frame;
        for (const name of ['settings','configuration','notice','turns']) {
            frame.dataBinder({destination_path:'.' + name, server_path:name});
        }
        frame.dataController({func:'modelChanged', model:'^.settings.model'});
        frame.dataSetter({destination_path:'.basePrompt', value:basePrompt});
        frame.top.setAttr({height:'52px'});
        const bar = frame.top.menu({presentation:'bar', aria_label:'Conversation commands'});
        bar.menuline({group:true}).strong('Conversation lab');
        bar.spacer({flex:1});
        const commands = bar.menuline({group:true});
        commands.button('New conversation', {disabled:'^.pending'}).dataController({func:'chatReset'});
        commands.button({icon:'settings', aria_label:'Chat settings'}).dataController({func:'toggleContext'});
        frame.right.setAttr({width:'340px', drawer:"^.contextOpen:={} ? true : 'close'", drawer_label:'Settings',
            drawer_onclick:"this.SET('.contextOpen', show);"});
        const settings = frame.right.contentPane({padding:'22px',overflow:'auto'});
        settings.h3('Chat settings');
        settings.p('Changes apply to the next message. New conversation clears the history and settings.');
        const fields = settings.formlet({columns:1});
        fields.input({lbl:'Chat title',value:'^.configuration.title',id:'chat-title',aria_label:'Chat title',maxlength:160,disabled:'^.pending'});
        fields.textarea({lbl:'Instructions for this chat',value:'^.configuration.instructions',id:'chat-instructions',aria_label:'Instructions for this chat',maxlength:12000,disabled:'^.pending'});
        fields.textarea({lbl:'Background notes',value:'^.configuration.notes',id:'chat-notes',aria_label:'Background notes',maxlength:8000,disabled:'^.pending'});
        const common = settings.details();
        common.summary('Common application prompt · read only');
        common.textarea({value:'^.basePrompt',readonly:true,aria_label:'Common application prompt'});
        settings.div('^.turns', {lbl: 'Completed turns', id: 'turn-count'});
        settings.p('Attach images, PDFs or UTF-8 text with +. Ask for an image or use /image followed by a description.');
        settings.input({type:'number',id:'chat-temperature',lbl:'Temperature',disabled:true,placeholder:'Unavailable'});
        ui.composer.top.setAttr({height:'^.notice:={} ? "26px" : "2px"'});
        ui.composer.top.div('^.notice',{role:'status',hidden:'^.notice:=!{}'});
        ui.composer.bottom.setAttr({height:'44px'});
        const options = ui.toolbar.formlet({columns:3,lbl_position:'L',flex_shrink:0,datapath:'.settings'});
        const chat = options.select({lbl:'Chat',value:'^.model',id:'chat-model',aria_label:'Chat model'});
        for (const [value, info] of Object.entries(config.models)) chat.option(info.name,{value});
        const images = options.select({lbl:'Image',value:'^.imageModel',id:'image-model',aria_label:'Image model'});
        for (const [value,name] of Object.entries(config.imageModels)) images.option(name,{value});
        const effort = options.select({lbl:'Effort',value:'^.effort',id:'chat-effort',aria_label:'Effort'});
        effort.option('Auto',{value:'default'});
        for (const value of efforts) {
            const supported = Object.keys(config.models).filter(id => config.models[id].efforts.includes(value));
            effort.option(value,{value,disabled:'^.model:=!' + JSON.stringify(supported) + '.includes({})'});
        }
        ui.toolbar.button({icon:'cancel',title:'Clear draft',aria_label:'Clear draft',disabled:'^.pending'}).dataController({func:'clearDraft'});
    }
}

function systemPrompt(settings) {
    const values = [];
    for (const [key, limit] of [['title',160],['instructions',12000],['notes',8000]]) {
        const value = settings.getItem(key);
        if (typeof value !== 'string' || value.length > limit) throw new Error('Invalid chat ' + key + '.');
        values.push(value);
    }
    return basePrompt + '\nChat title:\n' + values[0] + '\nInstructions for this chat:\n' + values[1] + '\nBackground notes supplied by the user:\n' + values[2];
}

export class PageStore extends ChatPageStore {
    main(root) {
        super.main(root);
        this.usage = new SessionUsage();
        this.resetSettings();
        if (!config.error) this.data.setItem('settings',new Bag({model:Object.keys(config.models)[0],effort:'default',imageModel:Object.keys(config.imageModels)[0]}));
    }
    resetConversation(chatId) {
        super.resetConversation(chatId);
        this.resetSettings();
    }
    resetSettings() {
        this.history = [];
        this.data.setItem('configuration',emptySettings());
        this.data.setItem('turns',0);
        this.data.setItem('notice','');
    }
    async content(text, refs) {
        if (!refs.length) return text;
        const blocks = [];
        for (const {value} of await this.attachmentContents(refs)) {
            const name = value.getItem('name'), media = value.getItem('mediaType'), data = value.getItem('data');
            if (media === 'text/plain') {
                const decoded = new TextDecoder('utf-8',{fatal:true}).decode(Buffer.from(data,'base64'));
                blocks.push({type:'text',text:'Attached file: ' + name + '\n' + decoded});
            } else {
                const source = {type:'base64',media_type:media,data};
                blocks.push(media === 'application/pdf' ? {type:'document',title:name,source} : {type:'image',source});
            }
        }
        return [...blocks,{type:'text',text:text.trim() || 'Describe the attached files.'}];
    }
    async processMessage(text, {attachments,feedback}) {
        this.data.setItem('notice','');
        try {
            if (config.error) throw new Error(config.error);
            if (text.length > 8000) throw new Error('Enter a message between 1 and 8000 characters.');
            this.usage.count('messages');
            const settings = this.data.getItem('settings');
            const generate = async prompt => {
                this.usage.count('images');
                await feedback('Generating your image with OpenAI…');
                return generateImage(prompt,settings.getItem('imageModel'),config.imageModels);
            };
            let result;
            if (/^\/image(?:\s|$)/.test(text.trim())) {
                if (attachments.length) throw new Error('Use a chat message to read attachments.');
                const prompt = text.trim().slice(6).trim();
                result = {text:'Generated image: ' + prompt,image:await generate(prompt)};
            } else {
                await feedback('Thinking with Anthropic…');
                const turns = [...this.history, {attachments}];
                const bytes = turns.reduce((total,turn) => total + [...turn.attachments].reduce((size,ref) => size + ref.value.getItem('size'),0),0);
                if (bytes > 24 * 1024 * 1024) throw new Error('The attachments exceed the model context budget.');
                const messages = [];
                for (const turn of this.history) {
                    messages.push({role:'user',content:await this.content(turn.text,turn.attachments)}, {role:'assistant',content:turn.answer});
                }
                messages.push({role:'user',content:await this.content(text,attachments)});
                result = await chatAnswer(messages,settings.getItem('model'),settings.getItem('effort'),config.models,systemPrompt(this.data.getItem('configuration')),generate);
            }
            let answer = result.text;
            if (result.image) {
                const builder = this.sourceBuilder();
                builder.root.div('==' + JSON.stringify(result.text),{white_space:'pre-wrap'});
                builder.root.img({src:await this.imageUrl(result.image),alt:'Generated image',width:'100%',max_width:'640px',height:'auto'});
                answer = builder.source;
            }
            this.history.push({text,attachments,answer:result.text});
            this.data.setItem('turns',this.history.length);
            this.data.setItem('notice',result.warning || '');
            return answer;
        } catch (error) {
            this.data.setItem('notice',error.message);
            throw error;
        }
    }
}
