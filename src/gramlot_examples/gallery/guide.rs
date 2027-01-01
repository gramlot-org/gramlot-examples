use gramlot_rust_server::{
    bag::{Bag, BagNode},
    kw,
    multi_frame::{Frame, IndexPage, MultiFramePage},
    recipe::{AttrValue, Child, El, Pane},
};
use serde_json::Value;
use std::sync::OnceLock;

fn live_keys() -> String {
    std::env::var("GRAMLOT_EDITORIAL_KEYS").ok().filter(|s| !s.is_empty())
        .or_else(|| std::env::var("GRAMLOT_LIVE_LESSONS").ok()).unwrap_or_default()
}

fn editorial() -> bool {
    std::env::var("GRAMLOT_EDITORIAL_KEYS").is_ok_and(|s| !s.is_empty())
}

fn sections(index: &'static str) -> &'static [Value] {
    static DATA: OnceLock<Vec<Value>> = OnceLock::new();
    DATA.get_or_init(|| {
        let mut sections: Vec<Value> = serde_json::from_str(index).expect("guide manifest");
        if std::env::var("ASQUEEL_PG_DSN")
            .unwrap_or_default()
            .is_empty()
        {
            sections
                .retain(|s| s["mount"] != "database_gallery" && s["mount"] != "asqueel_gallery");
            for section in &mut sections {
                section["groups"]
                    .as_array_mut()
                    .unwrap()
                    .retain_mut(|group| {
                        let pages = group["pages"].as_array_mut().unwrap();
                        pages.retain_mut(|page| {
                            let variants = page["variants"].as_array_mut().unwrap();
                            variants.retain(|v| v["requiresDb"] != true);
                            !variants.is_empty()
                        });
                        !pages.is_empty()
                    });
            }
        }
        sections
    })
}
fn items<'a>(node: &'a Value, name: &str) -> &'a [Value] {
    node[name].as_array().unwrap()
}
fn title(node: &Value) -> &str {
    node["title"].as_str().unwrap()
}
fn lesson_url(path: &str) -> String {
    format!("{path}?wrapper=data,gallery")
}
fn settings(parent: &mut Child<'_>) {
    let mut fields = parent.formlet(kw! {columns:1,lbl_position:"L"});
    fields.filteringSelect(
        kw! {validate_notnull:true,lbl:"Touch mode",id:"gallery-touch-mode",
        value:"^_gramlot.settings.touchMode",default:"auto",values:"auto:Automatic,on:On,off:Off"},
    );
}

fn language_selector(bar: &mut Child<'_>, index: &'static str) {
    let mut line = bar.menuline(kw!{icon:"globe",caption:"^_gramlot.language",
        aria_label:"Language",labelPosition:"beside"});
    let mut choices = line.menu(kw!{});
    choices.dataController(kw!{func:"gramlot.languageSelector.mount",_onBuilt:true});
    for language in items(&sections(index)[0], "languages") {
        let code = language[0].as_str().unwrap();
        choices.menuline(kw!{caption:language[1].as_str().unwrap(),
            checked:format!("^_gramlot.language:={{}}=='{code}'"),
            action:"gramlot.languageSelector.choose",parameters:serde_json::json!({"code":code})});
    }
}

