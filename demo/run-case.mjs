import { dialogPage } from './dialog-page.mjs';

export const scenarios = {
  middle: { record: 'Bravo', confirmation: 'Confirm remove', outcome: 'Removed Bravo', continueWithEnter: true },
  last: { record: 'Charlie', confirmation: 'Confirm remove', outcome: 'Removed Charlie' },
  sole: { record: 'Bravo', single: true, confirmation: 'Confirm remove', outcome: 'Removed Bravo', continueWithEnter: true },
  cancel: { record: 'Bravo', confirmation: 'Cancel', outcome: 'Kept Bravo', continueWithEnter: true },
  escape: { record: 'Bravo', confirmation: 'Escape', outcome: 'Kept Bravo' },
};

export async function runCase(browser, mode, scenario) {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  try {
    await page.setContent(dialogPage(mode, Boolean(scenario.single)));
    const opener = page.getByRole('button', { name: 'Remove ' + scenario.record, exact: true });
    await opener.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Remove ' + scenario.record + '?' });
    await dialog.waitFor({ state: 'visible' });

    if (scenario.confirmation === 'Escape') {
      await page.keyboard.press('Escape');
    } else {
      await dialog.getByRole('button', { name: scenario.confirmation, exact: true }).focus();
      await page.keyboard.press('Enter');
    }
    await dialog.waitFor({ state: 'hidden' });
    const status = page.getByRole('status');
    await status.filter({ hasText: scenario.outcome }).waitFor();

    const focus = await page.evaluate(() => ({
      tag: document.activeElement.tagName,
      text: document.activeElement === document.body ? null : document.activeElement.textContent,
    }));
    const remaining = await page.locator('li[data-record]').evaluateAll(rows => rows.map(row => row.dataset.record));
    let next = null;
    if (scenario.continueWithEnter) {
      await page.keyboard.press('Enter');
      next = {
        dialogTitle: await page.locator('dialog[open] h2').allTextContents(),
        status: await status.textContent(),
      };
    }
    return { focus, remaining, next };
  } finally {
    await page.close();
  }
}
