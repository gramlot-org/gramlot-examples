import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {request} from 'node:https';
import {chromium} from 'playwright';

const mode = process.argv[2];
assert.ok(['absent', 'installed'].includes(mode));
const dir = process.env.MONITOR_TLS;
const home = dir + '/home';
const base = 'https://127.0.0.1:18443';
const browser = await chromium.launch({env: {...process.env, HOME: home,
    XDG_CONFIG_HOME: home + '/.config', XDG_DATA_HOME: home + '/.local/share'}});
try {
    const page = await browser.newPage();
    const connected = page.waitForEvent('websocket', ws => new URL(ws.url()).pathname === '/gramlot/store');
    const [ws] = await Promise.all([connected, page.goto(base +
        '/advanced_gallery/10-realtime/system_analysis?wrapper=data,gallery')]);
    const endpoint = new URL(ws.url());
    assert.equal(endpoint.origin, 'wss://127.0.0.1:18443');
    if (mode === 'absent') {
        await page.getByRole('alert').filter({hasText:'npm install systeminformation@latest'}).first().waitFor();
    } else {
        await page.waitForFunction(() => Number(document.querySelector('#monitor-samples')
            ?.textContent.match(/\d+/)?.[0]) >= 2);
    }
    assert.ok(!ws.isClosed());
    const cookies = await page.context().cookies(base + endpoint.pathname);
    endpoint.protocol = 'https:';
    const status = await new Promise((resolve, reject) => {
        const req = request(endpoint, {ca:readFileSync(dir + '/ca.pem'), headers: {
            Cookie:cookies.map(c => c.name + '=' + c.value).join('; '),
            Upgrade:'websocket', Connection:'Upgrade', Origin:'https://localhost:18443',
            'Sec-WebSocket-Version':'13', 'Sec-WebSocket-Key':randomBytes(16).toString('base64')
        }}, res => { res.resume(); resolve(res.statusCode); });
        req.on('upgrade', (_, socket) => { socket.destroy(); resolve(101); });
        req.on('error', reject);
        req.setTimeout(5000, () => req.destroy(new Error('Upgrade timeout')));
        req.end();
    });
    assert.equal(status, 403);
    await page.goto(base + '/gallery/00-html_svg/01-html_basics/01-hello_world?wrapper=data,gallery');
    await page.getByText('Hello, Gramlot!', {exact:true}).first().waitFor();
    console.log('HTTPS/WSS', mode, 'passed monitor, cross-origin rejection and Hello World');
} finally {
    await browser.close();
}
