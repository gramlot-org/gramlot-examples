"""Launch the real Source-chat trial using the existing Uvicorn PageStore channel."""
import argparse
import logging
import os
import subprocess
from pathlib import Path
from gramlot_py_server.uvicorn import serve_site
from gramlot_examples.gallery.collections import collections

def chat_application(python_page):
    """Serve the editor alone, with an explicit document selected by the operator."""
    import gramlot_examples
    folder = Path(gramlot_examples.__file__).parent / 'trials/visual_editor_chat/editor'
    from gramlot_py_server.uvicorn import Application

    class ChatApplication(Application):
        editor_python = python_page

    return dict(code='visual_chat', mount='pages/07-tools', pages=folder,
                app_class=ChatApplication, websocket=True, collections=collections())


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port',type=int,default=50787)
    parser.add_argument('--anthropic-secret-ref')
    parser.add_argument('--gramlot-docs',required=True,help='Matching Gramlot docs_llm root')
    parser.add_argument('--python-page', type=Path, help='Existing Python page to edit with remote_edit')
    args=parser.parse_args()
    os.environ['GRAMLOT_DOCS_ROOT']=str(Path(args.gramlot_docs).resolve())
    if args.anthropic_secret_ref:
        try:
            signed_in=subprocess.run(['op','signin'],capture_output=True,text=True,timeout=55)
            if signed_in.returncode:
                parser.error('Unlock 1Password and authorize CLI access before retrying')
            secret=subprocess.run(['op','read',args.anthropic_secret_ref],capture_output=True,text=True,timeout=55)
        except subprocess.TimeoutExpired:
            parser.error('1Password app authorization timed out; unlock the app and retry')
        if secret.returncode or not secret.stdout.strip():
            parser.error('1Password could not provide the Anthropic credential')
        os.environ['ANTHROPIC_API_KEY']=secret.stdout.strip()
        del signed_in, secret
    if not os.environ.get('ANTHROPIC_API_KEY'):
        parser.error('Provide ANTHROPIC_API_KEY or --anthropic-secret-ref')
    from gramlot_examples.trials.visual_editor_chat.assistant import get_assistant
    logger=logging.getLogger('gramlot_examples.trials.visual_editor_chat.assistant')
    logger.setLevel(logging.INFO)
    logger.addHandler(logging.StreamHandler())
    get_assistant()
    serve_site([chat_application(args.python_page)], host='127.0.0.1', port=args.port)
