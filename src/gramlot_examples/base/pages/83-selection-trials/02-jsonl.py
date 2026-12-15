"""Experiment: JSONL record streaming with the TYTX iterators over HTTP."""
from gramlot_py_server.db.asqueel import AsqueelPage
from gramlot_examples.base.selection_trial import SelectionTrialPage


class Page(SelectionTrialPage, AsqueelPage):
    pass
