"""Run the candidate galleries on Kajenn using the shared lesson catalogues."""
import argparse
from importlib.util import find_spec
from pathlib import Path
from shutil import copytree, ignore_patterns
import sys
from tempfile import TemporaryDirectory


def serve(root, remote_edit):
    if remote_edit:
        # The native editor and the lesson loader must resolve the same disposable sources.
        package = Path(find_spec("gramlot_examples").origin).parent
        workspace = root / "source"
        copytree(package, workspace / package.name, ignore=ignore_patterns("__pycache__"))
        sys.path.insert(0, str(workspace))

    from gramlot_py_server.kajenn import Application
    from kajenn import AsgiServer
    from kajenn.config.templates import DefaultConfiguration
    from galleries import (
        ADVANCED_GALLERY, ASQUEEL_GALLERY, CHART_GALLERY, DOCUMENTATION_GALLERY, GALLERY,
        SHARED, declare_applications, install_gallery_workspace, stage_advanced_gallery, stage_asqueel_gallery,
        stage_chart_gallery, stage_documentation_gallery, stage_site_catalogs, stage_tutorial_gallery, TUTORIAL_GALLERY,
    )
    from public_database import invoice_model, configure

    configure()
    base = root / GALLERY
    tutorial = root / TUTORIAL_GALLERY
    advanced = root / ADVANCED_GALLERY
    asqueel = root / ASQUEEL_GALLERY
    chart = root / CHART_GALLERY
    documentation = root / DOCUMENTATION_GALLERY
    folders = (base, tutorial, advanced, chart, asqueel, documentation)
    for folder in folders:
        folder.mkdir()
    sys.path.insert(0, str(SHARED / 'public-module'))
    from mobile_application import ROOT, PAGES, ASSETS, CATALOG
    from gramlot_py_server.gallery.modules import stage_module
    mount = '/' + GALLERY + '/mobile-application'
    registration = dict(catalog=CATALOG, mount=mount,
                        integration=mount + '/device-provider.js', prerequisites=[])
    base_assets = stage_site_catalogs(base, [], '/' + GALLERY, remote_edit=False,
                                     modules=[registration])
    module = stage_module(base / 'mobile-application', pages=PAGES, assets=ASSETS,
                          catalog_file=ROOT / 'catalog.json', prefix=mount, host_mount='/' + GALLERY,
                          frame_script_url='/' + GALLERY + '/gallery/dist/frame.js')
    base_assets.update({'/mobile-application' + path: resource for path, resource in module.items()})
    tutorial_assets = stage_tutorial_gallery(tutorial)
    advanced_assets = stage_advanced_gallery(advanced)
    asqueel_assets = stage_asqueel_gallery(asqueel)
    chart_assets = stage_chart_gallery(chart)
    documentation_assets = stage_documentation_gallery(documentation)
    if remote_edit:
        for folder in folders:
            # Opt in only the staged catalogue, whose native endpoint saves the primary .py file.
            with (folder / "index.py").open("a", encoding="utf-8") as index:
                index.write("\nPage.remote_edit = True\n")
    for folder in (base, tutorial, advanced, chart, asqueel):
        install_gallery_workspace(folder, folder.name)

    class Site(DefaultConfiguration):
        def applications_section(self, cfg):
            declare_applications(
                cfg, gallery_class=Application, gallery_pages=base, gallery_assets=base_assets,
                gallery_websocket=False, tutorial_pages=tutorial, tutorial_assets=tutorial_assets,
                advanced_pages=advanced, advanced_assets=advanced_assets,
                asqueel_pages=asqueel, asqueel_assets=asqueel_assets, asqueel_database=invoice_model(),
                chart_pages=chart, chart_assets=chart_assets,
                documentation_pages=documentation, documentation_assets=documentation_assets,
            )
            if remote_edit:
                for folder in folders:
                    cfg.value.get_node("applications." + folder.name).set_attr(reload=True)

    AsgiServer(config=Site).serve(host="0.0.0.0", port=8080)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--remote-edit", action="store_true",
                        help="enable saving Python lessons in this disposable local preview")
    with TemporaryDirectory(prefix="gramlot-local-gallery-") as temporary:
        serve(Path(temporary), parser.parse_args().remote_edit)
