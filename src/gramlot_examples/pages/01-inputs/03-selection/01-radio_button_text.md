# Single choice: one code or individual flags

An order needs one delivery method. Choose **Express**. Its caption is readable to the customer, while the field stores the code `express`. Use this group when the rest of your application needs one value for a record, filter or command.

Now choose **Pouch** in the packaging group. Compare the two flags: the pouch becomes true and the box becomes false. The delivery code stays unchanged. Individual radio buttons suit a model that already has separate boolean fields and requires mutual exclusion within a group.

For a new record with a single delivery column, use the code-valued group directly. Building flags and writing a controller to translate them back into one code would duplicate the work of the widget.
