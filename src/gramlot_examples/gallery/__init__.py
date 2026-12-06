"""The page classes and the tools of the galleries.

The Kajenn application class of a gallery is ``gallery_application.GalleryApplication``. Import it from its
module: it needs ``gramlot-py-server`` with Kajenn.
"""
from .catalog_navigation import catalog_navigation
from .gallery_index_page import GalleryIndexPage
from .gallery_page import GalleryPage

__all__ = ["GalleryIndexPage", "GalleryPage", "catalog_navigation"]
