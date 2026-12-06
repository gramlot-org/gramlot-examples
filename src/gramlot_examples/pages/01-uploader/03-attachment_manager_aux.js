/**
 * The browser file of the lesson 03-attachment_manager. It adds its methods to the proxy `logic`:
 * the name `uploadNotice` in the page names the method `gramlot.logic.uploadNotice`.
 */
gramlot.addProxy('logic', {
    /** The bootstrap capabilities of this server decide whether Upload can transfer files. */
    uploadNotice() {
        return this.page.capabilities.includes('upload')
            ? 'This server accepts uploads.'
            : 'This server does not accept uploads: Upload marks each file "Upload is unavailable in this environment". '
              + 'Choosing files and the browser queue still work. Run the gallery with gramlot uvicorn gallery, '
              + 'or open the serverless download, to complete a transfer.';
    },
});
