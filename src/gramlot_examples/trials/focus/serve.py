"""Serve the focus lab with the local read-only demo selectors and editor libraries."""
from pathlib import Path

import uvicorn
from gramlot_py_server.gallery.base.service import create_database
from gramlot_py_server.uvicorn import create_application


def main():
    app = create_application(Path(__file__).parent, websocket=True, library_source='local')
    app.gramlot_server.resolve_page('/').database = create_database('asqueel')
    uvicorn.run(app, host='127.0.0.1', port=8078, access_log=False)


if __name__ == '__main__':
    main()
