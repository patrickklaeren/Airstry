# Airstry

Airstry is an endless airport tower management game with real-world airports, simulated weather, and general aviation and commercial traffic.

Open `src/index.html` in a browser to play from the checkout. To serve it locally with Docker, run these commands from the repository root and open `http://localhost:8080`.

```sh
docker build -t airstry .
docker run --rm -p 127.0.0.1:8080:80 airstry
```

GitHub Actions publishes the tested image to `ghcr.io/patrickklaeren/airstry` with `latest` and `sha-<commit>` tags. Set `AIRSTRY_PUBLIC_URL` to the public HTTPS address when deploying to give link previews and search engines absolute page and image URLs.

See [development and verification](docs/DEVELOPMENT.md) for the source layout and checks.
