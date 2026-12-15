"""The visual editor with its own assistant store and optional editable document."""
from importlib import import_module

from gramlot_examples.trials.visual_editor_chat.assistant import SourceAssistantStore as PageStore
from gramlot_py_server.visual_editor import VisualEditorPageMixin

VisualPage = import_module("gramlot_examples.pages.07-tools.02-visual_source").Page


class Page(VisualEditorPageMixin, VisualPage):
    editor_chat = True

    def main(self, root):
        if self.application.editor_python is not None:
            self.editor_python = "page"
            self.editor_source_files = {"page": self.application.editor_python}
            self.remote_edit = True
        super().main(root)
