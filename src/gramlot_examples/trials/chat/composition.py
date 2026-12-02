"""AI-specific controls composed around the shared Gramlot ChatPane."""
import json
from gramlot import ChatPane
from gramlot_examples.trials.chat.anthropic_chat import EFFORTS
from gramlot_examples.trials.chat.prompts import BASE_PROMPT


def chat_frame(parent, *, datapath, models, image_models, **attributes):
    ui = ChatPane(parent, datapath=datapath, **attributes)
    frame = ui.frame
    frame.dataBinder('.settings', 'settings')
    frame.dataController(func='modelChanged', model='^.settings.model')
    frame.dataSetter('.basePrompt', BASE_PROMPT)
    frame.dataBinder('.configuration', 'configuration')
    frame.dataBinder('.notice', 'notice')
    frame.dataBinder('.turns', 'turns')
    frame.top.set_attr(height='52px')
    bar = frame.top.menu(presentation='bar', aria_label='Conversation commands')
    bar.menuline(group=True).strong('Conversation lab')
    bar.spacer(flex=1)
    commands = bar.menuline(group=True)
    commands.button('New conversation', disabled='^.pending').dataController(func='chatReset')
    commands.button('⚙', aria_label='Chat settings').dataController(func='toggleContext')
    frame.right.set_attr(width='340px', drawer="^.contextOpen:={} ? true : 'close'", drawer_label='Settings',
                         drawer_icon='settings', drawer_onclick="this.SET('.contextOpen', show);")
    context = frame.right.contentPane(padding='22px', overflow='auto')
    context.h3('Chat settings')
    context.p('Applied to the next message when you leave a field. New conversation resets these settings.')
    fields = context.formlet(columns=1)
    fields.input(lbl='Chat title', value='^.configuration.title', id='chat-title', aria_label='Chat title', maxlength=160, disabled='^.pending')
    fields.textarea(lbl='Instructions for this chat', value='^.configuration.instructions', id='chat-instructions', aria_label='Instructions for this chat',
                     height='150px', maxlength=12000, disabled='^.pending', placeholder='Role, tone, objectives and preferences…')
    fields.textarea(lbl='Background notes', value='^.configuration.notes', id='chat-notes', aria_label='Background notes',
                     height='100px', maxlength=8000, disabled='^.pending', placeholder='Useful information for this conversation…')
    common = context.details()
    common.summary('Common application prompt · read only')
    common.textarea(value='^.basePrompt', readonly=True, aria_label='Common application prompt', height='260px')
    context.div('^.turns', lbl='Completed turns', id='turn-count')
    context.p('The server sends all completed turns and their attachments with each message. New conversation clears the history.')
    context.h4('Attachments')
    context.p('Use + for images, PDF and UTF-8 text/code. Up to 5 files; 2 MiB per file, 1 MiB for text, 4 MiB total. Attachments are sent to Claude when you send the message.')
    context.h4('Images')
    context.p('Ask naturally to draw or generate an image. The assistant uses the selected image model. /image is also available.')
    context.p('Output: 1024 × 1024 PNG, draft quality. Claude receives the description, not the image pixels.')
    context.h4('Temperature')
    context.input(type='number', id='chat-temperature', aria_label='Temperature', disabled=True,
                  placeholder='Unavailable', title='The current Anthropic API does not accept temperature.')
    context.p('Unavailable in the current Anthropic API.')
    context.p('The chat waits for the complete answer. History lasts for this page only.')

    ui.composer.top.set_attr(height='^.notice:={} ? "26px" : "2px"')
    ui.composer.top.div('^.notice', role='status', padding='6px 16px', hidden='^.notice:=!{}')
    ui.composer.bottom.set_attr(height='44px')
    tools = ui.toolbar
    settings = tools.formlet(columns=3, lbl_position='L', flex_shrink=0)
    choice = settings.select(lbl='Chat', value='^.settings.model', id='chat-model', aria_label='Chat model', disabled='^.pending')
    for model, info in models.items():
        choice.option(info['name'], value=model)
    images = settings.select(lbl='Image', value='^.settings.imageModel', id='image-model', aria_label='Image model', disabled='^.pending')
    for model, name in image_models.items():
        images.option(name, value=model)
    effort = settings.select(lbl='Effort', value='^.settings.effort', id='chat-effort', aria_label='Effort', disabled='^.pending')
    effort.option('Auto', value='default')
    for level in EFFORTS:
        supported = json.dumps([key for key, info in models.items() if level in info['efforts']])
        effort.option(level, value=level, disabled=f'^.settings.model:=!{supported}.includes({{}})')

    tools.button(icon='cancel', aria_label='Clear draft', title='Clear draft', class_='button--quiet', disabled='^.pending').dataController(func='clearDraft')
    return frame
