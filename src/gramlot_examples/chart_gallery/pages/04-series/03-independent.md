# Independent series

Compare two instruments that report their measurements at different times.

## Try it

The reference peaks at second 4. The probe reaches its maximum at second 6. Choose **Reference clock** to line up both peaks by row, then return to **Probe clock** to recover their actual timing.

## How it works

The reference uses `captionField="second"`. The mapping in `.options.xFields.probe` selects the X column for the probe alone. Its Y values never change. Both columns contain strictly increasing seconds. Treating the row number as a shared timestamp would hide the delay.
