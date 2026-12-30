import test from 'node:test';
import assert from 'node:assert/strict';
import { makeError } from '../src/mcp-utils.js';

test('makeError omits structuredContent for strict MCP outputSchema compatibility', () => {
  const result = makeError(new Error('synthetic failure'));
  assert.equal(result.isError, true);
  assert.equal(result.content[0].type, 'text');
  assert.match(result.content[0].text, /^Error: .*synthetic failure/);
  assert.equal('structuredContent' in result, false);
  assert.equal(result.structuredContent, undefined);
});
