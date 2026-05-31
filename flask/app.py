"""Mezzanine sample — Flask. The `flask` deploy template runs:
   gunicorn app:app --bind 127.0.0.1:8000"""
from flask import Flask, jsonify

VERSION = 'v1'
app = Flask(__name__)

@app.route('/')
def home():
    return (
        f'<main style="font:14px/1.5 system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">'
        f'<h1>Flask sample</h1>'
        f'<p>Version <code>{VERSION}</code>. '
        f'<a href="/health">/health</a> returns JSON.</p></main>'
    )

@app.route('/health')
def health():
    return jsonify(ok=True, version=VERSION)

if __name__ == '__main__':
    # Local dev only; production runs through gunicorn.
    app.run(host='0.0.0.0', port=8000, debug=True)
