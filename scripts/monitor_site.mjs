// Exercise two real lessons with the Gallery application and storage. The
// independent browser suite still starts the entire site and visits every page.
import {applications} from '../src/gramlot_examples/site.js';

const runtime = process.versions.bun ? 'bun' : 'node';
const {startSite} = await import(`@gramlot/gramlot-js-server/${runtime}`);
const [gallery] = await applications(runtime);
gallery.server.iterPageClasses = async function* () {
    yield await this.resolvePage('advanced_gallery/10-realtime/system_analysis');
    yield await this.resolvePage('gallery/00-html_svg/01-html_basics/01-hello_world');
};
const site = await startSite([gallery], {
    hostname:'127.0.0.1', port:runtime === 'bun' ? 18443 : 18382
});
process.once('SIGTERM', async () => {
    await site.close();
    process.exit(0);
});
