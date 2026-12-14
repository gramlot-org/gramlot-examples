# QR Code & Barcodes

Change the link to a short message and scan the QR code. Clear the field to remove the image.

Choose **EAN2** in the barcode panel. Its sample is `05`. Delete the zero and the widget clears the old barcode and reports the invalid value. Click **Restore sample** to bring it back. Changing the format also loads a fresh sample.

## How the page works

Each panel has its own `datapath`. Both textboxes write to `^.value` as you type, so editing one panel leaves the other one alone. Text preserves leading zeros.

Gramlot supplies `qrCode` through the standard `drawing` collection. The page adds the optional `barcodes` collection for `barCode`. The two widgets render in the browser with lean-qr and JsBarcode.

Right-click the barcode group to see the same formats in a menu. The check mark and the Format field follow `^.format`. Both read `=_gramlot.widgets.enum?widget=barCode&property=format` from the page's system Data. The resolver reads the widget definition, so the selector can precede the barcode.

The companion Data Bag holds the initial QR link and a sample for each barcode format. The controller reads the selected sample on startup, when the format changes and when you click **Restore sample**. Editing the barcode changes only the working value.
