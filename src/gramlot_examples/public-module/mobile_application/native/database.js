import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    static css = ['/themes/gramlot-base/theme.css','/themes/gramlot-compact/theme.css','/themes/mela/theme.css','/index.css'];
    main(root) {
        root.dataController({"func": "databaseAttach", "_init": true});
        const node2 = root.main({"class": "device-page"});
        node2.h1("SQLite and persistent notes", {});
        const node4 = node2.nav({});
        node4.a("All examples", {"href": "./index"});
        const node6 = node2.section({"class": "device-card"});
        node6.p("Create the database on this device, save a note, then fully close and reopen Gramlot. Open this page and load the notes again.", {});
        node6.dataSetter({"destination_path": "view.database.text", "value": "GRAMLOT-SQLITE-001"});
        node6.dataSetter({"destination_path": "view.database.busy", "value": false});
        node6.dataSetter({"destination_path": "view.database.ready", "value": false});
        node6.dataFormula({"result_path":"view.database.disabled","func": "databaseDisabled", "_init": true, "busy": "^view.database.busy", "ready": "^view.database.ready"});
        node6.textbox({"value": "^view.database.text", "lbl": "Note", "live": true});
        node6.button("Open database", {"action": "databaseOpen", "disabled": "^view.database.busy"});
        node6.button("Save note", {"action": "databaseSave", "disabled": "^view.database.disabled"});
        node6.button("Load notes", {"action": "databaseLoad", "disabled": "^view.database.disabled"});
        node6.p("Database status:", {});
        node6.span("^gramlot.device.database?status", {});
        node6.p("Notes loaded from SQLite:", {});
        node6.pre("^view.database.notes", {});
        node6.p("^view.database.error", {});
        node6.p("Native SQLite, without SQLCipher. Notes stay in the app; no upload or browser storage is used. Uninstalling the app removes its local data.", {"class": "note"});
    }
}
