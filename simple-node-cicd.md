


https://share.google/aimode/3DCXKuE1gxawPrSBx

# Simple Node.js App for CI/CD Testing

A zero-dependency Node.js application using only built-in modules (`node:http`, `node:test`, and `node:assert`) to test CI/CD pipelines immediately without installing external packages.

## Project Structure

```text
simple-node-cicd/
├── .github/
│   └── workflows/
│       └── ci.yml
├── index.js
├── index.test.js
└── package.json
```

## 1. Application (`index.js`)

A minimal HTTP server that responds with a `200 OK` JSON status and exports the server so tests can start and stop it cleanly.

```javascript
const http = require('node:http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', message: 'Hello CI/CD' }));
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = server;
```

## 2. Automated Test (`index.test.js`)

Uses Node's native test runner to verify the server starts, returns HTTP `200`, and closes properly (preventing CI pipelines from hanging).

```javascript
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
```

## 3. Package Configuration (`package.json`)

Defines the standard `start` and `test` scripts that CI/CD runners execute by default.

```json
{
  "name": "simple-node-cicd",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js",
    "test": "node --test"
  }
}
```

## 4. Sample CI Pipeline (`.github/workflows/ci.yml`)

A GitHub Actions workflow that triggers on pushes and pull requests to `main` and runs `npm test`:

```yaml
name: Node.js CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm test
```

## Quick Local Verification

Run `npm test` in your terminal to confirm the test passes and exits with code `0` before pushing to your repository.
