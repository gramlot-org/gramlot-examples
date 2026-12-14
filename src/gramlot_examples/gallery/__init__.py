"""The page classes and the tools of the galleries.

``gallery_application.gallery_application_class`` gives the application class of a gallery for an adapter of
gramlot-py-server. Import it from its module: it needs ``gramlot-py-server``.
"""
from .catalog_navigation import catalog_navigation
from .gallery_index_page import GalleryIndexPage
from .gallery_page import GalleryPage

__all__ = ["GalleryIndexPage", "GalleryPage", "catalog_navigation"]