fn home(index: &'static str) -> Vec<El> {
    let catalog = sections(index);
    let urls: Vec<_> = catalog
        .iter()
        .map(|s| format!("/{}/", s["mount"].as_str().unwrap()))
        .collect();
    let frames: Vec<_> = catalog
        .iter()
        .zip(&urls)
        .map(|(s, url)| Frame {
            caption: s["caption"].as_str().unwrap(),
            url,
            icon: match s["mount"].as_str().unwrap() {
                "gallery" => "home",
                "chart_gallery" => "chart",
                "advanced_gallery" => "code",
                "examples_gallery" => "layers",
                _ => "database",
            },
        })
        .collect();
    MultiFramePage::new(&frames,"gallery","Gallery").build(|top|{
        let mut header=top.header(kw!{datapath:"multiframe",display:"flex",align_items:"center",gap:"6px",
            padding:"1px 10px",min_width:0,class:"gramlot-index-header"});
        // Rust expands a menu directly. Named Page slots are available in Python and JS.
        let mut menu=header.menu(kw!{id:"multiframe-menubar",presentation:"bar",aria_label:"Gallery",
            icon_size:20,labelPosition:"tooltip"});
        let mut brand=menu.menuline(kw!{group:true,id:"gallery-brand"});
        brand.img(kw!{src:catalog[0]["logo"].as_str().unwrap(),alt:"",width:"40px",height:"40px",flex_shrink:0});
        brand.span(kw!{id:"gallery-title",class:"gallery-title",font_weight:700,white_space:"nowrap"}).set_text("Gallery Rust –");
        let mut selector=menu.menuline(kw!{id:"gallery-sections",caption:"^.activeCaption"});
        let mut choices=selector.menu(kw!{});
        for (i, frame) in frames.iter().enumerate() {
            let code = format!("frame_{i}");
            choices.menuline(kw!{id:format!("multiframe-{code}"),caption:frame.caption,icon:frame.icon,
                checked:format!("^.selected.{code}"),action:"gramlot.frameManager.open",
                parameters:serde_json::json!({"frame":code})});
        }
        menu.spacer(kw!{flex:1});
        let mut search=menu.menuline(kw!{group:true,id:"gallery-search-group"});
        search.callbackSelect(kw!{id:"gallery-search",variant:"search",value:"^.searchChoice",callback:"searchGalleries",
            placeholder:"Search all galleries",aria_label:"Search all galleries",
            width:"var(--gallery-search-width, clamp(12rem, 32vw, 22rem))",
            style:"--gramlot-field-radius:var(--gramlot-comp-search-bar-container-shape)"});
        language_selector(&mut menu, index);
        menu.menuline(kw!{id:"multiframe-settings-button",tooltip:"Settings",icon:"settings",
            checked:"^.settingsOpen",action:"gramlot.frameManager.toggleSettings"});
    },|pane,targets|{
        let mut choices=Vec::new();
        for (i,section) in catalog.iter().enumerate(){
            let code=format!("frame_{i}");
            let mount=section["mount"].as_str().unwrap();
            let mark=|text:&str| format!("{text}::[en]");
            let mut add=|url:String,label:&str,trail:&[String],lesson:Option<(&str,&str,&str)>|{
                let mut row=BagNode::new(format!("r{}",choices.len()),Value::String(mark(label)))
                    .attr("key",format!("{code}|{url}")).attr("trail",serde_json::json!(trail));
                if let Some((key,description,tags))=lesson {
                    row=row.attr("code",key).attr("description",mark(description)).attr("tags",tags);
                }
                choices.push(row);
            };
            let section_label = if section.get("titleContext").is_some() {
                frames[i].caption.to_owned()
            } else {
                mark(title(section))
            };
            add(format!("#{mount}"),"Overview",std::slice::from_ref(&section_label),None);
            for group in items(section,"groups"){
                let trail=[section_label.clone(),mark(title(group))];
                add(format!("#{mount}-{}",group["key"].as_str().unwrap()),"Overview",&trail,None);
                for entry in items(group,"pages"){
                    for v in items(entry,"variants"){
                        add(lesson_url(v["url"].as_str().unwrap()),title(v),&trail,
                            Some((v["key"].as_str().unwrap(),title(entry),v["tags"].as_str().unwrap())));
                    }
                }
            }
            pane.dataController(kw!{func:"openSearchResult",choice:"^.searchChoice",frame:code.as_str(),
                ready:format!("^.ready.{code}"),target:targets[i].node_attr()});
        }
        let search:Bag=choices.into_iter().collect();
        pane.dataSetter(kw!{destination_path:".searchIndex",value:search});
    },|parent|{
        settings(parent);
        parent.dataController(kw!{func:"setupGalleryBars",_onStart:true,
            liveKeys:live_keys(),approvedOnly:editorial()});
    })
}

