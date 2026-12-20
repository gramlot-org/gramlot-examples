// Only legacy lesson bookmarks need defaults. Gramlot reads the query at startup.
{
    const url = new URL(location.href);
    if (!url.searchParams.has('wrapper')) {
        url.searchParams.set('wrapper', 'data,gallery');
        history.replaceState(history.state, '', url);
    }
}
