# Browse the customer directory

The directory now holds several customers. Select **Ada**, then select **Lin**. The grid shows the shipping city. Read the billing city in the detail form and check that it changed from **Milan** to **Oslo**.

The initial Data Bag contains one row per customer. The grid reads that collection and publishes the selected row's values to a separate Data branch. The detail form reads from that branch. It can display a field such as the billing city even when that field has no column in the grid.

**Check your understanding.** Where would you add a fourth customer? Add a row to the initial collection with the same three fields. The columns and form can stay as they are. This detail is a readout of the selected row; editing and saving a database record involves a separate application decision.

For native grid options, continue in **Base → Grid**. For customers stored on the server, continue in **Advanced → DB Record → Customer record**.
