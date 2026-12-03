import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Face ID / Touch ID", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Face ID / Touch ID", {});
        node9.p("Local biometric verification: the result is written to Data without logging into the site.", {});
        node9.dataFormula({"result_path":"view.biometrics.pending","func": "devicePending", "status": "^gramlot.device.biometrics?status"});
        node9.button("Verify Face ID / Touch ID", {"action": "deviceVerifyBiometrics", "disabled": "^view.biometrics.pending"});
        const node14 = node9.dl({});
        node14.dt("verified", {});
        node14.dd("^gramlot.device.biometrics.verified", {});
        const node17 = node9.div({"class": "device-state"});
        node17.strong("Status: ", {});
        node17.span("^gramlot.device.biometrics?status", {});
        node17.dataFormula({"result_path":"view.biometrics.error","func": "deviceError", "error": "^gramlot.device.biometrics?error"});
        node17.p("^view.biometrics.error", {"class": "error"});
        const node22 = node4.nav({});
        node22.a("All examples", {"href": "./index"});
        node22.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
