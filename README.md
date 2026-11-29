<h1 align="center">
  <img src="src/assets/airstry-logo.svg" width="280" alt="Airstry">
</h1>

<p align="center">
  An endless air traffic control and airport management game set at real-world airports.
</p>

<p align="center">
  <a href="#play">Play</a> ·
  <a href="#airport-management">Airport management</a> ·
  <a href="#build-and-host">Build and host</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#license">License</a>
</p>

[![Airstry’s San Francisco tower showing raised terminals, a 737 flying a base approach, and airport income](docs/images/tower.png)](docs/images/tower.png)

## Play

Open [`src/index.html`](src/index.html) in a recent browser. Choose **New game**, search for an airport by name, city, or code, and configure your tower. The bundled data covers more than 13,000 airports. Choose **Airport diagram** to play offline, or use the street map to see nearby roads and places.

Setup suggests runways based on wind. You can activate multiple arrival and departure runways, adjust the weather, and choose a traffic difficulty and collision mode. **Realistic** ends the session at the first collision. **Passive** lets the session continue after a collision. Set **Aircraft incidents** and **Airport incidents** independently to Off, Low, Medium, or High, and choose whether to allow **GA touch-and-go training**. These settings are also available in **Settings → Advanced gameplay** during play.

The interactive tutorial uses your live tower and highlights the controls as you work through clearances and airport operations. Restart it from **Settings → How to play → Restart tutorial**. The main menu’s **What’s changed** link opens the [Airstry 0.6 release notes](src/whats-changed.html).

### Work the tower

- **Departures** start at a stand. Clear pushback, route the aircraft along taxiways, then issue takeoff clearance. Aircraft queue behind traffic on their route. Hand off a departure within 30 simulated seconds of liftoff to avoid a delay fee.
- **Standard arrivals** receive a stand slot on first contact. Click an aircraft flying inbound or holding to aim a heading. Assign a speed and approach as needed, then clear it to land and taxi to a stand. Aircraft bank into turns and divert after a third go-around. Hand a diversion off to the next controller.
- **GA training** flights request one to three touch-and-goes. Clear each pass separately. The pilot stays in your circuit and requests a full-stop landing after the last pass.
- **Traffic** includes general aviation and commercial flights, from piston singles and twins to turboprops and widebody jets. Radar silhouettes distinguish aircraft families. Weather, runway condition, and traffic separation affect how smoothly flights can operate.
- **Aircraft incidents** include random arrival emergencies and takeoff configuration warnings. Emergency landings occupy the runway while response crews attend and escort the aircraft. After a rejected takeoff, clear the pilot to vacate using the farthest available exit in their takeoff direction.
- **Airport incidents** such as drone sightings and bird activity can suspend movements for up to 30 simulated seconds. A debris report closes the affected runway until a paid cleanup vehicle collects the debris and exits.
- **Winter operations** include snow buildup that can close a runway. Track snow levels and order plowing in **Operations**. The crew clears one runway at a time.

### Music

