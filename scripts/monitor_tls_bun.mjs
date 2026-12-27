// Test fixture only. Supply TLS on the loopback listener without changing the
// adapter's fetch, WebSocket upgrade, origin or page ownership checks.
import assert from 'node:assert/strict';
const serve = Bun.serve;
Bun.serve = options => {
    Bun.serve = serve;
    assert.equal(options.hostname, '127.0.0.1');
    const dir = process.env.MONITOR_TLS;
    return serve({...options, tls: {cert: Bun.file(dir + '/leaf.pem'), key: Bun.file(dir + '/leaf.key')}});
};
