// The release gate is the reviewed, read-only origin. This check also rejects
// accidental preview files, mismatched keys and malformed localized fields.
function approvedLesson(row, key) {
    const record = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
    const text = value => typeof value === 'string' && value.trim().length > 0;
    const translations = value => record(value) && Object.entries(value).every(([language, label]) =>
        /^[a-z]{2,3}$/.test(language) && typeof label === 'string');
    const words = list => Array.isArray(list) && list.every(text);
    if (!record(row) || row.schema !== 2 || row.status !== 'approved' || row.key !== key ||
        !Number.isSafeInteger(row.revision) || row.revision < 1 || 'code' in row ||
        !text(row.summary) || !translations(row.summaries) || !translations(row.texts) ||
        !text(row.texts.en) || !record(row.index)) return false;
    const entry = row.index;
    const fields = ['title', 'heading', 'hint', 'group', 'intro', 'section', 'overview'];
    return record(entry.labels) && fields.every(name => translations(entry.labels[name]) &&
        (name === 'hint' ? typeof entry[name] === 'string' : text(entry[name]))) &&
        Object.keys(entry.labels).every(name => fields.includes(name)) &&
        words(entry.tags) && words(entry.variants) && entry.variants.includes(key) &&
        text(entry.path) && text(entry.mount) && entry.path.startsWith(entry.mount + '/') &&
        /^[a-zA-Z0-9_-]+$/.test(entry.groupKey);
}

gramlot.addProxy('galleryEditorial', {approvedLesson});
