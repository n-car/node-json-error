'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

test('package entrypoint supports CommonJS and ESM named imports', async () => {
  const JsonError = require('node-json-error');
  const esm = await import('node-json-error');

  assert.equal(esm.default, JsonError);
  assert.equal(esm.serializeError, JsonError.serializeError);
  assert.equal(esm.deserializeError, JsonError.deserializeError);
});
