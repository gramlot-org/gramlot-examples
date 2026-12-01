use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { class: "example-page complete-page", datapath: "event" });
    let mut header = page_div.header(kw! { class: "complete-header" });
    header
        .p(kw! { class: "eyebrow" })
        .set_text("GRAMLOT FIELD NOTES");
    header.h1(kw! { id: "title" }).set_text("^.title");
    header
        .html_label(kw! { r#for: "title-field" })
        .set_text("Event title");
    header.input(kw! { value: "^.title", live: true, id: "title-field" });
    let mut nav = header.nav(kw! { aria_label: "Page sections" });
    for (label, href) in [
        ("Schedule", "#schedule"),
        ("Speakers", "#speakers"),
        ("Map", "#map"),
        ("FAQ", "#faq"),
    ] {
        nav.a(kw! { href: href }).set_text(label);
    }
    let mut html_main = page_div.html_main(kw! { class: "stack" });
    let mut hero =
        html_main.section(kw! { class: "card complete-hero", aria_label: "Illustration" });
    let mut svg = hero.svg(kw! {
        viewBox: "0 0 720 180", role: "img", aria_labelledby: "complete-art-title",
        class: "example-art",
    });
    svg.title(kw! { id: "complete-art-title" })
        .set_text("Three connected steps");
    svg.line(kw! {
        x1: 125, y1: 90, x2: 595, y2: 90, stroke: "var(--gramlot-border)",
        stroke_width: 8,
    });
    let mut g = svg.g(kw! { transform: "translate(125 90)" });
    g.circle(kw! { cx: 0, cy: 0, r: 47, fill: "var(--gramlot-action)" });
    g.text(kw! {
        x: 0, y: 6, text_anchor: "middle", font_size: 15, font_weight: "bold",
        fill: "var(--gramlot-background)",
    })
    .set_text("WRITE");
    let mut g_2 = svg.g(kw! { transform: "translate(360 90)" });
    g_2.circle(kw! { cx: 0, cy: 0, r: 47, fill: "var(--gramlot-warning)" });
    g_2.text(kw! {
        x: 0, y: 6, text_anchor: "middle", font_size: 15, font_weight: "bold",
        fill: "var(--gramlot-background)",
    })
    .set_text("COMPOSE");
    let mut g_3 = svg.g(kw! { transform: "translate(595 90)" });
    g_3.circle(kw! { cx: 0, cy: 0, r: 47, fill: "var(--gramlot-success)" });
    g_3.text(kw! {
        x: 0, y: 6, text_anchor: "middle", font_size: 15, font_weight: "bold",
        fill: "var(--gramlot-background)",
    })
    .set_text("REVIEW");
    hero.p(kw! {}).set_text("^.title");
    let mut schedule = html_main.section(kw! { id: "schedule", class: "stack" });
    schedule.h2(kw! {}).set_text("Schedule");
    let mut div = schedule.div(kw! {});
    div.input(kw! { r#type: "checkbox", value: "^.show.mira", id: "show-mira" });
    div.html_label(kw! { r#for: "show-mira" })
        .set_text("Sessions of Mira");
    div.input(kw! { r#type: "checkbox", value: "^.show.theo", id: "show-theo" });
    div.html_label(kw! { r#for: "show-theo" })
        .set_text("Sessions of Theo");
    let mut table = schedule.table(kw! {});
    table.caption(kw! {}).set_text("Three short sessions");
    let mut thead = table.thead(kw! {});
    let mut tr = thead.tr(kw! {});
    for label in ["Time", "Session", "Speaker", "Focus"] {
        tr.th(kw! { scope: "col" }).set_text(label);
    }
    let mut tbody = table.tbody(kw! {});
    let mut tr_2 = tbody.tr(kw! { visible: "^.show.mira", id: "session-0" });
    tr_2.th(kw! { scope: "row" }).set_text("09:00");
    for label in [
        "A first Source tree",
        "Mira",
        "Describe a page with semantic HTML.",
    ] {
        tr_2.td(kw! {}).set_text(label);
    }
    let mut tr_3 = tbody.tr(kw! { visible: "^.show.theo", id: "session-1" });
    tr_3.th(kw! { scope: "row" }).set_text("10:30");
    for label in [
        "Drawing with SVG",
        "Theo",
        "Build a small scene from SVG shapes.",
    ] {
        tr_3.td(kw! {}).set_text(label);
    }
    let mut tr_4 = tbody.tr(kw! { id: "session-2" });
    tr_4.th(kw! { scope: "row" }).set_text("13:00");
    for label in [
        "Putting it together",
        "Mira & Theo",
        "Compose cards, a schedule and a summary.",
    ] {
        tr_4.td(kw! {}).set_text(label);
    }
    let mut speakers = html_main.section(kw! { id: "speakers", class: "stack" });
    speakers.h2(kw! {}).set_text("Speakers");
    let mut div_2 = speakers.div(kw! { class: "grid complete-grid" });
    let mut article = div_2.article(kw! { class: "card", visible: "^.show.mira" });
    article.h3(kw! {}).set_text("Mira");
    article.p(kw! {}).set_text("Page authoring");
    let mut article_2 = div_2.article(kw! { class: "card", visible: "^.show.theo" });
    article_2.h3(kw! {}).set_text("Theo");
    article_2.p(kw! {}).set_text("SVG composition");
    let mut map = html_main.section(kw! { id: "map", class: "stack" });
    map.h2(kw! {}).set_text("A schematic venue map");
    let mut div_3 = map.div(kw! {});
    div_3.input(
        kw! { r#type: "radio", group: "stop", value: "^.stop.entrance", id: "stop-entrance" },
    );
    div_3
        .html_label(kw! { r#for: "stop-entrance" })
        .set_text("Entrance");
    div_3.input(kw! { r#type: "radio", group: "stop", value: "^.stop.studio", id: "stop-studio" });
    div_3
        .html_label(kw! { r#for: "stop-studio" })
        .set_text("Studio");
    div_3.input(kw! { r#type: "radio", group: "stop", value: "^.stop.hall", id: "stop-hall" });
    div_3
        .html_label(kw! { r#for: "stop-hall" })
        .set_text("Hall");
    let mut figure = map.figure(kw! { class: "card" });
    let mut svg_2 = figure.svg(kw! {
        viewBox: "0 0 600 210", role: "img", aria_labelledby: "venue-title",
        class: "example-art",
    });
    svg_2
        .title(kw! { id: "venue-title" })
        .set_text("Entrance, studio and hall connected by a path");
    svg_2.path(kw! {
        d: "M80 110 H300 V65 H510", fill: "none", stroke: "var(--gramlot-action)",
        stroke_width: 8,
    });
    let mut g_4 = svg_2.g(kw! { transform: "translate(80 110)" });
    g_4.circle(kw! {
        cx: 0, cy: 0, r: 25, fill: "none", stroke: "var(--gramlot-success)",
        stroke_width: 5, visible: "^.stop.entrance", id: "ring-entrance",
    });
    g_4.circle(kw! { cx: 0, cy: 0, r: 15, fill: "var(--gramlot-warning)" });
    g_4.text(kw! { x: 0, y: 45, text_anchor: "middle", font_size: 17, fill: "currentColor" })
        .set_text("Entrance");
    let mut g_5 = svg_2.g(kw! { transform: "translate(300 65)" });
    g_5.circle(kw! {
        cx: 0, cy: 0, r: 25, fill: "none", stroke: "var(--gramlot-success)",
        stroke_width: 5, visible: "^.stop.studio", id: "ring-studio",
    });
    g_5.circle(kw! { cx: 0, cy: 0, r: 15, fill: "var(--gramlot-warning)" });
    g_5.text(kw! { x: 0, y: 45, text_anchor: "middle", font_size: 17, fill: "currentColor" })
        .set_text("Studio");
    let mut g_6 = svg_2.g(kw! { transform: "translate(510 65)" });
    g_6.circle(kw! {
        cx: 0, cy: 0, r: 25, fill: "none", stroke: "var(--gramlot-success)",
        stroke_width: 5, visible: "^.stop.hall", id: "ring-hall",
    });
    g_6.circle(kw! { cx: 0, cy: 0, r: 15, fill: "var(--gramlot-warning)" });
    g_6.text(kw! { x: 0, y: 45, text_anchor: "middle", font_size: 17, fill: "currentColor" })
        .set_text("Hall");
    figure
        .figcaption(kw! {})
        .set_text("The ring marks the stop chosen above the map.");
    let mut faq = html_main.section(kw! { id: "faq", class: "stack" });
    faq.h2(kw! {}).set_text("Frequently asked questions");
    let mut div_4 = faq.div(kw! {});
    div_4.input(kw! { r#type: "checkbox", value: "^.faq_open", id: "faq-open" });
    div_4
        .html_label(kw! { r#for: "faq-open" })
        .set_text("Open all answers");
    let mut details = faq.details(kw! { class: "card", open: "^.faq_open" });
    details.summary(kw! {}).set_text("Do I need a service?");
    details
        .p(kw! {})
        .set_text("This local example has no remote data.");
    let mut details_2 = faq.details(kw! { class: "card", open: "^.faq_open" });
    details_2
        .summary(kw! {})
        .set_text("Is the map interactive?");
    details_2
        .p(kw! {})
        .set_text("The highlighted stop follows the radio buttons above it.");
    let mut footer = page_div.footer(kw! {});
    footer.small(kw! {}).set_text("^.footer");
    page
}
