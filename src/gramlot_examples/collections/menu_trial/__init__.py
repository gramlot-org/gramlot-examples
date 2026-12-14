from gramlot import GramlotCollection

mygramlot = GramlotCollection(
    name="menu-trial",
    package=__package__,
    grammar="grammar.jsonl",
    commands="commands.json",
    module="assets/index.js",
    css=(),
    dependencies=(),
    build_id="sha256:1178eae066aa0c289a52fafd38ab876bf13f33dffdacc5b6b69e5a967299386c",
    files=("assets/collection.js", "assets/index.js", "commands.json", "grammar.jsonl",),
)
