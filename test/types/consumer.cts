import JsonError = require('node-json-error');

const serialized = JsonError.serializeError(new Error('test'));
JsonError.deserializeError(serialized);
