/** Shared presentation for JavaScript and Rust hosts. Language order stays the same on each host.
 * The three languages are alternatives. The shared entries Logic and CSS sit at the end of the tab bar,
 * with a green link icon and a green caption. */
export function renderLessonCode(parent, example, running) {
    const key = example.key;
    const stem = example.folder?.split('/').at(-1) ?? key;
    const nativeFiles = [{name:stem + (running === 'Rust' ? '.rs' : '.js'), language:running, content:example.source}];
    for (const file of example.sourceFiles ?? []) nativeFiles.push({language:running, ...file});

    const versions = example.otherSources ?? [];
    const sources = new Map(versions.filter(version => !version.shared).map(version => [version.language, version.files]));
    if (nativeFiles[0].content != null) sources.set(running, nativeFiles);
    const selected = sources.has(running) ? running : sources.keys().next().value;
    for (const language of ['Python', 'JavaScript', 'Rust']) {
        const files = sources.get(language);
        if (!files) continue;
        const active = language === selected;
        const pane = parent.contentPane({title:language, pageName:language.toLowerCase(),
            ...(active ? {id:`code-panel-${key}`} : {})});
        const body = pane.div({display:'flex', flex_direction:'column', height:'100%', min_height:0, min_width:0});
        if (sources.has(running) && !active) body.p('Running in ' + running, {class:'gallery-source-runtime'});
        const tabs = files.length > 1 ? body.tabContainer({tabMode:'underline', flex:1, min_height:0,
            class:'gallery-source-files', ...(active ? {id:`code-files-${key}`} : {})}) : null;
        for (const [index, file] of files.entries()) {
            const owner = tabs ? tabs.contentPane({title:file.name, pageName:`file${index}`}) : body;
            const id = active && index === 0 ? {id:`code-${key}`} : {};
            if (language === running && index === 0) {
                const editor = owner.div({display:'flex', flex_direction:'column', height:'100%', min_height:0, min_width:0});
                editor.div('Read only: remote editing is disabled.', {role:'status', padding:'6px', white_space:'pre-wrap',
                    flex_shrink:0, id:`code-status-${key}`});
                editor.codeMirror({...id, value:file.content, language:running === 'Rust' ? 'gramlot-rs' : 'gramlot-js', readonly:true,
                    fontSize:12, fontFamily:'var(--gramlot-font-code)', height:'100%', box_height:'100%', box_min_height:0, box_min_width:0, box_flex:1, box_padding:'3px'});
            } else {
                owner.pre({tabindex:0}).code(file.content, {...id, class:'language-' + file.language.toLowerCase()});
            }
        }
    }
    for (const version of versions.filter(version => version.shared)) {
        const [file] = version.files;
        parent.contentPane({title:version.language, pageName:version.language.toLowerCase(), icon:'link',
            icon_color:'var(--gramlot-success)', caption_color:'var(--gramlot-success)', tab_align:'end'})
            .pre({tabindex:0}).code(file.content, {class:'language-' + file.language.toLowerCase()});
    }
}
