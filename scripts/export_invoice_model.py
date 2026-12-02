"""Export the Python gallery's connection-free Asqueel model for the native ports."""
import argparse
from importlib.resources import files
from pathlib import Path

from asqueel import SqlDatabaseConfig
from asqueel.configuration import compose_recipe


def invoice_model():
    directory = files("gramlot_py_server").joinpath("gallery/base/asqueel_model/invc")
    source = SqlDatabaseConfig()
    db = source.source.db("base", implementation="postgres")
    db.packages().package("invc", path=str(directory), sqlschema="invc", sqlprefix=False)
    model = compose_recipe(source).source
    # Layout discovery has finished. The portable model refers to no host paths.
    model.get_node("db.packages.invc").del_attr("path")
    return model.to_tytx()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check the packaged model")
    options = parser.parse_args()
    destination = Path(__file__).resolve().parents[1] / "src/gramlot_examples/base/invoice_model.tytx"
    text = invoice_model()
    if options.check:
        if text != destination.read_text():
            parser.exit(1, "The packaged invoice model differs from the Python declarations.\n")
    else:
        destination.write_text(text)
