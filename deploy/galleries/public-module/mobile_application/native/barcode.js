import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("QR codes and barcodes", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("QR codes and barcodes", {});
        node9.p("Tap Scan and point at the test QR code on the Mac or a barcode. Text and format are written to Data.", {});
        node9.dataFormula({"result_path":"view.barcode.pending","func": "devicePending", "status": "^gramlot.device.barcode?status"});
        node9.button("Scan code", {"action": "deviceScanBarcode", "disabled": "^view.barcode.pending"});
        const node14 = node9.dl({});
        node14.dt("text", {});
        node14.dd("^gramlot.device.barcode.text", {});
        node14.dt("format", {});
        node14.dd("^gramlot.device.barcode.format", {});
        const node19 = node9.div({"class": "device-state"});
        node19.strong("Status: ", {});
        node19.span("^gramlot.device.barcode?status", {});
        node19.dataFormula({"result_path":"view.barcode.error","func": "deviceError", "error": "^gramlot.device.barcode?error"});
        node19.p("^view.barcode.error", {"class": "error"});
        node9.img({"src": "./barcode-test.png", "alt": "Test QR: GRAMLOT-POC-QR-001", "width": 240, "height": 240});
        node9.p("Test QR: GRAMLOT-POC-QR-001. Scanned content stays on the device.", {"class": "note"});
        const node26 = node4.nav({});
        node26.a("All examples", {"href": "./index"});
        node26.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
