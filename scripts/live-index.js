// Installed in both generated label resources. The lesson URL remains the identity
// of each result, even if a translated title or the list of tags changes.
function watchIndex(keys, approved, apply) {
    function render(key, index) {
        const language = gramlot.data.getItem('_gramlot.language') || 'en';
        const entry = {...index, key};
        for (const [name, labels] of Object.entries(entry.labels)) {
            entry[name] = labels[language] ?? entry[name];
        }
        apply(entry);
    }
    if (approved) {
        gramlot.galleryEditorial.load(keys, null, render);
        return;
    }
    for (const key of new Set(keys.split(','))) {
        if (!/^[a-zA-Z0-9_-]+$/.test(key)) continue;
        let revision = 0, last, timer, stopped = false;
        async function read() {
            let delay = 250;
            try {
                if (document.hidden) return;
                const response = await fetch('/gallery-live/' + key + '.json', {
                    cache:'no-store', signal:AbortSignal.timeout(3000)
                });
                if (!response.ok) throw new Error('Missing live metadata for ' + key);
                const row = await response.json();
                if (stopped || row.schema !== 1 || row.key !== key || !row.index ||
                    !Number.isSafeInteger(row.revision) || row.revision <= revision) return;
                const signature = JSON.stringify(row.index);
                if (signature !== last) {
                    render(key, row.index);
                    last = signature;
                }
                revision = row.revision;
            } catch (error) {
                delay = 2000;
                if (!stopped) console.warn('Gallery index update failed', error);
            } finally {
                if (!stopped) timer = setTimeout(read, delay);
            }
        }
        window.addEventListener('pagehide', event => {
            if (event.persisted) return;
            stopped = true;
            clearTimeout(timer);
        });
        read();
    }
}
