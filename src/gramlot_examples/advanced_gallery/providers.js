import {readFileSync} from 'node:fs';

export const unavailable = 'AI examples are not configured on this server.';
export const efforts = ['low', 'medium', 'high', 'xhigh', 'max'];
export const basePrompt = readFileSync(new URL('../trials/chat/base_prompt.txt', import.meta.url), 'utf8');
const imageNames = {'gpt-image-2.5-sunburst': 'Sunburst 2.5', 'gpt-image-2.5-flare': 'Flare 2.5'};
const imageTool = JSON.parse(readFileSync(new URL('../trials/chat/anthropic_chat.tools.json', import.meta.url))).IMAGE_TOOL;

async function request(provider, path, body, query) {
    const anthropic = provider === 'Anthropic';
    const base = anthropic ? (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com') : (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1');
    const url = new URL(base.replace(/\/$/, '') + path);
    if (query) url.search = new URLSearchParams(query);
    const headers = anthropic ? {'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'} : {Authorization: 'Bearer ' + process.env.OPENAI_API_KEY};
    let response;
    try {
        response = await fetch(url, {method: body ? 'POST' : 'GET', headers: {...headers, 'Content-Type':'application/json'},
            body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(anthropic ? 60000 : 120000), redirect:'error'});
    } catch {
        throw new Error(provider + ' could not be reached.');
    }
    if (!response.ok) throw new Error(provider + ' could not complete this request (HTTP ' + response.status + ').');
    return response.json();
}

export const message = body => request('Anthropic', '/v1/messages', body);

export async function loadModels(images = false) {
    if (!process.env.ANTHROPIC_API_KEY || (images && !process.env.OPENAI_API_KEY)) return {error:unavailable};
    try {
        const allowed = process.env.GRAMLOT_AI_MODELS?.split(',').map(s => s.trim());
        const models = {};
        let after;
        do {
            const page = await request('Anthropic', '/v1/models', null, {limit:100, ...(after ? {after_id:after} : {})});
            for (const item of page.data) {
                if (item.lifecycle !== 'active' || (allowed && !allowed.includes(item.id))) continue;
                const effort = item.capabilities?.effort;
                models[item.id] = {name:item.display_name, efforts:efforts.filter(v => effort?.supported && effort[v]?.supported)};
            }
            after = page.has_more && page.last_id;
        } while (after);
        if (!Object.keys(models).length) throw new Error('No active Anthropic model is available for this configuration.');
        const imageModels = {};
        if (images) {
            const listed = await request('OpenAI', '/models');
            for (const {id} of listed.data) if (Object.hasOwn(imageNames,id)) imageModels[id] = imageNames[id];
            if (!Object.keys(imageModels).length) throw new Error('No supported image model is available.');
        }
        return {models, imageModels};
    } catch (error) { return {error:error.message}; }
}

export function unavailableNotice(root, error) {
    const pane = root.main({class:'ai-unavailable', padding:'32px', role:'status'});
    pane.h2('AI lesson unavailable');
    pane.p(error);
    pane.p('The server administrator provides the API keys in the server environment. The other lessons of the gallery are not affected.');
}

export class SessionUsage {
    counts = {messages:0, images:0};
    count(kind) {
        const raw = process.env['GRAMLOT_AI_MAX_' + kind.toUpperCase()];
        if (raw !== undefined && !/^\d+$/.test(raw.trim())) throw new Error('Invalid session limit.');
        const hosted = kind === 'images' ? 5 : 20;
        const limit = raw === undefined ? (process.env.GRAMLOT_AI_MODELS === undefined ? Infinity : hosted) : Number(raw);
        if (this.counts[kind] >= limit) throw new Error('This page session has reached its limit of ' + limit + ' AI ' + kind + '.');
        this.counts[kind]++;
    }
}

export async function generateImage(prompt, model, available) {
    if (!Object.hasOwn(available, model)) throw new Error('Select an available image model.');
    if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 8000) throw new Error('Enter an image description between 1 and 8000 characters.');
    const result = await request('OpenAI', '/images/generations', {model,prompt,n:1,size:'1024x1024',quality:'low',output_format:'png'});
    const data = result.data?.[0]?.b64_json;
    if (!data || !Buffer.from(data,'base64').subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) throw new Error('OpenAI returned an unexpected image format.');
    return data;
}

export function completedText(result) {
    if (result.stop_reason !== 'end_turn') throw new Error('The model did not finish its answer. Try a shorter request.');
    const text = result.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
    if (!text.trim()) throw new Error('The model returned no text.');
    return text;
}

export async function chatAnswer(messages, model, effort, available, system, generate) {
    if (!Object.hasOwn(available,model)) throw new Error('Select an available model.');
    if (effort !== 'default' && !available[model].efforts.includes(effort)) throw new Error('The selected model does not support this effort level.');
    if (Buffer.byteLength(JSON.stringify(messages)) > 24*1024*1024) throw new Error('This conversation exceeds the attachment context limit. Start a new conversation.');
    const params = {model, system, max_tokens:4096,messages,tools:[imageTool],tool_choice:{type:'auto',disable_parallel_tool_use:true}};
    if (effort !== 'default') params.output_config = {effort};
    const result = await message(params);
    if (result.stop_reason !== 'tool_use') return {text:completedText(result)};
    const calls = result.content.filter(b => b.type === 'tool_use');
    if (calls.length !== 1 || calls[0].name !== 'generate_image' || Object.keys(calls[0].input).join() !== 'prompt') throw new Error('The model requested an unsupported image operation.');
    const {id, input:{prompt}} = calls[0];
    const image = await generate(prompt);
    const followup = [...messages, {role:'assistant',content:result.content},{role:'user',content:[{type:'tool_result',tool_use_id:id,content:'The image was generated and embedded in the chat. Description: ' + prompt}]}];
    try { return {image,text:completedText(await message({...params,messages:followup,tool_choice:{type:'none'}})) + '\n\nImage: ' + prompt}; }
    catch { return {image,text:'Generated image: ' + prompt,warning:'Image created. The assistant could not complete its text follow-up.'}; }
}
