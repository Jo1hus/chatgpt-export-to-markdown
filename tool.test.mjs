import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.match(run(sample.input), /## User\n\nSuggest.*\n\n## Assistant/s);
  assert.throws(() => run('[{"mapping":{},"current_node":"missing"}]'), /message node/);
});
