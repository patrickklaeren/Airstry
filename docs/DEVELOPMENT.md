# Development and verification

Airstry is a static browser game. `src/index.html` loads the styles and scripts directly in dependency order. There is no package install or frontend compilation. The Docker image serves `src/` at `/`.

## Source layout

| Location | Responsibility |
| --- | --- |
| `src/index.html`, `src/styles.css`, `src/app.js` | Menu and airport setup, game controls, settings, and session state wiring |
| `src/simulation.js`, `src/menu-demo.js` | Aircraft, weather, clearances, traffic rules, and the autonomous menu and setup previews |
| `src/airports.js`, `src/airports-data.js` | Airport lookup and geometry, featured layouts, and the bundled OurAirports data snapshot |
| `src/airport-map.js`, `src/openmap.js`, `src/street-map.js`, `src/weather-effects.js` | Radar rendering, camera, map selection targets, street-map tiles, and weather overlays |
| `src/radio-speech.js`, `src/radio-kokoro.js` | Device speech and the optional downloaded Kokoro voice pack |
| `src/assets/`, `src/vendor/` | Logo, font, and vendored map parser with their license files |

Keep the diagram map and bundled airport data usable without a network connection. Test the street map and Kokoro separately with network access. Browser preferences and downloaded voice assets belong to the browser profile and site origin.

## Verify a change

1. Run `node --check` for each JavaScript file you changed. Node is only needed for this check.
2. Open `src/index.html` or use the Docker commands in the [README](../README.md). Start a new game at Heathrow and select **Diagram** for a check that uses bundled data. Confirm that the preview, setup selections, and game load without browser console errors.
3. Exercise the behavior you changed with the actual game controls. For UI changes, check light and dark themes and a narrow viewport. For movement or clearance changes, check a general aviation aircraft and a commercial aircraft when both are supported.
4. For Docker changes, use the container URL and check the homepage and representative JavaScript, stylesheet, and asset requests. GitHub Actions builds and smoke-tests the image on pull requests, manual runs, and default-branch pushes. Default-branch runs also publish the tested image to the GitHub Container Registry.

## Public deployment

Set `AIRSTRY_PUBLIC_URL` to the address visitors use to open the site. This sets the canonical URL and absolute social image URLs in the HTML delivered by Nginx. For example, substitute your own hostname in this command.

```sh
docker run --rm -p 8080:80 -e AIRSTRY_PUBLIC_URL=https://airstry.example/ ghcr.io/patrickklaeren/airstry:latest
```

Verify that the page source has the expected canonical URL and that a public request to its `og:image` URL returns the preview image.
