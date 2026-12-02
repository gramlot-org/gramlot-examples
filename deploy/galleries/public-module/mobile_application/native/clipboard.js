import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Clipboard", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Clipboard: copy and paste", {});
        node9.p("Edit the text and tap Copy. Paste it into another app, or copy from another app and tap Paste here.", {});
        node9.textBoxArea({"value": "^gramlot.device.clipboard?text", "live": true, "lbl": "Text to copy", "rows": 3});
        node9.dataFormula({"result_path":"view.clipboard.pending","func": "devicePending", "status": "^gramlot.device.clipboard?status"});
        node9.button("Copy text", {"action": "deviceCopyText", "disabled": "^view.clipboard.pending"});
        node9.button("Paste text", {"action": "devicePasteText", "disabled": "^view.clipboard.pending"});
        const node16 = node9.div({"class": "device-state"});
        node16.strong("Status: ", {});
        node16.span("^gramlot.device.clipboard?status", {});
        node16.dataFormula({"result_path":"view.clipboard.error","func": "deviceError", "error": "^gramlot.device.clipboard?error"});
        node16.p("^view.clipboard.error", {"class": "error"});
        node9.p("Operation:", {});
        node9.span("^gramlot.device.clipboard?operation", {});
        node9.textBoxArea({"value": "^gramlot.device.clipboard.text", "readonly": true, "lbl": "Result in Data", "rows": 3});
        node9.p("Paste reads the clipboard only when requested. iOS may ask for permission. This example accepts plain text; the content stays on the page and is not sent to the server.", {"class": "note"});
        const node25 = node4.nav({});
        node25.a("All examples", {"href": "./index"});
        node25.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
