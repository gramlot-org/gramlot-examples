// The release gate is the reviewed, read-only origin. This check also rejects
// accidental preview files, mismatched keys and malformed localized fields.
const record = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const text = value => typeof value === 'string' && value.trim().length > 0;
const translations = value => record(value) && Object.entries(value).every(([language, label]) =>
        /^[a-z]{2,3}$/.test(language) && typeof label === 'string');
const words = list => Array.isArray(list) && list.every(text);

function approvedLesson(row, key) {
    if (!record(row) || row.schema !== 2 || row.status !== 'approved' || row.key !== key ||
        !Number.isSafeInteger(row.revision) || row.revision < 1 || 'code' in row ||
        !text(row.summary) || !translations(row.summaries) || !translations(row.texts) ||
        !text(row.texts.en) || !record(row.index)) return false;
    return approvedIndex(row.index, key);
}

function approvedIndex(entry,key) {
    if (!record(entry) || 'code' in entry) return false;
    const fields = ['title', 'heading', 'hint', 'group', 'intro', 'section', 'overview'];
    return record(entry.labels) && fields.every(name => translations(entry.labels[name]) &&
        (name === 'hint' ? typeof entry[name] === 'string' : text(entry[name]))) &&
        Object.keys(entry.labels).every(name => fields.includes(name)) &&
        words(entry.tags) && words(entry.variants) && entry.variants.includes(key) &&
        text(entry.path) && text(entry.mount) && /^[a-zA-Z0-9_-]+$/.test(entry.mount) &&
        entry.path.split('/').every(part => /^[a-zA-Z0-9_-]+$/.test(part)) &&
        /^[a-zA-Z0-9_-]+$/.test(entry.groupKey);
}

const editorialHash = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
async function editorialObject(owner,hash) {
    if (!editorialHash(hash)) throw Error('Invalid editorial digest');
    const response = await owner.fetch('/gallery-live/objects/' + hash + '.json', {
        signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) throw Error('Editorial object unavailable');
    const bytes = await response.arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    if (Array.from(digest, b=>b.toString(16).padStart(2,'0')).join('') !== hash)
        throw Error('Editorial object checksum mismatch');
    return JSON.parse(new TextDecoder().decode(bytes));
}

async function readEdition(owner) {
    const response = await owner.fetch('/gallery-live/manifest.json', {
        cache:'no-store', signal:AbortSignal.timeout(3000)
    });
    if (!response.ok) throw Error('Missing editorial manifest');
    const manifest = await response.json();
    const {schema, status, revision, source, index} = manifest;
    if (schema !== 3 || status !== 'approved' || 'code' in manifest ||
        !Number.isSafeInteger(revision) || revision < 1 || !/^[a-f0-9]{40}$/.test(source) ||
        !editorialHash(index)) throw Error('Invalid editorial manifest');

    const entries = await editorialObject(owner,index);
    if (!record(entries) || !Object.keys(entries).length) throw Error('Empty editorial index');
    for (const [key, entry] of Object.entries(entries)) {
        if (!/^[a-zA-Z0-9_-]+$/.test(key) || !record(entry) || !editorialHash(entry.body) ||
            Object.keys(entry).sort().join() !== 'body,index' || !approvedIndex(entry.index,key))
            throw Error('Invalid editorial entry ' + key);
    }
    return {revision,entries};
}

// Cache the promise (including failure) on the document, never in storage.
// Frames opened later use that same edition. A reload creates a new document.
function pinned(name, read) {
    let owner = window;
    try {
        while (owner !== owner.parent && owner.parent.location.origin === location.origin)
            owner = owner.parent;
    } catch { /* Stop at an external embedding page. */ }
    const cache = owner.document[Symbol.for('gramlot.gallery.editions')] ??= new Map();
    if (!cache.has(name)) cache.set(name,read(owner));
    return cache.get(name);
}

async function legacy(owner,key) {
    const response = await owner.fetch('/gallery-live/' + key + '.json', {
        cache:'no-store',signal:AbortSignal.timeout(3000)
    });
    if (!response.ok) throw Error('Missing editorial lesson');
    const row = await response.json();
    if (!approvedLesson(row,key)) throw Error('Invalid editorial lesson');
    return row;
}

async function load(keys, key, apply) {
    try {
        if (keys !== '*') {
            for (const id of new Set(keys.split(','))) {
                if (!/^[a-zA-Z0-9_-]+$/.test(id)) continue;
                const row = await pinned('legacy:'+id, owner=>legacy(owner,id));
                if (key) apply(row);
                else apply(id,row.index);
            }
            return;
        }
        const {revision,entries} = await pinned('manifest',readEdition);
        if (!key) {
            for (const [id,entry] of Object.entries(entries)) apply(id,entry.index);
            return;
        }
        if (!Object.hasOwn(entries,key)) return;
        const {index,body} = entries[key];
        const data = await pinned(body,owner=>editorialObject(owner,body));
        const row = {...data,schema:2,status:'approved',revision,index};
        if (Object.keys(data).sort().join() !== 'key,summaries,summary,texts' || !approvedLesson(row,key))
            throw Error('Invalid editorial lesson ' + key);
        apply(row);
    } catch (error) {
        console.warn('Gallery edition unavailable',error);
    }
}

gramlot.addProxy('galleryEditorial', {approvedLesson, load});
