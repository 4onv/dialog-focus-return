import { chromium } from 'playwright';
import { runCase, scenarios } from './run-case.mjs';

const browser = await chromium.launch();
try {
  const runs = [];
  for (const [name, mode] of [['middle', 'broken'], ['middle', 'fixed'], ['last', 'fixed'], ['sole', 'fixed'], ['escape', 'fixed']]) {
    runs.push({ name, mode, ...await runCase(browser, mode, scenarios[name]) });
  }
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ synthetic: true, runs }, null, 2));
  } else {
    console.log('Synthetic modal confirmation fixture in Chromium');
    for (const run of runs) {
      console.log(run.name + ' / ' + run.mode + ' | focus: ' + (run.focus.text ?? run.focus.tag)
        + ' | remaining: ' + (run.remaining.join(', ') || '(empty)')
        + (run.next ? ' | Enter: ' + (run.next.dialogTitle[0] ?? (run.next.status === 'Add record opened' ? run.next.status : 'no action')) : ''));
    }
  }
} finally {
  await browser.close();
}
