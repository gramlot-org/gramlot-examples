# Exchange messages between frames

**Try this:** Send a message to the child, then reply from it. Compare the two logs to see which frame received each message.

Send a message to the embedded page, then reply from that page. The example reuses the page-topic receiver from **Publish and subscribe** and adds a destination to `publish`.

**Uses:** Source, Data, named Logic, authored iframe references and direct parent/child `postMessage`. No endpoint calls or server messaging.

**Try it:** edit the outer Message and press Send to child once the button is enabled. Both summaries change: publication is local first, then reaches the selected child. Edit the child's Message and press its Reply to parent. The child publishes locally first and the parent receives the reply.

<details>
<summary>More detail</summary>

The iframe `src` is bound to `^.frame_url` and its size comes from the `frame-preview` class of the lesson stylesheet. The setup controller writes `.frame_url` with the same page and the `#child` hash, so the page opens itself inside the iframe. The iframe sets `src_wrapper="data"` to load the sample data without repeating the gallery header and tabs. In that child page the controller hides the parent section and writes no URL, so nesting stops after one child. The URL hash is only this example's mode selector; it is not a messaging address.

Both Python and JavaScript pass the iframe Source as `target`. Logic uses `{topic: 'message', iframe: target}`. The child uses `{topic: 'message', parent: true}`. All cross-frame calls use postMessage, including same-origin pages; each receiving page activates its ordinary subscribe_message controller.

Send to child starts disabled. When the child is ready to receive messages, the iframe’s `onStarted` handler sets `.childReady` to true and the binding enables the button. If the connection is interrupted, the sender displays the delivery error. There is no automatic queue or broadcast. Source/DOM objects stay local: the iframe reference selects a local destination, while only the message data crosses the connection. Reloading the child establishes a new connection.

**Exercise:** add another owned child and send only to its reference. **Answer:** local delivery still occurs, but only the selected child receives the remote copy. There is no recursive broadcast in this release.

**Sample data:** `05-frame_messages_data.tytx` supplies the initial Bag in Python and JavaScript. Interface defaults initialize UI state; bindings handle later edits.

</details>
