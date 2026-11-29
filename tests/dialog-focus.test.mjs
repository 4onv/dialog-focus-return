import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { runCase, scenarios } from '../demo/run-case.mjs';

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

test('removing the opener sends Enter to the next row only when focus is restored', async () => {
  const broken = await runCase(browser, 'broken', scenarios.middle);
  const fixed = await runCase(browser, 'fixed', scenarios.middle);
  assert.deepEqual(broken.focus, { tag: 'BODY', text: null });
  assert.deepEqual(broken.next.dialogTitle, []);
  assert.deepEqual(fixed.remaining, ['Alpha', 'Charlie']);
  assert.deepEqual(fixed.focus, { tag: 'BUTTON', text: 'Remove Charlie' });
  assert.deepEqual(fixed.next.dialogTitle, ['Remove Charlie?']);
});

test('removing the last row with neighbors falls back to the previous row', async () => {
  const fixed = await runCase(browser, 'fixed', scenarios.last);
  assert.deepEqual(fixed.remaining, ['Alpha', 'Bravo']);
  assert.deepEqual(fixed.focus, { tag: 'BUTTON', text: 'Remove Bravo' });
});

test('removing the sole row enables keyboard access to the empty-state action', async () => {
  const fixed = await runCase(browser, 'fixed', scenarios.sole);
  assert.deepEqual(fixed.remaining, []);
  assert.deepEqual(fixed.focus, { tag: 'BUTTON', text: 'Add record' });
  assert.equal(fixed.next.status, 'Add record opened');
});

test('Cancel and Escape preserve the row and restore focus to the opener', async () => {
  for (const scenario of [scenarios.cancel, scenarios.escape]) {
    const result = await runCase(browser, 'fixed', scenario);
    assert.deepEqual(result.remaining, ['Alpha', 'Bravo', 'Charlie']);
    assert.deepEqual(result.focus, { tag: 'BUTTON', text: 'Remove Bravo' });
    if (scenario.continueWithEnter) assert.deepEqual(result.next.dialogTitle, ['Remove Bravo?']);
  }
});
