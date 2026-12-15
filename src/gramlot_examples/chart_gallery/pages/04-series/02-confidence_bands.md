# Confidence bands

Show the interval around a series of estimates using two supplied bounds.

## Try it

At step 2 the interval runs from 14 to 16. At step 7 it runs from 18 to 32. Choose **Outline only** to see how the upper and lower lines define the shaded region. The estimate stays in place.

## How it works

The sample includes a precomputed estimate and two illustrative confidence limits for each step. The chart performs no statistical calculation. The `range` Bag under `.options.bands` names the upper and lower series on the same axis. The selector changes the fill colour between them.
