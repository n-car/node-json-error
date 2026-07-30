import {
  deserializeError,
  serializeError,
  type SerializedErrorPayload,
} from 'node-json-error';

const serialized: SerializedErrorPayload | null | undefined =
  serializeError(new Error('test'));
deserializeError(serialized);
