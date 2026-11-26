import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const workspace = root.main({class: 'example-page stack', datapath: 'workspace'});
        workspace.p('Write a draft, then drag the Draft title below the strip. ' +
                    'Close the floating window to dock it again.');
        workspace.horizontalSlider({lbl: 'Unread messages', value: '^.unread', default: 3,
                                    min: 0, max: 9, step: 1, live: true, width: '12rem'});

        const tabs = workspace.tabContainer({tabMode: 'tabBar', width: '100%', max_width: '26rem',
                                             height: '16rem', border: '1px solid var(--gramlot-border-control)'});
        const draft = tabs.contentPane({pageName: 'draft', title: 'Draft', detachable: true, padding: '12px'});
        draft.textBoxArea({lbl: 'Draft message', value: '^.draft', live: true, rows: 4, width: '100%'});
        const inbox = tabs.contentPane({pageName: 'inbox', title: 'Inbox', badge: '^.unread', padding: '12px'});
        inbox.p('Move the slider to change the unread count on this tab.');
        for (const [name, title] of [['notes', 'Notes'], ['tasks', 'Tasks'],
                                     ['calendar', 'Calendar'], ['archive', 'Archive']]) {
            const panel = tabs.contentPane({pageName: name, title, closable: true, padding: '12px'});
            panel.p(`Close ${title} to make more room in the strip.`);
        }
    }
}
