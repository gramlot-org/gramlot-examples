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

    from kajenn import AsgiServer
    from kajenn.config.templates import DefaultConfiguration
    from galleries import (
        ADVANCED_GALLERY, ASQUEEL_GALLERY, CHART_GALLERY, DOCUMENTATION_GALLERY, GALLERY,
        SHARED, declare_application, install_gallery_workspace, merge_galleries, stage_advanced_gallery,
        stage_asqueel_gallery, stage_chart_gallery, stage_documentation_gallery, stage_site_catalogs,
        stage_tutorial_gallery, TUTORIAL_GALLERY,
    )
    from public_database import invoice_model, configure

    configure()
    # One application serves every gallery: each gallery is a folder of its pages folder.
    pages = root / "pages"
    base = pages / GALLERY
    tutorial = pages / TUTORIAL_GALLERY
    advanced = pages / ADVANCED_GALLERY
    asqueel = pages / ASQUEEL_GALLERY
    chart = pages / CHART_GALLERY
    documentation = pages / DOCUMENTATION_GALLERY
    folders = (base, tutorial, advanced, chart, asqueel, documentation)
    for folder in folders:
        folder.mkdir(parents=True)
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
    staged = {
        GALLERY: base_assets,
        TUTORIAL_GALLERY: stage_tutorial_gallery(tutorial),
        ADVANCED_GALLERY: stage_advanced_gallery(advanced),
        ASQUEEL_GALLERY: stage_asqueel_gallery(asqueel),
        CHART_GALLERY: stage_chart_gallery(chart),
        DOCUMENTATION_GALLERY: stage_documentation_gallery(documentation),
    }
    if remote_edit:
        for folder in folders:
            # Opt in only the staged catalogue, whose native endpoint saves the primary .py file.
            with (folder / "index.py").open("a", encoding="utf-8") as index:
                index.write("\nPage.remote_edit = True\n")
    for folder in (base, tutorial, advanced, chart, asqueel):
        install_gallery_workspace(folder, folder.name)
    assets = merge_galleries(pages, staged)

    class Site(DefaultConfiguration):
        def applications_section(self, cfg):
            declare_application(cfg, pages=pages, assets=assets, invoices_database=invoice_model(),
                                reload=remote_edit)

    AsgiServer(config=Site).serve(host="0.0.0.0", port=8080)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--remote-edit", action="store_true",
                        help="enable saving Python lessons in this disposable local preview")
    with TemporaryDirectory(prefix="gramlot-local-gallery-") as temporary:
        serve(Path(temporary), parser.parse_args().remote_edit)
