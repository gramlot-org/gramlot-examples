import {resolve,sep} from 'node:path';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export const directory = resolve(process.env.GALLERY_SERVERLESS_DIR || fileURLToPath(new URL('../../../build/serverless/', import.meta.url))) + sep;
export const reviewed = JSON.parse(readFileSync(new URL('./serverless.json', import.meta.url)));
export const dependencies = JSON.parse(readFileSync(new URL('./serverless-dependencies.json', import.meta.url)));
export function baseOf(path) {
    const [mount,...local] = path.split('/');
    return fileURLToPath(new URL('../'+(mount==='gallery'?'':mount+'/')+'pages/'+local.join('/'),import.meta.url));
}
export function fingerprint(path) {
    const hash = createHash('sha256');
    const base = baseOf(path);
    for (const ext of ['.js','.py','.rs','.json','_data.tytx','_aux.js','.css']) {
        if (existsSync(base+ext)) hash.update(readFileSync(base+ext));
    }
    const {key} = JSON.parse(readFileSync(base+'.json'));
    for (const file of dependencies[key] || []) hash.update(readFileSync(new URL('../'+file,import.meta.url)));
    return hash.digest('hex');
}
export function offlineLesson(path) {
    if (!Object.hasOwn(reviewed,path) || fingerprint(path) !== reviewed[path]) return null;
    const {key} = JSON.parse(readFileSync(baseOf(path)+'.json'));
    const stem = key + '-' + reviewed[path].slice(0,12);
    if (!['.html','.grmlt'].every(ext => existsSync(directory+stem+ext))) return null;
    return {stem,text:readFileSync(directory+stem+'.grmlt','utf8')};
}
export function downloads() {
    const assets = {};
    if (!existsSync(directory)) return assets;
    for (const path of Object.keys(reviewed)) {
        const lesson = offlineLesson(path);
        if (!lesson) continue;
        for (const ext of ['.html','.grmlt']) {
            const file = lesson.stem + ext;
            assets['/serverless/' + file] = {file:directory + file, type:'application/octet-stream'};
        }
    }
    return assets;
}
