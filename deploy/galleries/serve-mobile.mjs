/** Native Node pages over the shared device browser module. */
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {basename,join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {registeredModules} from '@gramlot/gramlot-examples/gallery/modules.js';
// The gallery image sets GRAMLOT_GALLERY_SHARED to /gallery-shared, where the deployment mounts the
// shared-files bundle. This folder holds the sources.
export const sharedRoot=process.env.GRAMLOT_GALLERY_SHARED ?? fileURLToPath(new URL('.', import.meta.url));
export const mobileRoot=join(sharedRoot,'public-module/mobile_application');
export const mobileMount='/gallery/mobile-application';
export const mobileRegistration={catalog:JSON.parse(await readFile(join(mobileRoot,'catalog.json'),'utf8')),mount:mobileMount,integration:mobileMount+'/device-provider.js',prerequisites:[]};
/** Write the pages of the mobile module into the folder pages; return its assets, with URLs below the
 * module. The Python counterpart is stage_module of gramlot_py_server.gallery.modules. The index page
 * is the folder page of pages: the host serves the module at mobileMount. */
export async function stageMobile(pages) {
    await mkdir(pages,{recursive:true});
    const assets={};
    const add=(url,file,type)=>assets[url]={file:join(mobileRoot,file),type};
    add('/index.css','pages/index.css','text/css');add('/index.js','pages/index.js','text/javascript');
    add('/device-provider.js','assets/device-provider.js','text/javascript');
    for(const name of ['barcode-test.png','barcode-test-code128.png'])add('/'+name,'assets/'+name,'image/png');
    const entries=registeredModules([mobileRegistration])[0].entries;
    for(const entry of entries){
        add('/'+entry.id+'.js','pages/'+entry.id+'.js','text/javascript');
        const source=pathToFileURL(join(mobileRoot,'native',entry.id+'.js')).href;
        await writeFile(join(pages,entry.id+'.js'),`import {Page as Example} from ${JSON.stringify(source)};\nexport class Page extends Example { main(root) {super.main(root);root.script({src:'/gallery/gallery/dist/frame.js',data_appearance:'tonal'});} }\n`);
        await writeFile(join(pages,entry.id+'_aux.js'),`export {Logic} from '${mobileMount}/${entry.id}.js';\n`);
    }
    await writeFile(join(pages,basename(pages)+'.js'),`import {Page as BasePage} from ${JSON.stringify(import.meta.resolve('@gramlot/gramlot/page'))};\nexport class Page extends BasePage {main(root) {root.h1('Mobile application');root.p('Native device features require the Capacitor application.');${entries.map(e=>`root.p().a(${JSON.stringify(e.title)},{href:${JSON.stringify(e.id)}});`).join('')}}}\n`);
    return assets;
}
