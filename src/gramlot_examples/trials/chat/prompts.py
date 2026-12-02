"""Server-owned identity and capabilities of the experimental chat."""
from pathlib import Path

BASE_PROMPT = Path(__file__).with_name("base_prompt.txt").read_text(encoding="utf-8")


def system_prompt(configuration):
    """Read the canonical PageStore configuration; never accept a client base prompt."""
    values = {}
    for key, limit in (('title', 160), ('instructions', 12000), ('notes', 8000)):
        value = configuration.get_item(key)
        if not isinstance(value, str) or len(value) > limit:
            raise ValueError(f'Chat {key} must be text no longer than {limit} characters.')
        values[key] = value
    return (BASE_PROMPT + '\nChat title:\n' + values['title']
            + '\nInstructions for this chat:\n' + values['instructions']
            + '\nBackground notes supplied by the user:\n' + values['notes'])
