// Native preview pages selected from the shared catalog at build time.
use gramlot_rust_server::{kw, recipe::Pane, Endpoint, Page, Source};

// A lesson may declare SOURCES alongside its main function.
const PAGE_STORE: Option<gramlot_rust_server::page_store::Factory> = None;
const UPLOADS:&[gramlot_rust_server::upload::Upload]=&[];
const ENDPOINTS: &[Endpoint] = &[];
const SOURCES: &[Source] = &[];

macro_rules! lesson {
    ($url:literal, $title:literal, $file:literal, $data:expr, $wrap:literal) => {{
        mod example {
            include!($file);
        }
        use example::*;
        (Page {
            path: $url,
            title: $title.into(),
            data: $data,
            sources: SOURCES,
            endpoints: ENDPOINTS,
            uploads: UPLOADS,
            main: || {
                let children = main();
                let mut nodes = if $wrap {
                    let mut roots = Vec::new();
                    let mut content = roots.main(kw! { class: "example-page stack" });
                    for child in children {
                        content.append_element(child);
                    }
                    roots
                } else {
                    children
                };
                nodes.script(kw! { src: "/gallery/dist/frame.js" });
                nodes
            },
        }, PAGE_STORE)
    }};
}

pub fn pages() -> Vec<(Page, Option<gramlot_rust_server::page_store::Factory>)> {
    include!(env!("GRAMLOT_GALLERY_ROUTES"))
}
