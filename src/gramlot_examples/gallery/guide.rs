use gramlot_rust_server::{
    kw,
    recipe::{AttrValue, El, Pane},
};
use serde_json::Value;
use std::sync::OnceLock;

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
fn link(pane: &mut impl Pane, label: &str, url: &str) {
    pane.a(kw! {href:url, padding:"5px 8px"}).set_text(label);
}
fn links(pane: &mut impl Pane, variants: &[Value]) {
    let mut bar = pane.div(kw! {display:"flex",flex_wrap:"wrap",gap:"6px"});
    for variant in variants {
        link(&mut bar, title(variant), variant["url"].as_str().unwrap());
    }
}

pub fn index(index: &'static str, path: &str) -> Vec<El> {
    let mut page = Vec::new();
    let mut main=page.main(kw!{padding:"1rem",max_width:"75rem",margin:"auto",overflow:"auto",height:"100%",box_sizing:"border-box"});
    let revision = sections(index)[0]["revision"].as_str().unwrap_or("unversioned");
    main.h1(kw! {}).set_text(format!("Gramlot Gallery · Rust · {revision}"));
    let mut nav = main.div(kw! {display:"flex",flex_wrap:"wrap"});
    let mut choices = Vec::new();
    for section in sections(index) {
        link(
            &mut nav,
            title(section),
            &format!("/{}/", section["mount"].as_str().unwrap()),
        );
        for group in items(section, "groups") {
            for entry in items(group, "pages") {
                for v in items(entry, "variants") {
                    choices.push(format!(
                        "{}:{} · {} · {} · {}",
                        v["url"].as_str().unwrap(),
                        title(entry),
                        title(v),
                        v["key"].as_str().unwrap(),
                        title(section)
                    ));
                }
            }
        }
    }
    main.filteringSelect(kw!{lbl:"Search",value:"^guide.link",values:choices.join("\n"),separator:"\n",variant:"search",width:"min(80vw,32rem)"});
    main.dataController(kw! {script:"if (url) window.location.assign(url)",url:"^guide.link"});
    for section in sections(index) {
        let home = format!("/{}/", section["mount"].as_str().unwrap());
        if !path.starts_with(&home) && !(path == "/" && home == "/gallery/") {
            continue;
        }
        main.h2(kw! {})
            .set_text(format!("{} · Overview", title(section)));
        main.p(kw! {}).set_text(section["intro"].as_str().unwrap());
        main.p(kw!{}).set_text("Choose a group, then a variant. Each example includes its source code and any available data.");
        if home == "/examples_gallery/" {
            link(
                &mut main,
                "Gramlot Studio",
                "https://github.com/gramlot-org/gramlot-studio",
            );
        }
        let mut list=main.div(kw!{display:"grid",grid_template_columns:"repeat(auto-fit,minmax(min(100%,19rem),1fr))",gap:"1rem"});
        for group in items(section, "groups") {
            let url = format!("{}guide/{}", home, group["key"].as_str().unwrap());
            if path != home && path != "/" && path != url {
                continue;
            }
            let mut card=list.section(kw!{padding:"1rem",background:"var(--gramlot-surface-subtle)",border_radius:"0.6rem"});
            link(&mut card, &format!("{} · Overview", title(group)), &url);
            card.p(kw! {}).set_text(group["intro"].as_str().unwrap());
            if path != url {
                continue;
            }
            if group["key"] == "grid" {
                link(
                    &mut card,
                    "Charts · From grid to snapshots",
                    "/gallery/pages/05-charts/05-snapshots",
                );
            }
            for entry in items(group, "pages") {
                card.h3(kw! {}).set_text(format!(
                    "{}{}",
                    title(entry),
                    if entry["server"] == true {
                        " · Server"
                    } else {
                        ""
                    }
                ));
                links(&mut card, items(entry, "variants"));
            }
        }
    }
    page
}

