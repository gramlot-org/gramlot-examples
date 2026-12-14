from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(class_="example-page stack", datapath="frames")
        main_content.textbox(lbl="Message", id="message", value="^.text", live=True)
        parent = main_content.section(hidden="^.child", class_="stack")
        frame = parent.iframe(
            id="detail", title="Child page", class_="frame-preview",
            src="^.frame_url", src_wrapper="data",
            onStarted="this.SET('.childReady', true)",
        )
        parent.button("Send to child", id="send-child", disabled="^.childReady:=!{}").dataController(
            func="sendChild", target=frame, text="=.text",
        )
        main_content.button("Reply to parent", id="reply", visible="^.child").dataController(func="reply", text="=.text", child="=.child")
        main_content.p("^.received", id="received")
        main_content.dataController(func="receive", subscribe_message=True)
        main_content.dataController(func="setup", _onStart=True)
