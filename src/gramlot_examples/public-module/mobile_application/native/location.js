import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Geolocation", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Location", {});
        node9.checkbox({"value": "^gramlot.device.location?enabled", "mode": "switch", "label": "Enable continuous updates"});
        const node12 = node9.p({"class": "listening"});
        node12.span("Watching: ", {});
        node12.span("^gramlot.device.location?watching", {});
        node9.button("Read location", {"action": "deviceRefresh", "name": "location"});
        node9.button("Invalidate cache", {"action": "deviceInvalidate", "name": "location"});
        const node17 = node9.dl({});
        node17.dt("latitude", {});
        node17.dd("^gramlot.device.location.latitude", {});
        node17.dt("longitude", {});
        node17.dd("^gramlot.device.location.longitude", {});
        node17.dt("accuracy", {});
        node17.dd("^gramlot.device.location.accuracy", {});
        node17.dt("timestamp", {});
        node17.dd("^gramlot.device.location.timestamp", {});
        const node26 = node9.div({"class": "device-state"});
        node26.strong("Status: ", {});
        node26.span("^gramlot.device.location?status", {});
        node26.dataFormula({"result_path":"view.location.error","func": "deviceError", "error": "^gramlot.device.location?error"});
        node26.p("^view.location.error", {"class": "error"});
        node4.p("Location stays on the device: this page does not send it to the server.", {"class": "note"});
        const node32 = node4.nav({});
        node32.a("All examples", {"href": "./index"});
        node32.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
