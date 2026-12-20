// Capture the source revision at build time. Packaged apps must not inspect the host's Git checkout.
import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
function git(...args) {
    return execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
}
let branch,revision,dirty;
try {
    if (git('rev-parse','--show-toplevel') !== root.slice(0,-1)) throw Error('Not the Examples checkout');
    branch = git('branch','--show-current') || process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || 'detached';
    revision = git('rev-parse','HEAD');
    dirty = Boolean(git('status','--porcelain','--untracked-files=normal'));
} catch {
    branch = process.env.GALLERY_BRANCH || 'unversioned';
    revision = process.env.GALLERY_REVISION || '';
    dirty = false;
}
const label = [branch,revision.slice(0,8),dirty ? 'local changes' : ''].filter(Boolean).join(' · ');
const folder = new URL('../src/gramlot_examples/gallery/dist/',import.meta.url);
mkdirSync(folder,{recursive:true});
writeFileSync(new URL('revision.json',folder),JSON.stringify({branch,revision,dirty,label})+'\n');
console.log(label);
