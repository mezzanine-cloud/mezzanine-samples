# Mezzanine sample apps

Nine minimal apps — one per workflow template — so you can exercise the full
**git pull → build → reload → healthcheck** path end-to-end without hunting
for a real codebase.

Each sample is intentionally tiny (~20 lines of real code). They all expose:

- a home page with a `version` string you can bump
- a healthcheck endpoint the workflow probes after deploy

| Sample directory      | Workflow template     | Deploy target path on the server | Healthcheck probed   |
|-----------------------|-----------------------|----------------------------------|----------------------|
| `static/`             | `static`              | `/var/www/site`                  | `http://localhost/`  |
| `php/`                | `php`                 | `/var/www/app`                   | `http://localhost/`  |
| `wordpress/`          | `wordpress`           | `/var/www/wp` *(theme drop-in)*  | `http://localhost/`  |
| `react/`              | `react`               | `/var/www/react`                 | `http://localhost/`  |
| `nextjs/`             | `nextjs`              | `/opt/nextapp`                   | `http://127.0.0.1:3000/`        |
| `nodejs/`             | `nodejs`              | `/opt/nodeapp`                   | `http://127.0.0.1:3000/health`  |
| `django/`             | `django`              | `/opt/django-app`                | `http://127.0.0.1:8000/`        |
| `flask/`              | `flask`               | `/opt/flask-app`                 | `http://127.0.0.1:8000/health`  |
| `fastapi/`            | `fastapi`             | `/opt/fastapi-app`               | `http://127.0.0.1:8000/health`  |

## How to use one of these to test the panel

1. **Push the sample to its own git repo.** Each subdirectory is meant to be the
   *root* of its own repository — don't push the entire `samples/` folder.

   ```
   cd samples/nodejs
   git init && git add -A && git commit -m "init"
   gh repo create mezzanine-sample-nodejs --public --source . --push
   ```

2. **Pick one to keep private** so you exercise the Deploy Key panel. Flip its
   visibility on GitHub, then in Mezzanine: open the target server's detail
   panel → Deploy Key card → copy the pub key → paste into the repo's Deploy
   Keys settings → click *Verify*.

3. **Create a deploy workflow** from the matching template:
   *Deploy → New workflow → pick template → fill repo URL + server*. The deploy
   target path defaults to the column above; change it if you want.

4. **Run it.** Watch the live log; the healthcheck step at the end should turn
   green and the home page should render the `version` string.

5. **Test CI/CD.** Edit the version constant, push, and confirm the webhook
   trigger fires a fresh deploy (or trigger manually from the workflow detail).

6. **Test Pools + nginx LB** *(any of nodejs / nextjs / django / flask / fastapi)*:
   - Adopt two servers, deploy the same sample to each
   - Create a Pool, add both as members, point the workflow at it
   - Set an edge server + Sync LB
   - Hit the edge IP on the listen port — requests should round-robin between members

## Bumping the version

Every sample has a `VERSION = 'v1'` constant near the top of its main file. Bump
to `v2`, push, redeploy — the visible string on the home page should change.
If it doesn't, the deploy didn't actually reach that file and the workflow
log is the place to look.

## Adding more samples

Two more templates exist (`react-vite-nodejs`, `nextjs-nodejs`, `react-django`)
that compose a frontend + backend. They reuse the existing single-app samples
— wire them up as separate repos, not new ones.