Open **Music** from the main menu or the tower header and pick a tile for hip-hop, funk, house, or lo-fi. Press **Play** to start. The player saves your selected track, volume, and loop setting in your browser. See the [music credits](#music-from-pixabay) below.

### Keyboard controls

| Key | Action |
| --- | --- |
| `W`, `A`, `S`, `D` | Pan the radar |
| `Tab` / `Shift+Tab` | Cycle through aircraft while focused on the radar or a flight in Traffic |
| `Space` | Issue the selected aircraft’s next clearance when it is marked with that shortcut |
| `Shift+Space` | Pause or resume the tower |
| `1`, `2`, `3`, `4` | Clear direct to land, assign base, assign downwind, or assign holding |
| `F` | Hold a taxiing aircraft or send an arrival around |
| `G` | Start assigning a heading |
| `Esc` | Cancel heading selection |

## Airport management

Your controller profile starts with **$25,000**. Takeoffs and landings earn fees. Incursions and commercial aircraft delays cost money and can hurt airport reputation. Gate leases provide recurring rent, and airlines consider their relationship with your airport when negotiating or renewing a contract.

The **Airport** panel shows your active airline contract count alongside your balance. Expand it to open **Finances** or **Manage airport** and review your transactions, forecast, maintenance crews, terminal shops, and leases.

Worn runway surfaces can cause missed approaches. The tower alerts you at **35%** runway condition and links directly to maintenance. At **25%** or below, the runway closes and can interrupt traffic and recurring income. In **Runway maintenance**, choose the condition you want to restore and check the price before paying. A partial repair can reopen a runway when your budget is tight.

Your saved profile continues at its assigned airport. Transferring to another airport resets the balance and reputation, and the new airport starts with fresh facilities and contracts. Your name, career record, and achievements carry over.

| Airport finances | Airline negotiations |
| --- | --- |
| [![Airstry finances showing an income chart, an operating forecast, and an itemized ledger](src/assets/releases/0.2/finances.png)](src/assets/releases/0.2/finances.png) | [![Japan Airlines gate lease negotiation showing counteroffers, walk-away risk, and projected net revenue](src/assets/releases/0.2/airline-contracts.png)](src/assets/releases/0.2/airline-contracts.png) |

## Build and host

Airstry is a static HTML, CSS, and JavaScript site. Serve [`src/`](src/) as the web root. The browser runs the simulation, so hosting only needs a static file server. The source is ready to serve without a frontend build or package install.

### Build the Docker image

From the repository root, run the following and open `http://localhost:8080`.

```sh
docker build -t airstry .
docker run --rm -p 127.0.0.1:8080:80 airstry
```

The image uses Nginx to serve `src/`. [GitHub Actions](.github/workflows/docker.yml) builds and smoke-tests pull requests and manual runs. Default-branch pushes and manual runs on the default branch also publish to `ghcr.io/patrickklaeren/airstry` with `latest` and `sha-<full-commit>` tags.

### Run the published image

With pull access to the GHCR package, save the following as `compose.yaml` and run `docker compose up -d`.

```yaml
services:
  airstry:
    image: ghcr.io/patrickklaeren/airstry:latest
    environment:
      AIRSTRY_PUBLIC_URL: https://airstry.example/
    ports:
      - "127.0.0.1:8080:80"
    restart: unless-stopped
```

Set `AIRSTRY_PUBLIC_URL` to your public address to populate canonical and social image URLs when Nginx starts. If your reverse proxy terminates HTTPS on the host, point its upstream at `http://127.0.0.1:8080`. For a proxy container on a shared Docker network, use `http://airstry:80` as the upstream.

## Architecture

AI generated or assisted with approximately 99% of Airstry’s development.

[`src/index.html`](src/index.html) loads classic scripts in dependency order. The interface sends player clearances to the simulation and renders each flight’s current status, route, and radio calls. The world and radar use airport-local coordinates. Camera movement and zoom are handled in the renderer.

| Source | Responsibility |
| --- | --- |
| [`src/simulation.js`](src/simulation.js) | Flight states, clearances, approach geometry, taxi routing, weather, incidents, and traffic spawning |
| [`src/app.js`](src/app.js) | Menu, tower controls, keyboard shortcuts, HUD, dialogs, and persistence wiring |
| [`src/airport-map.js`](src/airport-map.js) | Canvas 2D radar, aircraft and airport drawing, camera, cached terrain, and click targets |
| [`src/airports.js`](src/airports.js) and [`src/airports-data.js`](src/airports-data.js) | Airport search, runway and diagram geometry, and diversion alternates from the bundled snapshot |
| [`src/progression.js`](src/progression.js) | Controller profiles, transactions, runway wear and maintenance, airline leases, and negotiations |
| [`src/tutorial.js`](src/tutorial.js) | Live tutorial steps and the version used to store completion |
| [`src/openmap.js`](src/openmap.js) and [`src/street-map.js`](src/street-map.js) | Optional street-map vector tiles and basemap rendering |
| [`src/radio-speech.js`](src/radio-speech.js) and [`src/radio-kokoro.js`](src/radio-kokoro.js) | Browser speech, radio effects, and optional Kokoro speech synthesis in a worker |

Profiles, preferences, and tutorial completion use browser `localStorage`. The current flights and their clearances live in memory. Continuing after a reload starts a fresh tower session at the saved airport with its economic progress. The optional Kokoro voice pack downloads about 118 MB to IndexedDB and generates speech locally once installed.

### Verify a change

Use Node.js to check the syntax of the JavaScript files you changed.

```sh
node --check src/simulation.js
node --check src/airport-map.js
node --check src/app.js
```

For gameplay changes, start a tower in **Airport diagram** mode and verify the flight state, radar route, and radio log through the normal controls. For interface changes, check both themes and a narrow viewport. The [development guide](docs/DEVELOPMENT.md) covers verification and Docker deployment. See the [UI guidelines](docs/UI-GUIDELINES.md) for styling and interaction conventions.

## License

Airstry’s original project materials are available under the [MIT License](LICENSE). Third-party assets and dependencies retain their own terms.

- Airport and runway records come from the [public-domain OurAirports data](https://ourairports.com/data/). The source snapshot documents the airport records and derived time zones.
- Street maps use [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/), with data from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map attribution appears in the game.
- The bundled [Roboto font](src/assets/roboto-OFL.txt) and [vector tile decoder](src/vendor/vector-tile-LICENSES.txt) have separate license notices. The optional [Kokoro ONNX voice model](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) is downloaded from its upstream distribution.

### Music from Pixabay

The soundtrack uses the [Pixabay Content License](https://pixabay.com/service/license-summary/). Track credits are also available in **About** and [alongside the music assets](src/assets/music/ATTRIBUTION.md).

| Track | Artist | Source |
| --- | --- | --- |
| Hip-hop | [Alexandr Kazantsev](https://pixabay.com/users/greenrocketaudio-57483102/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641491) | [Pixabay](https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641491) |
| Funk | [Alexandr Kazantsev](https://pixabay.com/users/greenrocketaudio-57483102/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641488) | [Pixabay](https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641488) |
| House | [fugu_vibes](https://pixabay.com/users/fugu_vibes-20193862/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641903) | [Pixabay](https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641903) |
| Lo-fi | [Osynthw](https://pixabay.com/users/osynthw-50380892/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641460) | [Pixabay](https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=641460) |
