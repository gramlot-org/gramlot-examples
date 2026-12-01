import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Appearance and controls", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        node4.p("Mela theme · follows the system light or dark appearance.", {"class": "note"});
        const node10 = node4.section({"class": "device-card"});
        node10.h2("Your profile", {});
        node10.dataSetter({"destination_path": "view.appearance.name", "value": "Julia"});
        node10.dataSetter({"destination_path": "view.appearance.volume", "value": 65});
        node10.textbox({"value": "^view.appearance.name", "lbl": "Name", "live": true});
        node10.textbox({"value": "^view.appearance.email", "lbl": "Email", "placeholder": "name@example.com"});
        node10.textbox({"value": "Trial version", "lbl": "Status", "readonly": true});
        node10.horizontalSlider({"value": "^view.appearance.volume", "min": 0, "max": 100, "live": true, "lbl": "Volume"});
        node10.p("^view.appearance.name", {"mask": "Hello {}", "class": "muted"});
        const node19 = node10.div({"class": "actions"});
        node19.button("Continue", {"action": "appearanceConfirm"});
        node19.button("Secondary", {"class": "button--secondary"});
        node19.button("Unavailable", {"disabled": true});
        node10.p("^view.appearance.message", {"aria_live": "polite"});
        const node24 = node4.section({"class": "device-card"});
        node24.h2("Preferences", {});
        node24.checkbox({"value": "^view.appearance.enabled", "lbl": "Enable updates"});
        node24.textBoxArea({"value": "^view.appearance.notes", "lbl": "Notes", "rows": 3, "placeholder": "Write a note…"});
        node24.button("Reset text", {"class": "button--quiet", "action": "appearanceReset"});
        node24.p("Changes stay in the page Data Bags. This example demonstrates controls; it does not save native preferences.", {"class": "note"});
        const node30 = node4.nav({});
        node30.a("All examples", {"href": "./index"});
        node30.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
