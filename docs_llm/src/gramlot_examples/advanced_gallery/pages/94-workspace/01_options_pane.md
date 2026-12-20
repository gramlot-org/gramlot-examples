# Keep a draft while browsing settings

1. Open **Settings** with the gear just before **Details**. In **General**, replace Alex with your display name.
2. Expand **Connections** and choose **Proxy**. Enter `proxy.example.org`. With the keyboard, focus Connections, press Right Arrow to expand it, Right Arrow again to reach Proxy, then Enter.
3. Return to **General**. Your name is still there. Set a model in **LLM** and a branch in **Repository**. Close Settings and open **Details** to see the proxy host alongside the updated profile.
4. Open **Appearance** to try the shared theme controls. Narrow the window and the navigation moves above the editor.

## How selection works

Each call to `section(path, title)` adds a tree entry and returns a content pane. Declare `connections` before `connections.proxy`. The tree writes the selected path to `.selectedPath`. The stack reads it as `selectedPage` and shows the matching pane. Hidden editors stay mounted. The preview reads the same relative bindings as the inputs.

The example uses the IndexPage Data context so Appearance can use the existing settings controls. For two independent editors, give the two OptionsPane instances distinct datapaths such as `.personal` and `.team`. Use the same relative bindings inside each instance. Their selections and drafts remain separate. Appearance is an application-wide preference.

The sample profile lives in page Data. It makes no repository or model requests. An application supplies its own save operation and keeps credentials on the server.
