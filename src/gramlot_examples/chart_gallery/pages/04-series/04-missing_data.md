# Missing data

Keep a break in a line or connect the observations on either side of a missing reading.

## Try it

Follow the line from second 3 to second 6. Turn on **Bridge missing readings**. A segment now joins the two observed points. Look for markers at seconds 4 and 5. Both are still missing.

## How it works

The rows retain their timestamps and contain explicit null measures. The checkbox edits `.styles.signal.spanGaps` through the series options Bag. Bridging changes only the drawing. It adds no measurements to the rows.
