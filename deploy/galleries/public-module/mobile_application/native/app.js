import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("App information", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("App information", {});
        node9.button("Refresh appinfo", {"action": "deviceRefresh", "name": "appinfo"});
        const node12 = node9.dl({});
        node12.dt("id", {});
        node12.dd("^gramlot.device.appinfo.id", {});
        node12.dt("name", {});
        node12.dd("^gramlot.device.appinfo.name", {});
        node12.dt("version", {});
        node12.dd("^gramlot.device.appinfo.version", {});
        node12.dt("build", {});
        node12.dd("^gramlot.device.appinfo.build", {});
        const node21 = node9.div({"class": "device-state"});
        node21.strong("Status: ", {});
        node21.span("^gramlot.device.appinfo?status", {});
        node21.dataFormula({"result_path":"view.appinfo.error","func": "deviceError", "error": "^gramlot.device.appinfo?error"});
        node21.p("^view.appinfo.error", {"class": "error"});
        const node26 = node4.nav({});
        node26.a("All examples", {"href": "./index"});
        node26.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
