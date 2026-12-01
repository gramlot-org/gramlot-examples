/** Trusted host registrations; catalogue entries cannot select an external origin. */
import {Bag} from '@gramlot/gramlot';
function localPath(value, absolute=false) {
    if (typeof value !== 'string'||!value||/[\\%?#:]/.test(value)) throw new Error('Module paths must be plain local paths');
    let parts=value.split('/');
    if(absolute){if(!value.startsWith('/')||value.startsWith('//'))throw new Error('A module mount must be root-relative');parts=parts.slice(1);}
    if(parts.some(p=>! /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/.test(p)||['.','..'].includes(p)))throw new Error('Module paths cannot escape their mount');
    return value;
}
export function registeredModules(registrations) {
    const seen=new Set();
    return registrations.map(registration=>{
        const catalog=registration.catalog,id=localPath(catalog.id);
        if(id.includes('/')||seen.has(id))throw new Error('Module catalogue IDs must be unique');seen.add(id);
        if(catalog.visibility!=='native')throw new Error('Only native module visibility is supported');
        const mount=localPath(registration.mount,true),integration=localPath(registration.integration,true);
        const prerequisites=new Set(registration.prerequisites??[]),ids=new Set(),entries=[];
        for(const entry of catalog.entries){
            const key=localPath(entry.id),path=localPath(entry.path);
            if(key.includes('/')||ids.has(key))throw new Error('Module entry IDs must be unique');ids.add(key);
            if(!entry.requires.every(r=>prerequisites.has(r)))continue;
            entries.push({id:key,title:entry.title,url:mount+'/'+path,capabilities:entry.capabilities});
        }
        return {id,title:catalog.title,visibility:'native',integration,entries};
    });
}
export function moduleBag(registrations) {
    const result=new Bag();
    for(const item of registeredModules(registrations)){
        const children=new Bag();
        for(const entry of item.entries)children.setItem(entry.id,null,{title:entry.title,url:entry.url,module:item.id,moduleEntry:entry.id});
        result.setItem(item.id,children,{title:item.title,integration:item.integration});
    }
    return result;
}