pub fn index(index: &'static str, path: &str) -> Vec<El> {
    if path == "/" {
        return home(index);
    }
    let section = sections(index)
        .iter()
        .find(|s| s["mount"] == path.trim_matches('/'))
        .expect("registered gallery index");
    let tree = if std::env::var("ASQUEEL_PG_DSN")
        .unwrap_or_default()
        .is_empty()
    {
        section["localNavigation"].as_str()
    } else {
        None
    }
    .unwrap_or_else(|| section["navigation"].as_str().unwrap());
    let bag = gramlot_rust_server::bag::read_bag(tree).expect("generated gallery navigation");
    let navigation = AttrValue::try_from(bag).expect("native gallery navigation");
    IndexPage::new(navigation, "gallery", "Gallery").build(
        |pane| {
            let mut tools = pane.menu(kw! {presentation:"bar",aria_label:"Gallery tools",
                hidden:"^index.standalone:=!{}"});
            language_selector(&mut tools, index);
            tools.menuline(
                kw! {id:"index-settings-button",tooltip:"Settings",icon:"settings",
                checked:"^.settingsOpen",action:"gramlot_index.indexToggleSettings"},
            );
        },
        |shell, tree| {
            shell.dataController(kw! {func:"gramlot.gallery_index.mountGuide",_onStart:true,
                liveKeys:live_keys(),approvedOnly:editorial()});
            shell.dataController(
                kw! {func:"gramlot.gallery_index.closePhoneDrawer",active:"^.active",_onStart:true},
            );
            shell.dataController(
                kw! {func:"gramlot.gallery_index.openLesson",subscribe_galleryOpen:true,
                navigation:"=.navigation",tree:tree.node_attr()},
            );
        },
        settings,
    )
}

pub fn data(data: Option<&str>, nodes: Vec<El>) -> Vec<El> {
    let mut page = Vec::new();
    if let Some(text) = data {
        let bag = gramlot_rust_server::bag::read_bag(text.trim()).expect("validated lesson data");
        for n in bag.nodes() {
            let value = AttrValue::from(n.value.clone());
            page.dataSetter(kw! {destination_path:n.label.as_str(),value:value});
        }
    }
    page.extend(nodes);
    page
}

