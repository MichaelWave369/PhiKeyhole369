import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALLOWED_ACTIONS, KeyholeBroker } from '../src/core.mjs';
const catalog = JSON.parse(readFileSync(new URL('../catalog/construct-r2.json', import.meta.url), 'utf8'));
test('construct catalog is descriptive, not the broker allowlist', () => {
  assert.deepEqual(catalog, {format:'phi.construct.capability-catalog/1',entries:[{
    producer:'focusbridge21',capability:'audio.funk-sync.describe',handoff:'phi.construct.handoff/1',
    mode:'review-only',authority:'none',evidence:'synthetic-only'
  }]});
  assert.ok(!ALLOWED_ACTIONS.includes(catalog.entries[0].capability));
  const broker = new KeyholeBroker();
  assert.throws(() => broker.request({agentId:'synthetic',action:catalog.entries[0].capability,resource:'fixture',reason:'catalog test'}), /INVALID_OR_DISALLOWED_REQUEST/);
  assert.deepEqual(broker.list(), []);
  assert.deepEqual(broker.ledger, []);
});
