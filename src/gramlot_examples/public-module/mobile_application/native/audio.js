import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "deviceAttach", "_init": true, "notificationId": 1, "notificationTitle": "Gramlot PoC", "notificationBody": "This notification comes from Data. Tap to return to the example.", "notificationDelay": 5});
        root.dataController({"func": "deviceOpenShortcut", "request": "^gramlot.device.shortcuts.request"});
        root.dataController({"func": "deviceLifecycleEvent", "sequence": "^gramlot.device.lifecycle.sequence", "event": "=gramlot.device.lifecycle.event"});
        const node4 = root.main({"class": "device-page"});
        node4.p("GRAMLOT / MOBILE APPLICATION", {"class": "eyebrow"});
        node4.h1("Audio and sharing", {});
        const node7 = node4.nav({});
        node7.a("All examples", {"href": "./index"});
        const node9 = node4.section({"class": "device-card"});
        node9.h2("Audio recording", {});
        node9.p("Tap Record, say a short sentence, then Stop and use the player to listen. The file stays on the device unless you choose to share it.", {});
        node9.dataFormula({"result_path":"view.audio.busy","func": "deviceAudioBusy", "status": "^gramlot.device.audio?status", "shareStatus": "^gramlot.device.audio?shareStatus"});
        node9.dataFormula({"result_path":"view.audio.stopDisabled","func": "deviceAudioCanStop", "status": "^gramlot.device.audio?status"});
        node9.dataFormula({"result_path":"view.audio.cancelDisabled","func": "deviceAudioCanCancel", "status": "^gramlot.device.audio?status", "shareStatus": "^gramlot.device.audio?shareStatus"});
        node9.button("Record audio", {"action": "deviceAudioStart", "disabled": "^view.audio.busy"});
        node9.button("Stop recording", {"action": "deviceAudioStop", "disabled": "^view.audio.stopDisabled"});
        node9.button("Cancel audio", {"action": "deviceAudioCancel", "disabled": "^view.audio.cancelDisabled"});
        node9.dataFormula({"result_path":"view.audio.shareDisabled","func": "deviceAudioShareDisabled", "status": "^gramlot.device.audio?status", "shareStatus": "^gramlot.device.audio?shareStatus"});
        node9.button("Share audio", {"action": "deviceAudioShare", "disabled": "^view.audio.shareDisabled"});
        const node20 = node9.div({"class": "device-state"});
        node20.strong("Status: ", {});
        node20.span("^gramlot.device.audio?status", {});
        node20.dataFormula({"result_path":"view.audio.error","func": "deviceError", "error": "^gramlot.device.audio?error"});
        node20.p("^view.audio.error", {"class": "error"});
        node9.span("Microphone recording: ", {});
        node9.span("^gramlot.device.audio?recording", {});
        const node27 = node9.dl({});
        node27.dt("mimeType", {});
        node27.dd("^gramlot.device.audio.mimeType", {});
        node27.dt("duration", {});
        node27.dd("^gramlot.device.audio.duration", {});
        node9.p("Sharing status:", {});
        node9.span("^gramlot.device.audio?shareStatus", {});
        node9.dataFormula({"result_path":"view.audio.shareError","func": "deviceError", "error": "^gramlot.device.audio?shareError"});
        node9.p("^view.audio.shareError", {"class": "error"});
        node9.p("Selected activity:", {});
        node9.span("^gramlot.device.audio?shareActivity", {});
        node9.p("Share opens the iOS share sheet: choose where to save or send the file. Success means the activity completed; it does not confirm delivery.", {"class": "note"});
        node9.audio({"src": "^gramlot.device.audio.url", "controls": true, "preload": "none", "class": "device-audio"});
        node9.p("Duration is in milliseconds. Cancel, a new recording or closing the page deletes the test file. Leaving the app cancels an active recording.", {"class": "note"});
        const node41 = node4.nav({});
        node41.a("All examples", {"href": "./index"});
        node41.a("Official gallery", {"href": "https://gallery-py.gramlot.dev/"});
    }
}
