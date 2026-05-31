#!/usr/bin/env python
"""Standard Django management entrypoint — the `django` deploy workflow
runs `python manage.py migrate` + `collectstatic` against this file."""
import os, sys

if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'demo.settings')
    from django.core.management import execute_from_command_line
    execute_from_command_line(sys.argv)
