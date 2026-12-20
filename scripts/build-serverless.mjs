// Run before preparing the hosted galleries. Optional output for the two-instance demo.
import {appendFile, readFile, copyFile, mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from '@gramlot/gramlot-serverless';
import {baseOf, directory, reviewed} from '../src/gramlot_examples/gallery/serverless.js';
import {prepareBlock} from '../src/gramlot_examples/gallery/prepare-block.js';

const loader = fileURLToPath(new URL('../src/gramlot_examples/gallery/mount-block.js', import.meta.url));
const temp = await mkdtemp(resolve('node_modules/.gallery-export-'));
async function packageHtml(block, path, names, output) {
    const stem = temp + '/' + block.key + '-' + names.length;
    const page = stem + '.mjs';
    const {collections,logic,styles} = block.dependencies;
    for (const suffix of [...logic,...styles]) await copyFile(baseOf(path)+suffix,stem+suffix);
    for (const file of block.dependencies.sharedStyles) {
        await appendFile(stem+'.css',await readFile(new URL('../src/gramlot_examples/'+file,import.meta.url)));
    }
    const imports = collections.map((name,i) => {
        if (!['typst','barcodes'].includes(name)) throw Error('Unsupported collection '+name);
        return 'import c'+i+' from "@gramlot/gramlot/collections/'+name+'";';
    });
    await writeFile(page, `import {Page as Base} from '@gramlot/gramlot/page';
import {mountBlock} from ${JSON.stringify(loader)};
${imports.join('\n')}
const block = ${JSON.stringify(block)};
export class Page extends Base {
    static gramlots = [${collections.map((_,i)=>'c'+i)}];
    static locale = block.locale;
    static timeZone = block.timeZone;
    main(root) {
        for (const name of ${JSON.stringify(names)}) mountBlock(root, block, name, true);
    }
}`);
    await build({page, output});
}

try {
    await mkdir(directory, {recursive:true});
    for (const path of Object.keys(reviewed)) {
        if (process.env.GALLERY_FILTER && !path.includes(process.env.GALLERY_FILTER)) continue;
        try {
            const block = await prepareBlock(path);
            const stem = block.key + '-' + block.revision.slice(0, 12);
            const instance = block.dependencies.data.scope === 'relative' ? 'example' : null;
            await packageHtml(block, path, [instance], directory + stem + '.html');
            await writeFile(directory + stem + '.grmlt', block.grmlt);
            await writeFile(directory + stem + '.block.json', JSON.stringify(block, null, 2));
            if (process.argv[2] && block.key === 'fundamentals-bindings') {
                await packageHtml(block, path, ['left','right'], resolve(process.argv[2]));
            }
            console.log('Built', stem);
        } catch (error) {
            console.error('Failed',path,error.message);
            process.exitCode = 1;
        }
    }
} finally {
    await rm(temp, {recursive:true, force:true});
}
