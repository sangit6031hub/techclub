---
title: "Dynamic application hosting: a simple DIY setup"
keywords: dynamic website, web application, server, reverse proxy, HTTPS, Flask, gunicorn, Caddy, Nginx, environment variables, hosting
summary: Run a small Python web app on a server you control, behind a reverse proxy with HTTPS, and learn what to protect.
---

# Dynamic application hosting: a simple DIY setup

**Status:** Stage 7, lesson 5.

## Learning objectives

- explain what makes an application dynamic;
- run a small web app locally and check it;
- describe the parts of a simple production setup: app server, reverse proxy, HTTPS, and process manager; and
- keep secrets out of code and logs.

## Prerequisites

- [Static website hosting]({{ "/pages/stage-7-deployment-web/static-website-hosting.html" | relative_url }})
- [Context roots and base URLs]({{ "/pages/stage-7-deployment-web/context-roots-and-base-urls.html" | relative_url }})

## Concept explanation

A **dynamic** application runs code on the server for each request. It can read a database, check a login, or generate a page from data. This needs a process that stays running.

A simple DIY production setup has four parts:

```text
Visitor  --HTTPS-->  Reverse proxy (Caddy or Nginx)  --HTTP-->  App server (gunicorn)  -->  Your code
                     certificate, domain, routing              (runs on localhost)
```

- **App server:** runs your Python code (for example Flask with gunicorn).
- **Reverse proxy:** receives the public traffic, handles HTTPS, and forwards requests to the app. Caddy can get certificates automatically.
- **Process manager:** restarts the app after a crash or reboot (systemd on Linux).
- **Host:** a small virtual private server (VPS), a platform (such as Render or Fly.io), or a computer at home behind a secure tunnel. Each trades cost, control, and uptime differently.

## Small hands-on example

A tiny app with one dynamic route, run locally:

```python
from flask import Flask

app = Flask(__name__)


@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(port=5000)
```

Install and run it:

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install flask
python app.py
```

```text
 * Running on http://127.0.0.1:5000
```

In another terminal, `curl http://127.0.0.1:5000/health` should print `{"status":"ok"}`.

For production, do not use `app.run`. Run the app with gunicorn bound to localhost, for example `gunicorn -b 127.0.0.1:8000 app:app`, and let the reverse proxy be the only public entry point.

## Configuration and secrets

- Read secrets from **environment variables**, not from code. Example: `SECRET_KEY = os.environ["SECRET_KEY"]`.
- Keep a `.env.example` file with names but no values, and add `.env` to `.gitignore`.
- Use a different secret for each environment (test and live).
- Do not print secrets in logs or error pages. Turn debug mode off in production.

## Steps for a first deployment

1. Get a small server with a fixed public IP address and SSH access using keys, not passwords.
2. Create a non-root user for the app and install Python.
3. Copy the app, create a virtual environment, and install pinned requirements.
4. Create a systemd service that starts gunicorn and restarts it on failure.
5. Point a subdomain at the server with an `A` record.
6. Install Caddy, add a site block that proxies to `127.0.0.1:8000`, and let it obtain HTTPS.
7. Open only ports 80 and 443 in the firewall. Keep SSH restricted.
8. Test `https://app.example.org/health` and check the logs with `journalctl`.

## Common mistakes

- Running the app as root.
- Leaving debug mode on, which can expose internal code and variables.
- Exposing the app port directly to the internet instead of through the proxy.
- No backups for the database or the data folder.
- Forgetting the context root when the app sits under `/verify`.

## Checkpoint

Explain to a classmate, in four sentences, what happens from the moment a phone sends a request to `https://app.example.org/health` until the response returns. Name each part from the diagram.

## Responsible-use note

A dynamic app stores data about people. Collect the least you need, say how long you keep it, and give a way to correct or delete it. Apply security updates regularly.

## References

- [Flask documentation](https://flask.palletsprojects.com/)
- [Gunicorn documentation](https://docs.gunicorn.org/)
- [Caddy documentation: Automatic HTTPS](https://caddyserver.com/docs/automatic-https)
- [OWASP Top Ten](https://owasp.org/www-project-top-ten/)
