/**
 * The browser file of the lesson 04-editable_image. It adds its methods to the proxy `logic`:
 * the name `uploadNotice` in the page names the method `gramlot.logic.uploadNotice`.
 */

import {BrowserCameraProvider} from '@gramlot/gramlot';

gramlot.addProxy('logic', {
    /** The bootstrap capabilities of this server decide whether Upload can transfer files. */
    uploadNotice() {
        return this.page.capabilities.includes('upload')
            ? 'This server accepts uploads.'
            : 'This server does not accept uploads: Upload marks each file "Upload is unavailable in this environment". '
              + 'Choosing files and the browser queue still work. Run the gallery with gramlot uvicorn gallery, '
              + 'or open the serverless download, to complete a transfer.';
    },
    attachBrowserCamera() {
        if (!this.page.dvc.provider) this.page.dvc.attach(new BrowserCameraProvider({document:this.page.src.renderer.destination.ownerDocument}));
    },
});
