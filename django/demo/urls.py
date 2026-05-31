from django.http import JsonResponse, HttpResponse
from django.urls import path

VERSION = 'v1'

def home(_request):
    return HttpResponse(
        f'<main style="font:14px/1.5 system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">'
        f'<h1>Django sample</h1>'
        f'<p>Version <code>{VERSION}</code>. '
        f'<a href="/health">/health</a> returns JSON.</p></main>'
    )

def health(_request):
    return JsonResponse({'ok': True, 'version': VERSION})

urlpatterns = [path('', home), path('health', health)]
