import {nativeApplication} from './gallery-modules.js';
import {APPEARANCES} from '@gramlot/gramlot/index-page-runtime';

// The palettes of the core 0.6.0 (`paletteStyles` of index-page-styles.js).
const PALETTES = ['default','indigo','purple','green','teal','orange','red','neutral'];

/** Gallery preferences; shared layout components own drawers and splitters. */
export function mountGalleryPresentation(renderer, root, state) {
    const document = renderer.destination.ownerDocument, window = document.defaultView;
    const byId = id => document.getElementById(id);
    const narrow = () => window.getComputedStyle(renderer.records.get(root).element).getPropertyValue('--gallery-narrow').trim() === '1';
    const set = (element, attrs) => renderer.elements.get(element).node.setAttr(attrs);
    const key = `gramlot.gallery.preferences:${window.location.pathname}`;
    let saved = {}, disposed = false;
    try { saved = JSON.parse(window.localStorage.getItem(key) || '{}'); }
    catch (error) { if (!['SecurityError','SyntaxError'].includes(error.name)) throw error; }
    if (saved === null || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
    state.setItem('theme', ['light','dark'].includes(saved.theme) ? saved.theme : 'light');
    // A native application starts with the Tonal appearance, as a phone screen does in the core.
    state.setItem('appearance', APPEARANCES.has(saved.appearance) ? saved.appearance : nativeApplication(window) ? 'tonal' : 'base');
    state.setItem('palette', PALETTES.includes(saved.palette) ? saved.palette : 'default');
    state.setItem('keyboard', false);
    state.setItem('navigationVisible', saved.navigationVisible !== false);
    state.setItem('navigationOpen', state.getItem('navigationVisible'));
    const releases = [];
    const listen = (element, type, fn) => { element.addEventListener(type, fn); releases.push(() => element.removeEventListener(type, fn)); };
    const save = () => {
        try { window.localStorage.setItem(key, JSON.stringify({navigationVisible:state.getItem('navigationVisible')})); }
        catch (error) { if (!['SecurityError','QuotaExceededError'].includes(error.name)) throw error; }
    };
    const nav = state.watch('navigationOpen', () => {
        if (narrow()) return;
        state.setItem('navigationVisible', state.getItem('navigationOpen'));
        save();
    });
    releases.push(() => nav.close());
    let installPrompt = null;
    const install = byId('index-install-button'), status = byId('index-install-status');
    listen(window,'beforeinstallprompt', event => {event.preventDefault(); installPrompt=event; set(install,{hidden:false});});
    listen(install,'click',async () => {
        if (!installPrompt) return;
        const prompt=installPrompt; installPrompt=null; set(install,{disabled:true});
        try {await prompt.prompt(); const {outcome}=await prompt.userChoice;
            if (!disposed) renderer.elements.get(status).node.setValue(outcome === 'accepted' ? 'App installed.' : 'Installation cancelled.');
        } finally {if (!disposed) set(install,{hidden:true});}
    });
    const dispose = () => {if(disposed)return;disposed=true;for(const release of releases)release();};
    renderer.onDispose(root,dispose);
    return {dispose};
}
