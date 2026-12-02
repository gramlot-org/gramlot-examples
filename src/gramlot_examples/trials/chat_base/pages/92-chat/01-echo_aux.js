/** Page integration: reusable behavior is in core; only the example actions live here. */
import {chatRender, chatSend, chatDraftKey, chatCompleted, chatReset, chatResize, chatPickAttachments, chatRenderAttachments, chatRemoveAttachment} from '@gramlot/gramlot';
export class Logic {
    chatResize(node) { return chatResize(this.page,node); }
    chatPickAttachments(node) { return chatPickAttachments(this.page,node); }
    chatRenderAttachments(node,params) { return chatRenderAttachments(this.page,node,params); }
    chatRemoveAttachment(node) { return chatRemoveAttachment(this.page,node); }
    chatRender(node, params) { return chatRender(this.page, node, params); }
    chatSend(node) { return chatSend(this.page, node); }
    chatDraftKey(node, event) { return chatDraftKey(this.page, node, event); }
    chatCompleted(node, params) { return chatCompleted(this.page, node, params); }
    chatReset(node) { return chatReset(this.page, node); }
    confirmOrder(node) { node.SET('.confirmed', true); }
    sendExample(node) {
        if (node.getRelativeData('.pending')) return;
        node.SET('.draft', '/source');
        return chatSend(this.page, node);
    }
}
