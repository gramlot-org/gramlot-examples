from gramlot import GramlotCollection

mygramlot = GramlotCollection(
    name="chat-trial",
    package=__package__,
    grammar="grammar.jsonl",
    commands="commands.json",
    module="assets/index.js",
    css=(),
    dependencies=(),
    build_id="sha256:b376062439bd48512e54ec6c3bab78c6e00a16ccb0a717fa424e4331dfc49c78",
    files=("assets/collection.js", "assets/index.js", "commands.json", "grammar.jsonl",),
)
