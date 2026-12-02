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
    ASQUEEL_GALLERY, GALLERY, declare_applications, install_gallery_workspace, stage_advanced_gallery, stage_asqueel_gallery,
    stage_chart_gallery, stage_documentation_gallery, stage_site_catalogs, stage_tutorial_gallery, TUTORIAL_GALLERY,
)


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
        root = Path(temporary) / GALLERY
        tutorial_root = Path(temporary) / TUTORIAL_GALLERY
        tutorial_root.mkdir()
        advanced_root = Path(temporary) / 'advanced_gallery'
        advanced_root.mkdir()
        asqueel_root = Path(temporary) / ASQUEEL_GALLERY
        asqueel_root.mkdir()
        chart_root = Path(temporary) / 'chart_gallery'
        documentation_root = Path(temporary) / 'documentation_gallery'
        root.mkdir()
        chart_root.mkdir()
        documentation_root.mkdir()
        resources = stage_site_catalogs(
            root, page_catalogs, f'/{GALLERY}', remote_edit=False, modules=[registration],
            serverless_download_url='/downloads/gramlot-gallery-serverless.zip',
        )
        module = stage_module(root / 'mobile-application', pages=PAGES, assets=ASSETS,
                              catalog_file=ROOT / 'catalog.json', prefix=mount,
                              frame_script_url=f'/{GALLERY}/gallery/dist/frame.js')
        # Asset paths are relative to the application mount.
        resources.update({module_path + path: resource for path, resource in module.items()})
        wire_pages(root)
        tutorial_resources = stage_tutorial_gallery(tutorial_root)
        advanced_resources = stage_advanced_gallery(advanced_root)
        asqueel_resources = stage_asqueel_gallery(asqueel_root)
        chart_resources = stage_chart_gallery(chart_root)
        for folder in (root, tutorial_root, advanced_root, chart_root, asqueel_root):
            install_gallery_workspace(folder, folder.name)
        documentation_resources = stage_documentation_gallery(documentation_root)
        class Site(DefaultConfiguration):
            def applications_section(self, cfg):
                declare_applications(cfg, customer_database=customer_model(), gallery_class=SelectionTrialApplication, gallery_pages=root,
                                     tutorial_assets=tutorial_resources, tutorial_pages=tutorial_root,
                                     gallery_assets=resources, advanced_pages=advanced_root,
                                     asqueel_pages=asqueel_root, asqueel_assets=asqueel_resources, asqueel_database=invoice_model(),
                                     advanced_assets=advanced_resources, chart_pages=chart_root,
                                     chart_assets=chart_resources, documentation_pages=documentation_root,
                                     documentation_assets=documentation_resources)

        AsgiServer(config=Site).serve(host=args.host, port=args.port)


if __name__ == '__main__':
    main()
