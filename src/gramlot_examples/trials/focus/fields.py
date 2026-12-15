"""Editable fields and commands for the keyboard focus gallery."""


def _specimen(page, title, path, *, hint=None, **settings):
    section = page.section(class_='specimen', datapath=path, **settings)
    section.h2(title)
    if hint:
        section.p(hint)
    return section


def _field_group(page, title, path, **settings):
    section = _specimen(page, title, path, **settings)
    return section.formlet(col_min_width='14rem', lbl_position='TL')


def fields(page):
    text = _field_group(page, 'Text and numbers', '.fields.text')
    text.textbox(lbl='Title', value='^.title', default='Reading list')
    text.passwordbox(lbl='Password', value='^.password', placeholder='Enter a password')
    text.textBoxArea(lbl='Notes', value='^.notes', rows=2)
    text.numberTextBox(lbl='Copies', value='^.copies', dtype='L', default=3)
    text.numberTextBox(lbl='Distance', value='^.distance', dtype='R', default=1.5)
    text.numberTextBox(lbl='Price', value='^.price', dtype='N')

    pickers = _field_group(page, 'Date, time and colour', '.fields.pickers')
    pickers.dateTextBox(lbl='Date', value='^.date')
    pickers.timeTextBox(lbl='Time', value='^.time')
    pickers.colorpicker(lbl='Colour', value='^.colour', default='#397ca3')
    pickers.dateCalendar(lbl='Calendar', value='^.date')

    sliders = _field_group(page, 'Sliders', '.fields.sliders')
    sliders.horizontalSlider(lbl='Horizontal level', value='^.level', min=0, max=10, step=1, default=5)
    sliders.verticalSlider(lbl='Vertical level', value='^.level', min=0, max=10, step=1)

    choices = _field_group(page, 'Checks and choices', '.fields.choices')
    sizes = 'S:Small,M:Medium,L:Large'
    choices.checkbox(label='Include notes', value='^.notes', default=True)
    choices.checkbox(label='Show hints', mode='switch', value='^.hints', default=False)
    choices.radioButton(label='Portrait', group='focus-orientation', value='^.portrait', default=True)
    choices.radioButton(label='Landscape', group='focus-orientation', value='^.landscape')
    choices.radioButtonText(lbl='Page size', value='^.size', values=sizes, default='M')
    choices.checkBoxText(lbl='Available sizes', value='^.sizes', values=sizes, default='S,M')
    choices.checkBoxText(lbl='Choose sizes', value='^.sizes', values=sizes, popup=True)
    choices.filteringSelect(lbl='Choose a size', value='^.size', values=sizes)
    choices.comboBox(lbl='Font family', value='^.font', values='Serif,Sans,Mono', default='Serif')
    choices.callbackSelect(lbl='Paper finish', value='^.finish', callback='searchFinishes', default='matte')
    choices.dbSelect(lbl='Choose a state', value='^.state', table='invc.state', caption_field='name')
    choices.dbComboBox(lbl='State or free text', value='^.stateText', table='invc.state', caption_field='name')

    states = _field_group(page, 'Field states', '.fields.states', form=True,
                      hint='Type an incomplete address in Email and press Tab to see the validation message.')
    states.textbox(lbl='Read only', value='^.locked', default='Published', readonly=True)
    states.textbox(lbl='Disabled', value='^.inactive', default='Archived', disabled=True)
    states.textbox(lbl='Email', value='^.email', validate_email=True, validate_email_iswarning=False,
                  validate_email_error='Enter a complete email address.')
    states.checkbox(label='Disabled check', value='^.checked', default=True, disabled=True)
    states.editingStatus()

    actions = _specimen(page, 'Buttons', '.fields.buttons')
    bar = actions.menu(presentation='bar', aria_label='Document actions')
    group = bar.menuline(group=True)
    group.button('Preview', fire_preview='.command')
    group.toggleButton('Pin', value='^.pinned', default=False)
    group.button('Unavailable', disabled=True)
    dropdown = bar.menuline(group=True).dropDownButton('Export', fire_text='.command')
    menu = dropdown.menu()
    menu.menuline(caption='Export text', code='text', fire_text='.command')
    menu.menuline(caption='Export PDF', code='pdf', fire_pdf='.command')
    menu.menuline(caption='Export image', code='image', disabled=True)

    html = _specimen(page, 'Native HTML controls', '.fields.native')
    html.a('Jump to file picker', href='#focus-native-file')
    native = html.formlet(col_min_width='14rem', lbl_position='TL')
    for kind, caption in (
        ('text', 'Text'), ('search', 'Search'), ('password', 'Password'), ('email', 'Email'),
        ('url', 'URL'), ('tel', 'Telephone'), ('number', 'Number'), ('date', 'Date'),
        ('time', 'Time'), ('datetime-local', 'Local date and time'), ('month', 'Month'),
        ('week', 'Week'), ('color', 'Colour'), ('range', 'Range'), ('file', 'File'),
        ('checkbox', 'Checkbox'),
    ):
        native.input(type=kind, id=f'focus-native-{kind}', lbl=caption)
    for code, caption in (('portrait', 'Portrait'), ('landscape', 'Landscape')):
        native.input(type='radio', name='focus-native-orientation', value=code,
                     id=f'focus-native-{code}', lbl=caption)
    options = native.select(id='focus-native-select', lbl='Size')
    options.option('Small', value='S')
    options.option('Large', value='L')
    native.textarea(id='focus-native-notes', lbl='Notes', rows=2)
    native.html_button('Native button', type='button')
    details = native.details()
    details.summary('Disclosure')
    details.p('The disclosure is open.')
