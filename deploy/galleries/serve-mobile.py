"""Serve the hosted Python site: the gallery with the separately packaged public mobile module,
the chart gallery and the tab page (``galleries.py``).

TLS terminates at the existing site proxy. No push backend or Remote Edit is enabled.
"""
import argparse
import sys
import os
import socket
import struct
from importlib.resources import files
from pathlib import Path
from tempfile import TemporaryDirectory
from gramlot_py_server.gallery.modules import stage_module
from gramlot_py_server.gallery.base.selection_trial import SelectionTrialApplication
from kajenn import AsgiServer
from kajenn.config.templates import DefaultConfiguration
from public_database import invoice_model, configure, catalogs, wire_pages, customer_model
from galleries import (
    ADVANCED_GALLERY, ASQUEEL_GALLERY, CHART_GALLERY, DOCUMENTATION_GALLERY, GALLERY, GalleriesMixin,
    WEBSOCKET_GALLERIES, declare_application, install_gallery_workspace, merge_galleries, stage_advanced_gallery,
    stage_asqueel_gallery, stage_chart_gallery, stage_documentation_gallery, stage_site_catalogs,
    stage_tutorial_gallery, TUTORIAL_GALLERY,
)


class MobileGalleries(GalleriesMixin, SelectionTrialApplication):
    """The application of all the galleries, with the JSONL selection route of the Base gallery."""


def trust_container_proxy():
    """Trust forwarded HTTPS only from this container's host gateway."""
    routes = Path('/proc/net/route').read_text().splitlines()[1:]
    gateways = [socket.inet_ntoa(struct.pack('<I', int(row.split()[2], 16)))
                for row in routes if row.split()[1] == '00000000']
    if len(gateways) != 1:
        raise RuntimeError('Expected one Docker default gateway for the HTTPS proxy')
    os.environ['FORWARDED_ALLOW_IPS'] = '127.0.0.1,' + gateways[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--modules', type=Path, required=True, help='Parent of mobile_application')
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=8080)
    parser.add_argument('--container-proxy', action='store_true', help='Trust the Docker gateway that terminates TLS')
    args = parser.parse_args()
    sys.path.insert(0, str(args.modules.resolve()))
    from mobile_application import ROOT, PAGES, ASSETS, CATALOG
    # The module is staged in the gallery: its URLs carry the gallery mount.
    module_path = '/mobile-application'
    mount = f'/{GALLERY}{module_path}'
    registration = dict(catalog=CATALOG, mount=mount,
                        integration=mount + '/device-provider.js', prerequisites=[])
    if args.container_proxy:
        trust_container_proxy()
    configure()
    trials = Path(str(files('gramlot_examples').joinpath('trials')))
    db_trial = trials / 'kajenn_db'
    page_catalogs = catalogs() + [(db_trial / 'catalog.json', db_trial / 'pages')]
    with TemporaryDirectory(prefix='gramlot-mobile-gallery-') as temporary:
        # One application serves every gallery: each gallery is a folder of its pages folder.
        pages = Path(temporary)
        root = pages / GALLERY
        tutorial_root = pages / TUTORIAL_GALLERY
        advanced_root = pages / ADVANCED_GALLERY
        asqueel_root = pages / ASQUEEL_GALLERY
        chart_root = pages / CHART_GALLERY
        documentation_root = pages / DOCUMENTATION_GALLERY
        for folder in (root, tutorial_root, advanced_root, asqueel_root, chart_root, documentation_root):
            folder.mkdir()
        resources = stage_site_catalogs(
            root, page_catalogs, f'/{GALLERY}', remote_edit=False, modules=[registration],
            serverless_download_url='/downloads/gramlot-gallery-serverless.zip',
        )
        module = stage_module(root / 'mobile-application', pages=PAGES, assets=ASSETS,
                              catalog_file=ROOT / 'catalog.json', prefix=mount,
                              frame_script_url=f'/{GALLERY}/gallery/dist/frame.js')
        # Asset paths are relative to the gallery folder.
        resources.update({module_path + path: resource for path, resource in module.items()})
        wire_pages(root)
        staged = {
            GALLERY: resources,
            TUTORIAL_GALLERY: stage_tutorial_gallery(tutorial_root),
            ADVANCED_GALLERY: stage_advanced_gallery(advanced_root),
            ASQUEEL_GALLERY: stage_asqueel_gallery(asqueel_root),
            CHART_GALLERY: stage_chart_gallery(chart_root),
        }
        for folder in (root, tutorial_root, advanced_root, chart_root, asqueel_root):
            install_gallery_workspace(folder, folder.name)
        staged[DOCUMENTATION_GALLERY] = stage_documentation_gallery(documentation_root)
        assets = merge_galleries(pages, staged)

        class Site(DefaultConfiguration):
            def applications_section(self, cfg):
                # The Base gallery has the PageStore WebSocket here.
                declare_application(cfg, pages=pages, assets=assets, invoices_database=invoice_model(),
                                    customer_database=customer_model(), app_class=MobileGalleries,
                                    websocket_galleries=(GALLERY, *WEBSOCKET_GALLERIES))

        AsgiServer(config=Site).serve(host=args.host, port=args.port)


if __name__ == '__main__':
    main()
