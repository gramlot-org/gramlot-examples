import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("App lifecycle", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("App lifecycle", {});
        node9.p("Go to the Home Screen and return to the app: a dataController counts pauses and resumes. Active=false can also indicate an open iOS sheet.", {});
        const node12 = node9.dl({});
        node12.dt("active", {});
        node12.dd("^gramlot.device.lifecycle.active", {});
        node12.dt("event", {});
        node12.dd("^gramlot.device.lifecycle.event", {});
        node12.dt("sequence", {});
        node12.dd("^gramlot.device.lifecycle.sequence", {});
        const node19 = node9.div({"class": "device-state"});
        node19.strong("Status: ", {});
        node19.span("^gramlot.device.lifecycle?status", {});
        node19.dataFormula({"result_path":"view.lifecycle.error","func": "deviceError", "error": "^gramlot.device.lifecycle?error"});
        node19.p("^view.lifecycle.error", {"class": "error"});
        node9.span("Listening: ", {});
        node9.span("^gramlot.device.lifecycle?listening", {});
        node9.p("Pauses observed by the page:", {});
        node9.span("^view.lifecycle.pauses", {});
        node9.p("Resumes observed by the page:", {});
        node9.span("^view.lifecycle.resumes", {});
        const node30 = node4.nav({});
        node30.a("All examples", {"href": "./index"});
        node30.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
