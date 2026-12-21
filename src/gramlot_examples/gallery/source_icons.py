"""Embedded marks shared by the Gallery header and source tabs."""
from base64 import b64encode
from importlib.resources import files


ICON = files("gramlot").joinpath("resources/assets/branding/svg/gramlot-mark-primary.svg")
# Optical weight for the small toolbar rendering only, in the mark's own units.
MARK_STYLE = b'<style>g[fill]{stroke-width:28;stroke-linejoin:round}g[fill="#456BC4"]{stroke:#456BC4}g[fill="#FFC400"]{stroke:#FFC400}</style>'
LOGO = "data:image/svg+xml;base64," + b64encode(ICON.read_bytes().replace(b"</svg>", MARK_STYLE + b"</svg>")).decode("ascii")


SOURCE_ICONS = {
    name: "data:image/svg+xml;base64," + b64encode(
        files(__package__).joinpath(f"source-icons/{name}.svg").read_bytes()
    ).decode("ascii")
    for name in ("python", "javascript", "rust")
}
