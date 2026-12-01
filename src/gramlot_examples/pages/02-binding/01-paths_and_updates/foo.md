# Load and replay Data

Change the customer name. The preview follows as you type. Choose a different accent to change the preview colour.

The draft starts empty. Use **Play · fill sample**. The name appears immediately and the city follows after a short pause. Now change the draft name and compare it with the customer. The draft is a separate copy of the typed record, including its node attributes.

Press Play followed immediately by **Clear draft**. The pending city update is cancelled. Trying Play again takes a fresh snapshot of the current customer.

The initial customer comes from the adjacent Data file shared by all three language versions. Reloading the page restores that customer.

The draft fields and commands use relative paths. The commands read the shared customer record and publish the pending sample to the page’s UI state so that Clear can cancel a delayed update.
