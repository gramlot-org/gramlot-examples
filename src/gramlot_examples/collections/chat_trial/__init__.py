from gramlot import GramlotCollection

mygramlot = GramlotCollection(
    name="chat-trial",
    package=__package__,
    grammar="grammar.json",
    commands="commands.json",
    module="assets/index.js",
    css=(),
    dependencies=(),
    build_id="sha256:c5c51c71d1663bd2394b97c589b9e106c361e2b7239a751a17afd599e3013cf8",
    files=("assets/collection.js", "assets/index.js", "commands.json", "grammar.json",),
)
