import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Camera and photo library", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Camera and photo library", {});
        node9.p("Take or choose a library photo: the preview uses the same Data and is not sent to the server. Cancelling keeps the last valid photo.", {});
        node9.dataFormula({"result_path":"view.camera.pending","func": "devicePending", "status": "^gramlot.device.camera?status"});
        node9.button("Take photo", {"action": "deviceCapture", "disabled": "^view.camera.pending"});
        node9.button("Choose from library", {"action": "deviceChoosePhoto", "disabled": "^view.camera.pending"});
        node9.img({"src": "^gramlot.device.camera.url", "alt": "Last photo preview", "class": "device-photo"});
        const node16 = node9.dl({});
        node16.dt("format", {});
        node16.dd("^gramlot.device.camera.format", {});
        const node19 = node9.div({"class": "device-state"});
        node19.strong("Status: ", {});
        node19.span("^gramlot.device.camera?status", {});
        node19.dataFormula({"result_path":"view.camera.error","func": "deviceError", "error": "^gramlot.device.camera?error"});
        node19.p("^view.camera.error", {"class": "error"});
        const node24 = node4.nav({});
        node24.a("All examples", {"href": "./index"});
        node24.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
