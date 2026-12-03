import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Haptic feedback", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Haptic feedback", {});
        node9.dataFormula({"result_path":"view.haptics.pending","func": "devicePending", "status": "^gramlot.device.haptics?status"});
        node9.button("Light", {"action": "deviceImpact", "intensity": "light", "disabled": "^view.haptics.pending"});
        node9.button("Medium", {"action": "deviceImpact", "intensity": "medium", "disabled": "^view.haptics.pending"});
        node9.button("Heavy", {"action": "deviceImpact", "intensity": "heavy", "disabled": "^view.haptics.pending"});
        node9.button("Vibrate for 600 ms", {"action": "deviceVibrate", "disabled": "^view.haptics.pending"});
        const node16 = node9.div({"class": "device-state"});
        node16.strong("Status: ", {});
        node16.span("^gramlot.device.haptics?status", {});
        node16.dataFormula({"result_path":"view.haptics.error","func": "deviceError", "error": "^gramlot.device.haptics?error"});
        node16.p("^view.haptics.error", {"class": "error"});
        const node21 = node9.dl({});
        node21.dt("style", {});
        node21.dd("^gramlot.device.haptics.style", {});
        node21.dt("duration", {});
        node21.dd("^gramlot.device.haptics.duration", {});
        node21.dt("acknowledged", {});
        node21.dd("^gramlot.device.haptics.acknowledged", {});
        node9.p("Success confirms the native call. A device without haptic support may produce no physical feedback.", {"class": "note"});
        const node29 = node4.nav({});
        node29.a("All examples", {"href": "./index"});
        node29.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
