"""Mezzanine sample — FastAPI. The `fastapi` deploy template runs:
   uvicorn main:app --host 127.0.0.1 --port 8000"""
from fastapi import FastAPI
from fastapi.responses import HTMLResponse

VERSION = 'v1'
app = FastAPI(title='Mezzanine sample — FastAPI')

@app.get('/', response_class=HTMLResponse)
def home():
    return (
        f'<main style="font:14px/1.5 system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">'
        f'<h1>FastAPI sample</h1>'
        f'<p>Version <code>{VERSION}</code>. '
        f'<a href="/health">/health</a> returns JSON. '
        f'<a href="/docs">/docs</a> is the auto-generated Swagger UI.</p></main>'
    )

@app.get('/health')
def health():
    return {'ok': True, 'version': VERSION}
