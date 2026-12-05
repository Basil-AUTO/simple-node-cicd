const test = require('node:test');
const assert = require('node:assert');
const server = require('./index');

test('GET / returns 200 and expected JSON', async () => {
    await new Promise((resolve) => server.listen(0, resolve));
    const { port } = server.address();

    try {
        const res = await fetch(`http://localhost:${port}`);
        const data = await res.json();

        assert.strictEqual(res.status, 200);
        assert.strictEqual(data.status, 'ok');
    } finally {
        server.close();
    }
});
