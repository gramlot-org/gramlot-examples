from gramlot import Page as BasePage


class Page(BasePage):
    def main(self, root):
        form = root.formlet(datapath="customer", columns=1, max_width="26rem")
        form.textbox(lbl="Customer name", value="^.name", default="Ada", live=True)
        form.div("^.name", lbl="Greeting", mask="Hello, {}!")
