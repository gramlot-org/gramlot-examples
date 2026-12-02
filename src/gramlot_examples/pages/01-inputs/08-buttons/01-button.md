# Buttons

**Add one** runs a command immediately. **Add five** is a split button. Press its label to add five, or open its arrow and choose **Add ten**. Both controls update the same total.

**Pause counting** is a toggle. Press it once to disable both counting commands. Press it again to resume with the same total.

**Confirm action** asks before it changes the message. Choose **Cancel** to keep the current message, then try again and confirm. The check mark is a named icon from the shared collection.

Click **Delayed command** three times within 300 ms of each other. After the last click, one action runs and the message shows **Delayed: 3**. The next burst starts its own count.

**Plain HTML** uses a native button with an explicit click event. Use a Gramlot command button when you need built-in confirmation, delayed execution or a command menu.

**Toggle** binds a command and a checkbox to the same boolean. Try changing it from either control, then make the command read-only or disabled.

**Dropdown** separates running the current command from choosing another. Shift-select **Export PDF** and press the main button again to reuse that choice.
