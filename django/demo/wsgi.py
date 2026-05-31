"""gunicorn entrypoint — the `django` template runs:
   gunicorn demo.wsgi:application --bind 127.0.0.1:8000"""
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'demo.settings')
application = get_wsgi_application()
