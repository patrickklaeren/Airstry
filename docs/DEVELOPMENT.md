# Development and verification

Airstry is a static browser game. `src/index.html` loads the styles and scripts directly in dependency order. There is no package install or frontend compilation. The Docker image serves `src/` at `/`.

## Source layout

| Location | Responsibility |
| --- | --- |
| `src/index.html`, `src/styles.css`, `src/app.js` | Menu and airport setup, game controls, settings, and session state wiring |
| `src/whats-changed.html`, `src/assets/releases/` | Player-facing release history and screenshots |
| `src/simulation.js`, `src/menu-demo.js` | Aircraft, weather, clearances, traffic rules, and the autonomous menu and setup previews |
| `src/progression.js` | Browser-local controller profile, financial ledger, airport assets, runway condition, and airline contracts |
| `src/tutorial.js` | Guided tower lessons, step completion, and tutorial version |
| `src/airports.js`, `src/airports-data.js` | Airport lookup and geometry, featured layouts, and the bundled OurAirports data snapshot |
| `src/airport-map.js`, `src/openmap.js`, `src/street-map.js`, `src/weather-effects.js` | Radar rendering, camera, map selection targets, street-map tiles, and weather overlays |
| `src/airport-builder.js`, `src/airport-builder-ui.js`, `src/custom-geography.js` | Custom airport layout and construction, plus offline geography generated from the saved site seed |
| `src/radio-speech.js`, `src/radio-kokoro.js` | Device speech and the optional downloaded Kokoro voice pack |
| `src/manifest.webmanifest`, `src/pwa.js`, `src/service-worker.js` | Home-screen installation and offline game assets |
| `src/assets/`, `src/vendor/` | Logo, font, and vendored map parser with their license files |

Keep the diagram, generated custom map, and bundled airport data usable without a network connection. Test the real-world street map and Kokoro separately with network access. Browser preferences and downloaded voice assets belong to the browser profile and site origin.

Only live tower sessions advance progression. When testing a new airport, confirm the starting profile, complete a runway movement, and check the ledger. The Airport dialog pauses the live session across its tabs. After reloading, Continue restores the live shift, including flights, clearances and runway work, at the saved simulation time. Verify that a paid service resumes without a second charge. Check that cancelling a transfer preserves the shift and that confirming one resets the finances and airport operations. Delete profile in the Profile dialog clears the saved career after confirmation.

The tutorial uses the active session. Verify flight lessons using successful clearances and check that review lessons highlight Finances and Airline contracts in the Airport dialog, runway maintenance in Operations, and the controls in Settings. Completion and skipping are stored separately from the profile under `airstry-tutorial`. Bump `AirstryTutorial.version` when a release should show the tutorial again to players who completed or skipped a previous version.

## Verify a change

1. Run `node --check` for each JavaScript file you changed and `node --test tests/*.test.js` for the simulation regressions. These checks use Node’s built-in test runner and require no package install.
2. Open `src/index.html` or use the Docker commands in the [README](../README.md). Start a new game at Heathrow and select **Diagram** for a check that uses bundled data. Confirm that the preview, setup selections, and game load without browser console errors.
3. Exercise the behavior you changed with the actual game controls. For UI changes, check light and dark themes and a narrow viewport. For movement or clearance changes, check a general aviation aircraft and a commercial aircraft when both are supported.
4. For Docker changes, use the container URL and check the homepage and representative JavaScript, stylesheet, and asset requests. GitHub Actions builds and smoke-tests the image on pull requests, manual runs, and default-branch pushes. Default-branch runs also publish the tested image to the GitHub Container Registry.

For changes to installation or offline assets, use HTTPS or localhost. Load the sandbox online, wait for the service worker to control the page, then reload offline and start a session in **Airport diagram**. Keep the service worker’s offline asset list in sync when adding a script or stylesheet to `index.html`. Docker fingerprints the core files so a new worker can cache a complete version before it takes over.

## Public deployment

Set `AIRSTRY_PUBLIC_URL` to the address visitors use to open the site. This sets the canonical URL and absolute social image URLs in the HTML delivered by Nginx. For example, substitute your own hostname in this command.

```sh
docker run --rm -p 8080:80 -e AIRSTRY_PUBLIC_URL=https://airstry.example/ ghcr.io/patrickklaeren/airstry:latest
```

Verify that the page source has the expected canonical URL and that a public request to its `og:image` URL returns the preview image.
