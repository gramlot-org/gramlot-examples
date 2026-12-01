from gramlot import GramlotCollection

mygramlot = GramlotCollection(
    name="menu-trial",
    package=__package__,
    grammar="grammar.json",
    commands="commands.json",
    module="assets/index.js",
    css=(),
    dependencies=(),
    build_id="sha256:45d8cca6eb5fa30853fba0e98fda39810c47577246924f744985f8c3507630a3",
    files=("assets/collection.js", "assets/index.js", "commands.json", "grammar.json",),
)
