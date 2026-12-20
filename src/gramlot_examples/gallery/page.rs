// Native preview pages selected from the shared catalog at build time.
use gramlot_rust_server::{kw, recipe::Pane, Endpoint, Page, Source, Wrapper};

// A lesson may declare SOURCES alongside its main function.
const PAGE_STORE: Option<gramlot_rust_server::page_store::Factory> = None;
const UPLOADS: &[gramlot_rust_server::upload::Upload] = &[];
const ENDPOINTS: &[Endpoint] = &[];
const SOURCES: &[Source] = &[];

macro_rules! guide_page {
    ($url:literal, $title:literal) => {
        (
            Page {
                path: $url,
                title: $title.into(),
                data: None,
                sources: &[],
                endpoints: &[],
                uploads: &[],
                main: || guide::index(INDEX, $url),
            },
            None,
            &[] as &[Wrapper],
        )
    };
}

macro_rules! lesson {
    ($url:literal, $title:literal, $file:literal, $data:expr, $wrap:literal) => {{
        mod example {
            include!($file);
        }
        use example::*;
        (
            Page {
                path: $url,
                title: $title.into(),
                data: None,
                sources: SOURCES,
                endpoints: ENDPOINTS,
                uploads: UPLOADS,
                main: || {
                    let children = main();
                    let nodes = if $wrap {
                        let mut roots = Vec::new();
                        let mut content = roots.main(kw! { class: "example-page stack" });
                        for child in children {
                            content.append_element(child);
                        }
                        roots
                    } else {
                        children
                    };
                    nodes
                },
            },
            PAGE_STORE,
            &[
                Wrapper {
                    name: "data",
                    build: |nodes| guide::data($data, nodes),
                },
                Wrapper {
                    name: "gallery",
                    build: |nodes| guide::lesson(INDEX, $url, nodes, files($url)),
                },
            ] as &[Wrapper],
        )
    }};
}

pub fn pages() -> Vec<(
    Page,
    Option<gramlot_rust_server::page_store::Factory>,
    &'static [Wrapper],
)> {
    let mut routes: Vec<(
        Page,
        Option<gramlot_rust_server::page_store::Factory>,
        &'static [Wrapper],
    )> = include!(env!("GRAMLOT_GALLERY_ROUTES"));
    if std::env::var("ASQUEEL_PG_DSN")
        .unwrap_or_default()
        .is_empty()
    {
        routes.retain(|(page, _, _)| {
            !page.path.starts_with("/database_gallery/")
                && !page.path.starts_with("/asqueel_gallery/")
        });
    }
    routes
}
