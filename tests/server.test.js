
const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../server');

test('Application should return a successful response', async () => {

    const server = createServer();

    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', resolve);
    });

    try {
        const port = server.address().port;

        const response = await fetch(`http://127.0.0.1:${port}`);

        assert.strictEqual(response.status, 200);

        const body = await response.text();

        assert.ok(body.includes('Hello from my DevOps CI/CD Project!'));

    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});

