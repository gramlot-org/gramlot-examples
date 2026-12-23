set -eu
test "$(node -p "require('./node_modules/@gramlot/gramlot/package.json').version")" = 0.7.0
test "$(node -p "require('./node_modules/@gramlot/gramlot-examples/package.json').version")" = 0.7.0
npm ls systeminformation@6.3.1
python - <<'PY'
from importlib.metadata import version
from pathlib import Path
import json, hashlib, gramlot_examples, gramlot, os
assert version('gramlot') == version('gramlot-examples') == '0.7.0'
for name,mod in [('gramlot',gramlot),('gramlot-examples',gramlot_examples)]:
    root = Path(mod.__file__).parent
    other = Path('node_modules/@gramlot')/name/('dist' if name=='gramlot' else 'src/gramlot_examples')
    cat=Path('resources/localization/localization.jsonl')
    assert (root/cat).read_bytes() == (other/cat).read_bytes()
    print(name,len((root/cat).read_text().splitlines()))
manifest=json.loads((root/'resources/localization/it.sha256.json').read_text())
assert len(manifest)==291
for base in [root,other]:
    for path, hashes in manifest.items():
        doc=base/path
        assert hashlib.sha256(doc.read_bytes()).hexdigest()==hashes['translation'],doc
        assert hashlib.sha256((doc.parents[2]/doc.name).read_bytes()).hexdigest()==hashes['original'],doc
    print('291 translated documents and originals verified',base)
Path('src').mkdir(exist_ok=True)
Path('src/gramlot_examples').symlink_to(root)
PY
mkdir -p tests
cp "$GITHUB_WORKSPACE"/tests/{test_gallery_localized.py,test_new_gallery.py} tests/
mkdir -p node_modules/@gramlot/gramlot-examples/tests
cp "$GITHUB_WORKSPACE"/tests/{gallery-localized,new-gallery}.test.js node_modules/@gramlot/gramlot-examples/tests/
python -m pytest -q -rs tests -k 'test_the_site_of_the_trial_serves or test_the_index_pages_and_the_start_page or gallery_localized'
(cd node_modules/@gramlot/gramlot-examples && node --test --test-name-pattern='the site serves the start page|the index pages and the start page|localizer|language and context|Markdown|markdownPath' tests/{new-gallery,gallery-localized}.test.js)
cp "$GITHUB_WORKSPACE/.github/installed-browser.mjs" .
export CHROME="$(command -v google-chrome)"
node node_modules/@gramlot/gramlot-examples/src/gramlot_examples/site.js --port 8781 >node.log 2>&1 &
js=$!
venv/bin/gramlot-gallery --port 8782 >python.log 2>&1 &
py=$!
trap 'kill "$js" "$py" 2>/dev/null || true; tail -n 10 node.log python.log' EXIT
for port in 8781 8782;do
  curl -fs -o /dev/null --retry-all-errors --retry 12 --retry-delay 1 "http://127.0.0.1:$port/"
done
node installed-browser.mjs
