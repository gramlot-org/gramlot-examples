"""Interactive review of the proposed Base appearance and widget focus."""
from functools import lru_cache
from pathlib import Path
from uuid import uuid4

from genro_bag import Bag
from genro_tytx import from_tytx
from gramlot import Page as BasePage, PageStore as BasePageStore, endpoint, upload
from gramlot.db import DatabaseSelectors
from gramlot.page import terminal
from gramlot.server import UploadTarget

from gramlot_examples.trials.focus.composites import composites
from gramlot_examples.trials.focus.fields import fields


@lru_cache(maxsize=128)
def sample_files(page_id):
    # The adapter creates a new Page instance for each request.
    return {'sample': ('Sample note.txt', 32)}


class SampleFile(UploadTarget):
    """Keep file names and sizes for the review, and discard content on receipt."""

    def __init__(self, records, name):
        super().__init__(max_bytes=1024 * 1024)
        self.records = records
        self.name = name
        self.size = 0
        self.outcome = {'state': 'pending'}

    def write(self, chunk):
        self.size += len(chunk)

    def finish(self):
        key = 'sample_' + uuid4().hex
        self.records[key] = (self.name, self.size)
        self.outcome = {'state': 'completed', 'result': {'attachmentId': key}}
        return self.outcome

    def abort(self):
        if self.outcome['state'] == 'pending':
            self.outcome = {'state': 'unsaved'}
        return self.outcome

    def status(self):
        return self.outcome


class Page(DatabaseSelectors, BasePage):
    title = 'Widget focus · Gramlot'

    def main(self, root):
        # The page reads its start values from the file beside it.
        start = from_tytx(Path(__file__).with_name('index_data.tytx').read_text())
        for node in start.nodes:
            root.dataSetter(node.label, node.value)
        page = root.main(id='focus-lab', datapath='review', class_='^.appearance')
        header = page.header(class_='lab-header')
        heading = header.div(class_='lab-heading')
        heading.h1('Widget focus')
        heading.p('Move through the controls with Tab and Shift+Tab. Use the arrow keys inside groups.')
        mode = header.select(id='lab-mode', lbl='Base preview', value='^.appearance', default='light')
        mode.option('Light', value='light')
        mode.option('Dark', value='dark')
        nav = page.nav(class_='lab-nav', aria_label='Widget families')
        for target, caption in [('fields', 'Fields and buttons'), ('composites', 'Navigation and editors'),
                                ('specialists', 'Files and workspaces')]:
            nav.a(caption, href='#' + target)
        fields(page.div(id='fields', class_='lab-family'))
        composites(page.div(id='composites', class_='lab-family'))
        self.specialists(page.div(id='specialists', class_='lab-family'))

    def specialists(self, page):
        card = page.section(class_='specimen', datapath='.card')
        card.h2('Grouplet card')
        panel = card.groupletCard(title='Delivery details', collapsible=True, collapsed='^.closed',
                                  default_collapsed=False, checkbox='^.reviewed', default_checkbox=False, checkboxLabel='Reviewed')
        panel.textbox(lbl='Recipient', value='^.recipient', default='Ada')

        files = page.section(class_='specimen', datapath='.files')
        files.h2('Files and images')
        files.p('Choose a small file to try the queue. This page keeps its name and size for this session.')
        files.uploader(operation='sample_file', storepath='.queue', multiple=True, autoUpload=False)
        files.imageUploader(value='^.image', storepath='.images')
        files.attachmentManager(operation='sample_file', storepath='.attachments', contextPath='.context',
                                ready=True, listMethod='list_files', readMethod='read_file', removeMethod='remove_file')

        drawing = page.section(class_='specimen', datapath='.drawing')
        drawing.h2('Drawing tools')
        drawing.drawingPane(annotations='^.notes', height='250px')

        console = page.section(class_='specimen', datapath='.console')
        console.h2('Terminal')
        console.terminal(session='echo', connected='^.connected', height='150px')

        chat = page.section(class_='specimen', datapath='.chat')
        chat.h2('Conversation')
        history = chat.chatMessages(height='105px')
        history.article('Use Tab to enter and leave the conversation history.')
        chat.textBoxArea(lbl='Draft message', value='^.draft', rows=2)

        media = page.section(class_='specimen', datapath='.media')
        media.h2('Audio')
        media.checkbox(lbl='Enable microphone', value='^.recording', default=False)
        media.audioAnalyser(running='^.recording', waveform='^.waveform', spectrum='^.spectrum',
                            status='^.status', error='^.error')
        media.p('^.status')

    @property
    def files(self):
        return sample_files(self.page_id)

    @upload
    def sample_file(self, metadata):
        return SampleFile(self.files, metadata['name'])

    @endpoint
    def list_files(self, context):
        result = Bag()
        for key, (name, size) in self.files.items():
            result.set_item(key, None, caption=name, size=size)
        return result

    @endpoint
    def read_file(self, context, selected):
        name, size = self.files[selected]
        return Bag({'kind': 'message', 'text': f'{name} · {size} bytes', 'src': ''})

    @endpoint
    def remove_file(self, context, selected):
        return self.files.pop(selected, None) is not None


class PageStore(BasePageStore):
    @terminal
    async def echo(self, session):
        await session.write(b'Type here to try terminal focus.\r\n')
        while data := await session.read():
            await session.write(data.replace(b'\r', b'\r\n'))
