import test from 'node:test';
import assert from 'node:assert/strict';

import { parseStreamLine } from '../src/aiClient.js';

test('parseStreamLine extracts OpenAI Responses API output_text deltas', () => {
  const line = 'data: {"type":"response.output_text.delta","delta":"Hello","item_id":"msg_1","output_index":0,"content_index":0}';
  assert.equal(parseStreamLine(line), 'Hello');
});

test('parseStreamLine extracts Chat Completions style deltas (backwards compat)', () => {
  const line = 'data: {"choices":[{"delta":{"content":"World"}}]}';
  assert.equal(parseStreamLine(line), 'World');
});

test('parseStreamLine returns null for [DONE]', () => {
  assert.equal(parseStreamLine('data: [DONE]'), null);
});

test('parseStreamLine ignores non-delta Responses API events', () => {
  assert.equal(parseStreamLine('data: {"type":"response.created","response":{}}'), null);
  assert.equal(parseStreamLine('data: {"type":"response.output_item.done","item":{}}'), null);
});

test('parseStreamLine returns null for event: lines and malformed data', () => {
  assert.equal(parseStreamLine('event: response.output_text.delta'), null);
  assert.equal(parseStreamLine('data: {not json'), null);
  assert.equal(parseStreamLine(''), null);
});

test('parseStreamLine handles non-prefixed JSON delta lines', () => {
  assert.equal(parseStreamLine('{"type":"response.output_text.delta","delta":"bare"}'), 'bare');
});

test('parseStreamLine returns an empty string for an empty delta', () => {
  assert.equal(parseStreamLine('data: {"type":"response.output_text.delta","delta":""}'), '');
});
