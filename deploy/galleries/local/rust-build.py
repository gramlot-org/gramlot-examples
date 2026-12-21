"""Build the local Rust gallery from the same prepared JS and example sources."""
import argparse
import json
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory


def copy_tree(source, target):
    shutil.copytree(
        source, target, dirs_exist_ok=True,
        ignore=shutil.ignore_patterns(".git", "node_modules", "target", "__pycache__", ".DS_Store"),
    )


def stage_core(js, core):
    copy_tree(js / "src", core / "js/src")
    shutil.copy2(js / "package.json", core / "js/package.json")
    # Node imports the icon and Phosphor metadata while exporting the Rust grammar.
    theme = js / "themes/gramlot-index"
    for path in (theme / "icons.json", *theme.glob("phosphor/*.json")):
        dest = core / "js" / path.relative_to(js)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, dest)
    packages = ["@genrojs/builders", "@genrojs/bag", "@genrojs/tytx"]
    installed = set()
    while packages:
        name = packages.pop()
        if name in installed:
            continue
        installed.add(name)
        package = js / "node_modules" / name
        copy_tree(package, core / "js/node_modules" / name)
        packages.extend(json.loads((package / "package.json").read_text()).get("dependencies", {}))
    collections = js.parent / "src/gramlot/collections"
    for path in (*collections.glob("*/*.json"), *collections.glob("*/*.jsonl"), *collections.glob("*.json")):
        dest = core / path.relative_to(js.parent)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, dest)


def prepare_context(context, examples, js, server, asqueel=None):
    root = context / "source"
    workspace = server.parent.parent
    rust_dest = root / "gramlot/gramlot-rust-server"
    rust_dest.mkdir(parents=True)
    for name in ("Cargo.toml", "src", "tree", "gallery", "examples"):
        source = server / name
        if source.is_dir():
            copy_tree(source, rust_dest / name)
        else:
            shutil.copy2(source, rust_dest / name)

    modules = Path("genro_ng/meta-genro-modules/sub-projects")
    asqueel_path = Path("asqueel/asqueel-rs")
    copy_tree(asqueel or workspace / asqueel_path, root / asqueel_path)
    # The 0.6 Rust server and the DB adapter must share the same Bag type.
    manifest = rust_dest / "gallery/Cargo.toml"
    adapter = root / asqueel_path / "Cargo.toml"
    if 'genro-bag = "0.2"' in manifest.read_text() and 'genro-bag = "0.1"' in adapter.read_text():
        adapter.write_text(adapter.read_text().replace('genro-bag = "0.1"', 'genro-bag = "0.2"'))
        manifest.write_text(manifest.read_text().replace(
            'asqueel = "0.10"', 'asqueel = { path = "../../../asqueel/asqueel-rs" }'))
    for path in (modules / "genro-toolbox/rs", modules / "genro-toolbox/src/genro_toolbox/dates/locales"):
        copy_tree(workspace / path, root / path)

    example_dest = root / "gramlot/examples"
    copy_tree(examples / "src/gramlot_examples", example_dest / "src/gramlot_examples")
    copy_tree(examples / "deploy/galleries/public-module", example_dest / "deploy/galleries/public-module")
    core = root / "gramlot/core"
    stage_core(js, core)

    prepared = context / "prepared"
    prepared.mkdir()
    subprocess.run(["node", examples / "scripts/prepare-guide-rust.mjs", prepared], check=True)
    subprocess.run(["node", server / "prepare.mjs", js, prepared, examples], check=True)
    build_inputs = root / "prepared"
    build_inputs.mkdir()
    shutil.copy2(prepared / "catalog.json", build_inputs / "catalog.json")
    routes = (prepared / "routes.rs").read_text().replace(str(examples), "/src/gramlot/examples")
    (build_inputs / "routes.rs").write_text(routes)

    runtime = json.loads((prepared / "runtime.json").read_text())
    assets = context / "runtime/assets"
    assets.mkdir(parents=True)
    staged = {}
    for url, filename in runtime["files"].items():
        if filename not in staged:
            target = assets / str(len(staged)) / Path(filename).name
            target.parent.mkdir()
            shutil.copy2(filename, target)
            staged[filename] = "/opt/gallery/" + str(target.relative_to(assets.parent))
        runtime["files"][url] = staged[filename]
    (assets.parent / "runtime.json").write_text(json.dumps(runtime))
    shutil.rmtree(prepared)
    shutil.copy2(Path(__file__).with_name("rust.Dockerfile"), context / "Dockerfile")
    shutil.copy2(Path(__file__).with_name("rust-entrypoint.sh"), context)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("examples", "js", "server"):
        parser.add_argument("--" + name, type=Path, required=True)
    parser.add_argument("--asqueel", type=Path, help="Asqueel Rust source checkout")
    parser.add_argument("--image", default="gramlot-gallery-rust:local")
    parser.add_argument("--node-image", default="gramlot-gallery-node:local")
    parser.add_argument("--push", action="store_true")
    args = parser.parse_args()
    with TemporaryDirectory(prefix="gramlot-rust-image-") as directory:
        prepare_context(Path(directory), args.examples.resolve(), args.js.resolve(), args.server.resolve(), args.asqueel)
        subprocess.run(["docker", "buildx", "build", "--push" if args.push else "--load", "--build-arg", "NODE_IMAGE=" + args.node_image, "-t", args.image, directory], check=True)
