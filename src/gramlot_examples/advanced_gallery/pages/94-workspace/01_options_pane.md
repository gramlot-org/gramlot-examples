# Keep a draft while browsing settings

1. Open **Settings** with the gear just before **Details**. In **General**, replace Alex with your display name.
2. Expand **Connections** and choose **Proxy**. Enter `proxy.example.org`. With the keyboard, focus Connections, press Right Arrow to expand it, Right Arrow again to reach Proxy, then Enter.
3. Return to **General**. Your name is still there. Set a model in **LLM** and a branch in **Repository**. Close Settings and open **Details** to see the proxy host alongside the updated profile.
4. Drag the divider to resize the tree. Expand **Appearance** and select **Theme**, **Style** or **Widgets**. Narrow the window and the navigation moves above the editor.
5. Open **Details**. Switch from **Connection** to **Branch** to see a generic OptionsPane with independent navigation.

## How selection works

Each call to `section(path, title)` adds a tree entry and returns a content pane. Declare `connections` before `connections.proxy`. The tree writes the selected path to `.selectedPath`. The stack reads it as `selectedPage` and shows the matching pane. Hidden editors stay mounted. The preview reads the same relative bindings as the inputs.

IndexPage passes a **SettingsPane** to the page’s settings method. Declare only the sections specific to your application. Gramlot adds **Appearance** last, including the inherited **Theme**, **Style** and **Widgets** child sections. Calling the parent settings method or adding Appearance yourself would duplicate that work.

**Details** uses an **OptionsPane** directly. It shows only the sections you declare. Its own `connectionPreview` datapath keeps the selection independent of Settings. The read-only fields use absolute pointers such as `^index.proxy` to follow edits in the workspace.

The sample profile lives in page Data. It makes no repository or model requests. An application supplies its own save operation and keeps credentials on the server.
