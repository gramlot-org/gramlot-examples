//! Local, allow-listed manuals available to the Source assistant.
use serde_json::{json, Value as Json};
use sha2::{Digest, Sha256};
use std::{
    env, fs,
    path::{Path, PathBuf},
    sync::OnceLock,
};

struct Manual {
    metadata: Json,
    sections: Vec<Json>,
}
pub struct Documentation {
    topics: Json,
    documents: Vec<Manual>,
}
fn sections(content: &str) -> Result<Vec<Json>, String> {
    let mut sections: Vec<Json> = Vec::new();
    let mut anchors = Vec::new();
    let mut fence = None;
    for line in content.split_inclusive('\n') {
        let stripped = line.trim_start_matches(' ');
        let lead = stripped.as_bytes().first().copied().unwrap_or(0);
        let width = stripped.bytes().take_while(|b| *b == lead).count();
        let marker =
            (line.len() - stripped.len() <= 3 && matches!(lead, b'`' | b'~') && width >= 3)
                .then_some((lead, width));
        if fence.is_none() {
            if let Some(anchor) = line
                .trim()
                .strip_prefix("<a id=\"")
                .and_then(|s| s.strip_suffix("\"></a>"))
            {
                anchors.push(anchor.to_string());
                continue;
            }
            if marker.is_some() {
                fence = marker
            } else {
                let level = line.bytes().take_while(|b| *b == b'#').count();
                if (1..=6).contains(&level) && line.as_bytes().get(level) == Some(&b' ') {
                    let title = line[level + 1..].trim_end();
                    if title.is_empty() || sections.iter().any(|s| s["section"] == title) {
                        return Err("Documentation requires distinct section headings".into());
                    }
                    sections.push(json!({"section":title,"level":level,"anchors":std::mem::take(&mut anchors),"text":line}));
                    continue;
                }
            }
        } else if let (Some((ch, n)), Some((c, k))) = (fence, marker) {
            if c == ch && k >= n {
                fence = None
            }
        }
        if let Some(s) = sections.last_mut() {
            if let Some(Json::String(text)) = s.get_mut("text") {
                text.push_str(line);
            }
            if !line.trim().is_empty() {
                anchors.clear()
            }
        }
    }
    if sections.is_empty() {
        return Err("Missing documentation headings".into());
    }
    Ok(sections)
}
pub fn docs() -> Result<&'static Documentation, String> {
    static CACHE: OnceLock<Documentation> = OnceLock::new();
    if let Some(d) = CACHE.get() {
        return Ok(d);
    }
    let root = PathBuf::from(
        env::var_os("GRAMLOT_DOCS_ROOT").ok_or("AI examples are not configured on this server.")?,
    );
    let manifest: Json = serde_json::from_str(include_str!("documentation.json")).unwrap();
    let mut documents = Vec::new();
    for entry in manifest["documents"].as_array().unwrap() {
        let base = match entry["repository"].as_str() {
            Some("gramlot") => root.clone(),
            Some("gramlot-examples") => {
                Path::new(env!("GRAMLOT_EXAMPLES")).join("src/gramlot_examples")
            }
            _ => return Err("Unknown manual repository".into()),
        };
        let base = base
            .canonicalize()
            .map_err(|_| "Documentation root unavailable")?;
        let path = base
            .join(entry["path"].as_str().unwrap())
            .canonicalize()
            .map_err(|_| "A selected Gramlot manual is unavailable")?;
        if !path.starts_with(&base) {
            return Err("Documentation must stay within its configured root".into());
        }
        let content = fs::read_to_string(path).map_err(|_| "Cannot read manual")?;
        let mut metadata = entry.clone();
        metadata["digest"] = json!(format!("{:x}", Sha256::digest(content.as_bytes())));
        documents.push(Manual {
            metadata,
            sections: sections(&content)?,
        });
    }
    let _ = CACHE.set(Documentation {
        topics: manifest["topics"].clone(),
        documents,
    });
    Ok(CACHE.get().unwrap())
}
impl Documentation {
    pub fn index(&self) -> Json {
        json!({"topics":self.topics,"documents":self.documents.iter().map(|m|&m.metadata).collect::<Vec<_>>()})
    }
    pub fn read(&self, args: &Json) -> Result<Json, String> {
        if !args
            .as_object()
            .is_some_and(|m| m.keys().all(|k| k == "document" || k == "section"))
        {
            return Err("Use only document and section from the index".into());
        }
        let doc = self
            .documents
            .iter()
            .find(|m| m.metadata["id"] == args["document"])
            .ok_or("Choose a document ID from the topic index")?;
        let mut answer = doc.metadata.clone();
        if let Some(section) = args.get("section") {
            let found = doc
                .sections
                .iter()
                .find(|s| s["section"] == *section)
                .ok_or("Choose an exact section heading from this document index")?;
            answer
                .as_object_mut()
                .unwrap()
                .extend(found.as_object().unwrap().clone());
        } else {
            answer["sections"] = json!(doc
                .sections
                .iter()
                .map(|s| json!({"section":s["section"],"level":s["level"],"anchors":s["anchors"]}))
                .collect::<Vec<_>>());
        }
        Ok(answer)
    }
}
