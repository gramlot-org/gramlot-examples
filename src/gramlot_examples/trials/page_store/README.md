# PageStore gallery trial

Python lessons for the isolated PageStore/WebSocket branches. The lessons are in the Advanced gallery:
`advanced_gallery/pages/90-page_store`. Start the gallery with the command of this package. The default server is Kajenn:

```sh
gramlot-gallery --port 8766
```

Open the address that the command prints, select **Advanced** and expand **PageStore and WebSocket**. Python source and explanations use the ordinary gallery panels. The catalogue is the common catalogue of the Advanced gallery; these lessons belong to gramlot-examples.

The Kajenn server and the Uvicorn server have the WebSocket channel that these lessons need. The other servers do not start these lessons. No database or dataSetter is used. The customer lesson keeps status and pkey in node attributes and preserves the last record on lookup failure.

The third lesson, **Publish from a page family**, includes a direct customer
iframe, a nested customer iframe and links opening connected windows. Each
customer page can open another generation. All publish to their own PageStore
through the gallery's single socket. Load different customer keys to observe
store isolation. Closing a parent window closes its descendants.

The fourth lesson, **Publish to another page**, opens a connected sender window
and a recipient iframe. Copy the recipient's visible page ID into the sender's
**Publish to another page** controls. Publication acceptance appears in the
sender; customer data and business errors appear in the recipient. The existing
owner check rejects unknown or foreign-owner targets without closing the socket.

The recipient also shows **Published by page**: its controller reads the validated
sender from _subscription_metadata["pageId"], separately from the published data.

After a successful load the PageStore publishes customer_loaded back to the sender.
A subscribed dataController displays its payload under **Server event**, separately
from the sender's own bound customer record. It uses the existing shared socket.