pub fn lesson(
    index: &'static str,
    path: &str,
    data: Option<&str>,
    nodes: Vec<El>,
    files: &[(&str, &str)],
) -> Vec<El> {
    let mut page = Vec::new();
    if let Some(text) = data {
        let bag = gramlot_rust_server::bag::read_bag(text.trim()).expect("validated lesson data");
        for n in bag.nodes() {
            let value = match &n.value {
                genro_bag::Value::Bag(b) => AttrValue::try_from(b.clone()).unwrap(),
                v => AttrValue::from(gramlot_rust_server::bag::encode_field(v).unwrap()),
            };
            page.dataSetter(kw! {destination_path:n.label.as_str(),value:value});
        }
    }
    if files.is_empty() {
        page.extend(nodes);
        return page;
    }
    let mut body = page.div(kw! {display:"flex",flex_direction:"column",height:"100dvh"});
    let mut heading = "";
    let mut summary = "";
    let mut offline = None;
    for section in sections(index) {
        for group in items(section, "groups") {
            for entry in items(group, "pages") {
                let variants = items(entry, "variants");
                if let Some(active) = variants.iter().find(|v| v["url"] == path) {
                    heading = title(active);
                    offline = active["offline"].as_object();
                    summary = active["description"].as_str().unwrap_or_default();
                    let mut bar = body.div(
                        kw! {display:"flex",flex_wrap:"wrap",align_items:"center",padding:"6px"},
                    );
                    link(&mut bar, "Gramlot · Rust", "/");
                    link(
                        &mut bar,
                        title(group),
                        &format!(
                            "/{}/guide/{}",
                            section["mount"].as_str().unwrap(),
                            group["key"].as_str().unwrap()
                        ),
                    );
                    if title(entry) != heading && variants.len() > 1 {
                        bar.strong(kw! {}).set_text(title(entry));
                    }
                    if variants.len() > 1 {
                        links(&mut body, variants);
                    }
                }
            }
        }
    }
    let mut header = body.header(kw! {class:"gallery-lesson-header",display:"flex",flex_wrap:"wrap",align_items:"center",
        gap:"0.65rem 1rem",padding:"0.8rem 1rem",background:"var(--gramlot-surface-subtle)",border_bottom:"1px solid var(--gramlot-border)"});
    let mut text = header.div(kw! {flex:"1 1 27rem",min_width:0,overflow_wrap:"anywhere"});
    text.h2(kw! {margin:"0 0 0.3rem",font_size:"1.15rem",line_height:"1.3"}).set_text(heading);
    text.p(kw! {margin:"0",line_height:"1.45",max_width:"85ch"}).set_text(summary);
    let mut actions = header.div(kw! {class:"gallery-lesson-actions",display:"flex",align_items:"center",
        flex_wrap:"wrap",gap:"0.25rem",padding:"0.25rem",
        style:"--gramlot-button-padding:2px 4px;--gramlot-button-gap:0.2em",background:"var(--gramlot-color-bg-container)",
        border:"1px solid var(--gramlot-border)",border_radius:"0.5rem",font_size:"0.9rem"});
    actions.a(kw! {id:"gallery-direct-link",href:path,target:"_blank",rel:"noopener",hidden:true});
    actions.button(kw! {icon:"link",title:"Open this variant in a new tab",action:"document.getElementById('gallery-direct-link').click()"})
        .set_text("Direct link");
    if let Some(data) = offline {
        let file = format!("{}.html", data["stem"].as_str().unwrap());
        let url = format!("/serverless/{file}");
        actions.a(kw! {id:"gallery-offline-file",href:url.as_str(),download:file.as_str(),hidden:true});
        actions.button(kw! {icon:"download",title:"Download the serverless example for offline use",
            action:"document.getElementById('gallery-offline-file').click()"})
            .set_text("Download HTML");
    }
    actions.button(kw! {icon:"cursor",aria_label:"Inspector",title:"Open Inspector",action:"gramlot.dev.openInspector()"})
        .set_text("Inspector");
    let mut tabs = body.tabContainer(kw! {tabMode:"underline",flex:1,min_height:0});
    let mut example =
        tabs.contentPane(kw! {title:"Example",pageName:"example",overflow:"auto",height:"100%"});
    for child in nodes {
        example.append_element(child);
    }
    let markdown = files
        .iter()
        .find(|(ext, _)| *ext == ".md")
        .map_or("", |v| v.1)
        .trim();
    let mut detail = markdown
        .strip_prefix(&format!("# {heading}\n"))
        .unwrap_or(markdown)
        .trim();
    for prefix in ["**Try this:** ", ""] {
        detail = detail
            .strip_prefix(&format!("{prefix}{summary}"))
            .unwrap_or(detail)
            .trim();
    }
    tabs.contentPane(
        kw! {title:"Description",pageName:"explanation",overflow:"auto",height:"100%"},
    )
    .pre(kw! {padding:"1rem",white_space:"pre-wrap"})
    .set_text(if detail.is_empty() {
        "Open Code to compare the source with the result in Example."
    } else {
        detail
    });
    let mut code = tabs.contentPane(kw! {title:"Code",pageName:"code",height:"100%"});
    let mut sources = code.tabContainer(kw! {tabMode:"underline",height:"100%"});
    for &(ext, content) in files {
        let label = match ext {
            ".rs" => "Rust",
            ".py" => "Python",
            ".js" => "JavaScript",
            "_data.tytx" => "Data",
            ".md" => continue,
            "_aux.js" => "Logic",
            _ => "CSS",
        };
        sources
            .contentPane(kw! {title:label,pageName:label,overflow:"auto",height:"100%"})
            .pre(kw! {padding:"1rem",white_space:"pre-wrap"})
            .set_text(content);
    }
    if let Some(data) = offline {
        let stem = data["stem"].as_str().unwrap();
        let mut pane = sources.contentPane(kw! {title:"Serverless",pageName:"serverless",overflow:"auto",padding:"12px",height:"100%"});
        pane.button(kw! {margin_right:"0.5rem",action:"document.getElementById('gallery-offline-file').click()"})
            .set_text("Download serverless example");
        let source = format!("{stem}.grmlt");
        let url = format!("/serverless/{source}");
        pane.a(kw! {href:url.as_str(),download:source.as_str()}).set_text("Download .grmlt");
        pane.p(kw! {}).set_text(
            "Open the HTML file offline. The .grmlt file contains editable Source for Gramlot.",
        );
        pane.pre(kw! {white_space:"pre-wrap",overflow_wrap:"anywhere",user_select:"text"})
            .set_text(data["text"].as_str().unwrap());
    }
    page
}
