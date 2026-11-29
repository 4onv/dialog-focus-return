# Focus regression cases

The modal dialog pattern returns focus to the invoking element when appropriate. If that element no longer exists, choose a control that fits the next step in the workflow. The priority in this demo is the next surviving row action, then the previous row action, then the empty-state add button. Use your application's workflow to choose its priority. [W3C modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

| Interaction | Assertion after the view settles |
| --- | --- |
| Cancel or press Escape | The opener still exists and receives focus. Nothing is removed. |
| Confirm and remove a middle row | The old opener is gone. The chosen adjacent action receives focus, and Enter opens that row's dialog. |
| Confirm and remove the last row in a populated list | A surviving workflow control receives focus. |
| Confirm and empty the list | The designated empty-state action receives focus. |

## Verify the target

Focus the opener and use the keyboard in your project's browser tests. Wait for both the close condition and the updated view before asserting the target. For a framework with exit animations or deferred rendering, choose a completion marker that follows those transitions. A network response or a passed “dialog hidden” assertion alone does not establish where focus landed.

```js
await page.getByRole('button', { name: 'Remove Bravo' }).focus();
await page.keyboard.press('Enter');
await page.getByRole('button', { name: 'Confirm remove' }).focus();
await page.keyboard.press('Enter');
await expect(page.getByRole('dialog')).toBeHidden();
await expect(page.getByRole('button', { name: 'Remove Bravo' })).toHaveCount(0);
await expect(page.getByRole('button', { name: 'Remove Charlie' })).toBeFocused();
await page.keyboard.press('Enter');
await expect(page.getByRole('dialog', { name: 'Remove Charlie?' })).toBeVisible();
```

This is a focus-return check. Modal labeling, focus containment, screen-reader announcements, and cross-browser differences need their own checks. Adapt custom focus management to the actual library lifecycle. [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)
