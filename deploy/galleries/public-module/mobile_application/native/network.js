import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Network", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Network", {});
        node9.p("Events update Data automatically. Connected indicates a network connection, not server reachability.", {});
        const node12 = node9.dl({});
        node12.dt("connected", {});
        node12.dd("^gramlot.device.network.connected", {});
        node12.dt("type", {});
        node12.dd("^gramlot.device.network.type", {});
        const node17 = node9.div({"class": "device-state"});
        node17.strong("Status: ", {});
        node17.span("^gramlot.device.network?status", {});
        node17.dataFormula({"result_path":"view.network.error","func": "deviceError", "error": "^gramlot.device.network?error"});
        node17.p("^view.network.error", {"class": "error"});
        node9.span("Listening: ", {});
        node9.span("^gramlot.device.network?listening", {});
        const node24 = node4.nav({});
        node24.a("All examples", {"href": "./index"});
        node24.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
