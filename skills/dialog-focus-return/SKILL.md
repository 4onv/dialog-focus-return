---
name: dialog-focus-return
description: Reproduce and fix keyboard focus loss when a web dialog closes after removing, replacing, or disabling its opener. Use for modal confirmation flows with a missing focus return target.
---

# Dialog Focus Return

1. Identify the control that actually had focus when the dialog opened. Map the close paths that leave this control in place and the paths that change the surrounding view. Treat cancel and successful confirmation as separate cases.
2. Use the real keyboard interaction in a local fixture. Open the dialog from the relevant control. Cancel and verify focus returns to that control. Confirm the affected operation in the synthetic case, wait for the dialog to close and the updated view to commit, then assert the exact focus target and the next action a keyboard user can take. [Focus regression recipe](references/focus-cases.md)
3. If the opener is gone or disabled, choose the next logical control for this task. Examples include a surviving row action, the next cell in a grid workflow, or a relevant empty-state action. Preserve existing workflow order and use element identity across re-renders. Avoid forcing focus into a separate area merely because it is always mounted.
4. Put the focus decision at the point where the close transition and destination are ready. Use the dialog library's supported close-focus hook where relevant. Ensure its default focus restoration cannot overwrite a valid manual target. Guard asynchronous focus so an intervening navigation or user action keeps ownership.
5. Keep the smallest regression that fails before and passes after. Report focus by role and name or a stable fixture ID, plus the next keyboard action exercised. If you only verified DOM focus, keep assistive-technology claims out of the result.
