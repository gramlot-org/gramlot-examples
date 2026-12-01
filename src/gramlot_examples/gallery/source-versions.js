// Read teaching sources only from the catalogue's lesson and its declared helpers.
import {existsSync, readFileSync} from 'node:fs';
import {basename, extname} from 'node:path';
import {sharedLogic} from './logic-source.js';

/** The page versions of the other languages, followed by the shared entries Logic and CSS (`shared: true`),
 * which every language uses. */
export function otherSourceVersions(base, running, helpers = []) {
    const versions = [];
    const companion = base + '_aux.js';
    const module = base + '.js';
    const js = existsSync(module) ? readFileSync(module, 'utf8') : '';
    for (const [language, suffix] of [['Python','.py'], ['JavaScript','.js'], ['Rust','.rs']]) {
        if (language === running || !existsSync(base + suffix)) continue;
        if (language === 'JavaScript' && !/^export\s+class\s+Page\b/m.test(js)) continue;
        const files = [{name:basename(base + suffix), content:suffix === '.js' ? js : readFileSync(base + suffix,'utf8'), language}];
        for (const path of helpers.filter(path => extname(path) === suffix)) {
            files.push({name:basename(path), content:readFileSync(path,'utf8'), language});
        }
        versions.push({language,files});
    }
    const logic = sharedLogic(js, existsSync(companion) ? readFileSync(companion,'utf8') : null);
    if (logic) versions.push({language:'Logic', shared:true,
        files:[{name:basename(existsSync(companion) ? companion : module), content:logic, language:'JavaScript'}]});
    const stylesheet = base + '.css';
    if (existsSync(stylesheet)) versions.push({language:'CSS', shared:true,
        files:[{name:basename(stylesheet), content:readFileSync(stylesheet,'utf8'), language:'CSS'}]});
    return versions;
}