pub fn lesson(index: &'static str, path: &str, nodes: Vec<El>, files: &[(&str, &str)]) -> Vec<El> {
    let mut page = Vec::new();
    if files.is_empty() {
        page.extend(nodes);
        return page;
    }
    let mut body = page.div(kw! {display:"flex",flex_direction:"column",height:"100dvh"});
    let mut heading = "";
    let mut variant_title = "";
    let mut summary = "";
    let mut offline = None;
    let mut key = "";
    for section in sections(index) {
        for group in items(section, "groups") {
            for entry in items(group, "pages") {
                let variants = items(entry, "variants");
                if let Some(active) = variants.iter().find(|v| v["url"] == path) {
                    heading = title(entry);
                    variant_title = title(active);
                    offline = active["offline"].as_object();
                    summary = active["description"].as_str().unwrap_or_default();
                    key = active["key"].as_str().unwrap();
                }
            }
        }
    }
    let bundle = editorial() && live_keys() == "*";
    let live = !key.is_empty() && (bundle || live_keys().split(',').any(|item| item == key));
    if live {
        if editorial() {
            body.dataSetter(kw! {destination_path:"_gramlot.gallery.editorialBundle",value:bundle});
            body.dataSetter(kw! {destination_path:"_gramlot.gallery.approvedOnly",value:true});
        } else {
            offline = None;
        }
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.heading",value:heading});
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.variantTitle",value:variant_title});
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.liveKey",value:key});
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.liveHost",value:"rust"});
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.summary",value:summary});
    }
    body.dataSetter(kw!{destination_path:"_gramlot.gallery.panel",value:"example"});
    body.dataController(kw! {script:"gramlot.gallery_view?.mount()",
        _init:true});
    let mut header = body.header(
        kw! {datapath:"_gramlot.gallery",class:"gallery-lesson-header",border_bottom:"1px solid var(--gramlot-border)"},
    );
    let mut bar = header.div(
        kw! {role:"toolbar",aria_label:"Lesson",display:"flex",align_items:"center",
        flex_wrap:"wrap",gap:"0.35rem 0.75rem",padding:"6px 0.75rem"},
    );
    bar.h2(kw! {title:if live { "^.variantTitle".to_owned() } else { format!("{variant_title}::[en]") },margin:"0",font_size:"1.08rem",line_height:"1.3",overflow_wrap:"anywhere"}).set_text(if live { "^.heading".to_owned() } else { format!("{heading}::[en]") });
    let mut actions = bar.div(
        kw! {class:"gallery-lesson-actions",display:"flex",align_items:"center",
        gap:"0.25rem",margin_left:"auto",style:"--gramlot-button-padding:4px"},
    );
    actions.a(kw! {id:"gallery-direct-link",href:lesson_url(path).as_str(),target:"_blank",rel:"noopener",hidden:true});
    actions.button(
        kw! {icon:"link",aria_label:"Direct link",title:"Open this variant in a new tab",
        action:"document.getElementById('gallery-direct-link').click()"},
    );
    actions.button(kw! {icon:"tree",aria_label:"Inspector",title:"Open Inspector",action:"this.SET('.panel', 'example'); gramlot.dev.openInspector()"});
    if let Some(data) = offline {
        let file = format!("{}.html", data["stem"].as_str().unwrap());
        let url = format!("/serverless/{file}");
        actions.a(kw! {id:"gallery-offline-file",href:url.as_str(),download:format!("{key}.html"),hidden:true});
        actions.button(kw! {icon:"download",aria_label:"Download HTML",title:"Download the serverless example for offline use",
            action:"document.getElementById('gallery-offline-file').click()"});
    }
    header.p(kw! {margin:"0",padding:"0.5rem 0.75rem",line_height:"1.45",background:"var(--gramlot-surface-subtle)",
        border_top:"1px solid var(--gramlot-border)"}).set_text(if live { "^.summary".to_owned() } else { format!("{summary}::[en]") });
    let detail = files
        .iter()
        .find(|(ext, _)| *ext == ".md")
        .map_or("Open Code to compare the source with the result in Example.::[en]", |v| v.1);
    if live {
        body.dataSetter(kw! {destination_path:"_gramlot.gallery.explanation",value:detail.split("::[en").next().unwrap_or(detail)});
    }
    let mut tabs = body.tabContainer(kw! {tabMode:"underline",selectedPage:"^_gramlot.gallery.panel",flex:1,min_height:0});
    let mut example =
        tabs.contentPane(kw! {title:"Example",pageName:"example",overflow:"auto",height:"100%"});
    for child in nodes {
        example.append_element(child);
    }
    tabs.contentPane(
        kw! {title:"Description",pageName:"explanation",overflow:"auto",height:"100%"},
    )
    .pre(kw! {padding:"1rem",white_space:"pre-wrap"})
    .set_text(if live { "^_gramlot.gallery.explanation" } else { detail });
    let mut code = tabs.contentPane(kw! {title:"Code",pageName:"code",height:"100%"});
    let mut sources = code.tabContainer(kw! {id:"gallery-sources",tabMode:"underline",height:"100%",
        selectedPage:"^_gramlot.gallery.sourceLanguage"});
    let assets = &sections(index)[0];
    for &(ext, content) in files {
        let label = match ext {
            ".rs" => "Rust",
            ".py" => "Python",
            ".js" => "JavaScript",
            "_data.tytx" => "Data",
            ".md" => continue,
            "_aux.js" => "Logic",
            ".css" => "CSS",
            filename => filename,
        };
        let icon = assets["sourceIcons"][label.to_ascii_lowercase()].as_str().unwrap_or("");
        sources
            .contentPane(kw! {title:label,pageName:label,icon:icon,icon_size:16,overflow:"auto",height:"100%"})
            .pre(kw! {padding:"1rem",white_space:"pre-wrap"})
            .set_text(content);
    }
    if let Some(data) = offline {
        let stem = data["stem"].as_str().unwrap();
        let mut pane = sources.contentPane(kw! {title:"Serverless",pageName:"serverless",icon:assets["logo"].as_str().unwrap(),icon_size:16,overflow:"auto",padding:"12px",height:"100%"});
        pane.button(kw! {margin_right:"0.5rem",action:"document.getElementById('gallery-offline-file').click()"})
            .set_text("Download serverless example");
        let source = format!("{stem}.grmlt");
        let url = format!("/serverless/{source}");
        pane.a(kw! {href:url.as_str(),download:format!("{key}.grmlt")})
            .set_text("Download .grmlt");
        pane.p(kw! {}).set_text(
            "Open the HTML file offline. The .grmlt file contains editable Source for Gramlot.",
        );
        pane.pre(kw! {white_space:"pre-wrap",overflow_wrap:"anywhere",user_select:"text"})
            .set_text(data["text"].as_str().unwrap());
    }
    page
}
