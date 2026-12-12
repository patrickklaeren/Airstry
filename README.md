<h1 align="center">
  <img src="src/assets/airstry-logo.svg" width="280" alt="Airstry">
</h1>

<p align="center">
  An airport operations management game. Build your own airfield or run a real-world airport, manage flights, and keep the airport earning.
</p>

<p align="center">
  <a href="#play">Play</a> ·
  <a href="#build-an-airport">Build an airport</a> ·
  <a href="#airport-management">Airport management</a> ·
  <a href="#build-and-host">Build and host</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#license">License</a>
</p>

[![Maple Point’s radar in dark mode, with a glazed control tower, departures at the stands, and the Airport and Traffic panels](src/assets/releases/0.7/custom-airport-operations.png)](src/assets/releases/0.7/custom-airport-operations.png)

## Play

Open [`src/index.html`](src/index.html) in a recent browser. Start a custom airport from a blank site or take over a real-world airport. The main menu’s **What’s changed** link opens the [Airstry 0.19 release notes](src/whats-changed.html#version-0-19).

### Install on your home screen

Open the hosted game over HTTPS. On Android, open Chrome’s menu and choose **Install** or **Add to home screen**. On iPhone or iPad, open Safari and choose **Share → Add to Home Screen**, then enable **Open as Web App** if offered. [Chrome installation guide](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid) · [Safari installation guide](https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iphea86e5236/ios)

After the game loads online, Airport diagram and generated custom maps are available offline. Real-world street tiles, music, and voice pack downloads use the network. Use `http://localhost:8080` to test installation with the local Docker image.

### Build an airport

Choose **Build an airport** to start with **$100,000**. Name your airport and place a terminal, a control tower, at least three gates, a connected taxiway network, and a runway at least 700 m long. Place the gates beside a terminal and close enough to connect to a taxiway. Connect a taxiway to at least one end of each runway.

Runways cost **$20 per metre** and taxiways cost **$11 per metre**. Pick two endpoints to see the price as you plan. Press **R** to rotate a selected piece, or right-click to cancel placement. Use **Select** to inspect a building, pay for an upgrade, or remove a piece for half its original construction cost. The requirements checklist tracks what’s left before you can choose **Finish building**.

On an empty site, **Quick build simple airfield** creates a connected starter layout from your construction budget. You can edit it or choose **Finish building** to start playing.

Custom airfields have a generated street map with fictional settlements and roads. The region stays the same when you reload or edit the site, and access roads adapt to your airport layout. The map works offline. In the tower’s display settings, you can switch to **Airport diagram**.

Connect a terminal to a gate with a **jet bridge**, or link two terminals with a **ground walkway** or **suspended walkway**. Build small, medium, or large parking lots to add parking spaces. Terminals and parking increase passenger capacity, which improves airline relationships and raises rent on new or renewed leases. See the breakdown under **Airport → Manage airport**.

**Build** pauses a running custom tower and opens construction tools on the same radar at the current pan and zoom. **Finish building** applies your edits and resumes the same traffic, clearances, and finances. Wait until aircraft and service vehicles clear before removing pavement or stands they are using. Custom airports show terminals with skylights and glazed façades alongside tapered control towers with octagonal cabs.

[![A custom airfield under construction with terminals, parking lots, and ground and suspended walkways](src/assets/releases/0.9/passenger-facilities.png)](src/assets/releases/0.9/passenger-facilities.png)

### Run a real-world airport

Choose **New game**, search for an airport by name, city, or code, and configure your tower. The bundled data covers more than 13,000 airports. Choose **Airport diagram** to play offline, or use the street map to see nearby roads and places.

Setup suggests runways based on wind. You can activate multiple arrival and departure runways, adjust the weather, and choose a traffic difficulty and collision mode. **Realistic** ends the session at the first collision. **Passive** lets the session continue after a collision. Set **Aircraft incidents** and **Airport incidents** independently to Off, Low, Medium, or High, and choose whether to allow **GA touch-and-go training**. These settings are also available in **Settings → Advanced gameplay** during play.

Choose **Replay collision** on the radar in Passive mode or on the Game over screen in Realistic mode. Step back from impact to review up to two earlier radar snapshots, aircraft routes, and radio calls. Closing the replay returns you to the same session state.

The interactive tutorial uses your live tower and highlights the controls as you work through clearances and airport operations. Restart it from **Settings → How to play → Restart tutorial**.

### Work the tower

Select an aircraft on the angled radar to open **Clearance**. Expand **Traffic** to see arrivals and departures together. On narrow screens, **Clearance** opens above the Airport and Traffic rows, and tapping empty radar space dismisses it at the current pan and zoom. Drag with one finger to pan and pinch with two to zoom.

- **Departures** usually start at a stand. Each tower session opens with a small number of departures, sometimes with one ready to taxi or holding short. The first arrival calls in after 30–60 simulated seconds. Clear pushback, then click a highlighted taxiway label or waypoint on the radar to taxi there and hold. Click a highlighted departure runway label to taxi to its holding point, then issue takeoff clearance. Aircraft turn progressively, yield at taxiway junctions, and move forward in the hold-short queue as space opens. Red stop bars mark runway entries, flanked by flashing amber guard lights. Space out takeoffs to avoid wake turbulence and a reduced climb rate. The wake advisory accounts for the class of both aircraft. Hand off a departure within 30 simulated seconds of liftoff to avoid a delay fee. It remains on radar briefly as background traffic.
- **Standard arrivals** enter from all directions and receive a stand slot on first contact. Select an aircraft and choose **Heading** or press **G** to vector it. Assign an altitude and approach as needed, then clear it to land and taxi to a stand. The first landing clearance starts a sequence for that runway. Subsequent arrivals assigned to an approach join in instruction order. They adjust speed or hold for spacing, while a manual speed, heading, or hold takes precedence. Aircraft change altitude gradually and go around if they are too high to land. Aircraft bank into turns and divert after a third go-around. Hand a diversion off to the next controller.
- **Arrival fuel** starts at 70–85 minutes of endurance, including a conservative 45-minute reserve benchmark based on [U.S. IFR fuel requirements](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-B/section-91.167) and [domestic airline fuel requirements](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-121/subpart-U/section-121.639). Aircraft use four minutes of fuel per simulated minute in the air. A minimum-fuel advisory comes before a fuel emergency, and fuel exhaustion causes a crash.
- **GA training** flights request one to three touch-and-goes. Clear each pass separately. The pilot stays in your circuit and requests a full-stop landing after the last pass.
- **Traffic** includes general aviation and commercial flights, from piston singles and twins to turboprops and widebody jets. Radar silhouettes distinguish aircraft families. Weather, runway condition, and traffic separation affect how smoothly flights can operate.
- **Aircraft incidents** include emergencies during approach, priority returns after takeoff, and stand requests for passenger emergencies or faults. After a rejected takeoff, clear the pilot to vacate before issuing onward taxi instructions. Overruns and veer-offs close the runway while recovery crews tow the aircraft clear. Emergency arrivals are exempt from delay fees, and unresolved fuel or flight-control emergencies can end in a crash.
- **Airport incidents** such as drone sightings, bird activity, and disabled vehicles can suspend movements for up to 30 simulated seconds. The alert gives the location and countdown. Select **Show on radar** to find the hazard. A debris report closes the affected runway until a paid cleanup vehicle collects the debris and exits.
- **Military exercises** temporarily restrict part of the airspace away from the airport. Select the exercise alert to locate it on radar and vector traffic around the marked area. Set background flight density in **Settings → Advanced gameplay → Ambient traffic**.
- **Winter operations** include snow buildup that can close a runway. Track snow levels and order plowing in **Operations**. The crew clears one runway at a time.
- **Evening operations** switch on runway, taxiway, apron, and aircraft lights from **18:00 to 06:00** local tower time. A green and white beacon marks the airport, and taxiing aircraft cast a beam ahead of the nose.

### Sound options

Open **Sound options** from the main menu or the tower header. Choose a track or press **Random** to play a different one. **Play endless random** keeps choosing another track each time one ends. **Loop track** repeats the selected track. Set separate music and spoken radio volumes and manage your voice and Kokoro settings in the same panel. Click or tap outside the panel to close it. The game saves your sound preferences in your browser. Music that was playing pauses and resumes with the game. See the [music credits](#music-from-pixabay) below.

Enable **Cinematic aircraft incidents** in tower setup or **Settings → Advanced gameplay**. The radar eases toward a priority arrival and plays the emergency soundtrack until touchdown. Any music that was playing resumes from where it paused. The cue uses the Music volume setting.

### Cheat codes

Enter a code in **Settings → Cheat code** while running a tower. Codes can be used repeatedly with no cooldown. The first successful cheat freezes achievement progress for that save and preserves achievements already earned.

| Code | Effect |
| --- | --- |
| `motherlode` | Adds $50,000 to the airport balance. |
| `7700` | Spawns an aircraft declaring a random emergency and requesting a priority landing. |
| `standstill` | Starts a random airport incident. Repeated movement holds extend the time remaining. |
| `day` | Sets the tower clock to 12:00 local. |
| `night` | Sets the tower clock to 22:00 local. |
| `dev1` | Puts two aircraft on opposing headings at the same altitude. Vector one to avoid a collision, or let them collide and inspect the replay. |
| `dev2` | Loads heavy traffic with inbound aircraft and departures at available stands. |
| `dev3` | Places one departure on the runway, lined up and waiting for takeoff clearance. |
| `dev4` | Queues multiple departures at the same runway. Clear the lead aircraft to watch the queue move up. |

The `dev` scenarios replace the current tower traffic at your airport. Settings stays open and the simulation stays paused while a scenario loads. Close Settings to return to the radar.

### Keyboard controls

| Key | Action |
| --- | --- |
| `W`, `A`, `S`, `D` | Pan the radar |
| `↑` / `↓` | Cycle through aircraft while focused on the radar or a flight in Traffic |
| `Tab` / `Shift+Tab` | Move between controls |
| `←` / `→`, then `Enter` | Cycle through visible taxi targets and issue taxi clearance while focused on the radar |
| `Space` | Issue the selected aircraft’s next clearance when it is marked with that shortcut |
| `Shift+Space` | Pause or resume the tower |
| `1`, `2`, `3`, `4` | Clear direct to land, assign base, assign downwind, or assign holding |
| `F` | Hold a taxiing aircraft or send an arrival around |
| `G` | Start assigning a heading |
| `Esc` | Cancel heading selection or building placement |
| `R` | Rotate a selected piece in Build mode |
| `Delete`, then `Enter` | Remove a selected piece in Build mode |
| Arrow keys, `Enter` | Move the build cursor, then place or select a piece while focused on the radar in Build mode |

## Airport management

Takeoffs and landings earn fees. Incursions and flight delays cost money and can hurt airport reputation. Gate leases provide recurring rent, and airlines consider their relationship with your airport when negotiating or renewing a contract. A real-world assignment begins with **$25,000**. At a custom airport, construction and operations draw from one balance.

Cancelling a departure at its stand normally costs **$1,500** and **6 airport reputation points**. Diverting an arrival normally costs **$3,500** and **12 airport reputation points**. Both penalties are waived for VFR-only flights during IFR conditions. Any flight also qualifies for a **weather waiver** when visibility is below its landing minimum for a diversion or its takeoff minimum for a cancellation.

An unhandled arrival that leaves the sector incurs the diversion penalty unless it is a VFR-only flight in IFR conditions. Losing a commercial arrival also lowers its airline's relationship score. A military airspace violation costs **$5,000** and **18 airport reputation points**. These penalties appear in Finances.

The **Airport** sidebar shows your balance, active airline contracts, and recurring income and expenses. Gate rent and shop income pause when arrivals or departures have no usable runway. Wages continue. Open **Airport** in the footer for **Finances**, **Manage airport**, and **Airline contracts**, where you can review leases and browse bids. Open **Profile → Achievements** to see your milestones.

Select the footer star to read fictional passenger reviews. They appear every few simulated minutes and can point to improvements like adding shops or keeping delays down.

Open **Relationship history** on a contract or select an airline’s relationship score in **Airline bids** to see which flights and other events changed its score. The contracts tab shows each airline’s relationship score and mood and suggests ways to improve it. During negotiations, you can fill the offer field with the airline’s latest counteroffer plus 10 percentage points, up to the offer limit.

Hire a **Contracts manager** under **Airport → Airline contracts** for **$3,000** plus **$425 every two simulated minutes**. The manager negotiates at irregular intervals during play, pursuing renewals and new leases. Airlines can walk away or sign at a higher or lower rent. Signed renewals change rent when the current lease ends. The contracts tab shows recent outcomes, and you can still negotiate directly or dismiss the manager.

Start a **Marketing campaign** from **Airport → Manage airport** and set a budget from **$1,000 to $150,000**. A bigger budget improves your odds of a positive reception, though any campaign can backfire. The cost appears in Finances. The newspaper shows how the local area and the wider public reacted and how their response affected airport reputation and airline relationships. Wait five minutes of tower time before launching another campaign.

Worn runway surfaces can cause missed approaches. The tower alerts you at **35%** runway condition and links directly to maintenance. At **25%** or below, the runway closes and can interrupt traffic and recurring income. Open **Operations → Runway maintenance** to choose a target and preview the cost and estimated closure. A larger repair takes longer in simulated time. **Dispatch repair** sends a vehicle that waits for the runway to clear and closes both directions until the work is done and the vehicle exits. A partial repair can restore the surface to service when your budget is tight.

Your custom layout, finances, and career progress save separately from your real-world career. Choose **Continue building** to reopen your saved layout. Your real-world profile continues at its assigned airport. Each career can be played in one browser tab at a time. Return to the main menu to open it in another tab. Transferring to another real-world airport resets the balance and reputation, and the new airport starts with fresh facilities and contracts. Your name, career record, and achievements carry over.

| Airport finances | Airline negotiations |
| --- | --- |
| [![Airstry finances showing an income chart, an operating forecast, and an itemized ledger](src/assets/releases/0.2/finances.png)](src/assets/releases/0.2/finances.png) | [![Japan Airlines gate lease negotiation showing counteroffers, walk-away risk, and projected net revenue](src/assets/releases/0.2/airline-contracts.png)](src/assets/releases/0.2/airline-contracts.png) |

### Custom airport services

Pay to unlock a facility type, then select a site and pay to build it. Hangars, airport operations centers, and fire stations need taxiway access. Police stations can also serve the airport from near a terminal.

| Facility | Operational effect |
| --- | --- |
| Airport operations center | Enables paid snow plowing and debris cleanup. Upgrades speed up the crews. |
| Fire station | Sends local crews to aircraft emergencies and shortens the response. Off-site crews respond if you have yet to build a station. |
| Police station | Shortens drone and wildlife movement holds. |
| Hangar | Speeds up general aviation pushback. |
| Terminal and control tower | Terminal upgrades give commercial departures more time on the ground. Tower upgrades give earlier collision warnings. |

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

[`src/index.html`](src/index.html) loads classic scripts in dependency order. The interface sends player clearances to the simulation and renders each flight’s current status, route, and radio calls. Construction and traffic share airport-local coordinates, a Canvas radar, and a camera.

| Source | Responsibility |
| --- | --- |
| [`src/simulation.js`](src/simulation.js) | Flight states, clearances, approach geometry, taxi routing, weather, incidents, and airport service dispatch |
| [`src/app.js`](src/app.js) | Menu, tower controls, keyboard shortcuts, HUD, dialogs, and persistence wiring |
| [`src/airport-map.js`](src/airport-map.js) | Canvas 2D radar, aircraft and isometric buildings, camera, cached terrain, and click targets |
| [`src/airports.js`](src/airports.js) and [`src/airports-data.js`](src/airports-data.js) | Airport search, runway and diagram geometry, and diversion alternates from the bundled snapshot |
| [`src/airport-builder.js`](src/airport-builder.js) and [`src/airport-builder-ui.js`](src/airport-builder-ui.js) | Construction costs, fit and connectivity checks, facility upgrades, layout conversion for the simulation, and build controls |
| [`src/progression.js`](src/progression.js) | Controller profiles, transactions, runway wear and maintenance, airline leases, and negotiations |
| [`src/tutorial.js`](src/tutorial.js) | Live tutorial steps and the version used to store completion |
| [`src/openmap.js`](src/openmap.js) and [`src/street-map.js`](src/street-map.js) | Optional street-map vector tiles and basemap rendering |
| [`src/radio-speech.js`](src/radio-speech.js) and [`src/radio-kokoro.js`](src/radio-kokoro.js) | Browser speech, radio effects, and optional Kokoro speech synthesis in a worker |

The custom layout, airport profiles, live shifts, preferences, and tutorial completion use browser `localStorage`. Continue restores the airport's flights, clearances, weather and runway work at the saved simulation time. The optional Kokoro voice pack downloads about 118 MB to IndexedDB and generates speech locally once installed.

### Verify a change

Use Node.js to check the syntax of the JavaScript files you changed.

```sh
node --check src/simulation.js
node --check src/airport-map.js
node --check src/airport-builder.js
node --check src/airport-builder-ui.js
node --check src/app.js
```

For gameplay changes, start a tower in **Airport diagram** mode and verify the flight state, radar route, and radio log through the normal controls. For construction changes, build a connected layout, check the ledger and readiness requirements, then switch to tower mode and reload the save. For interface changes, check both themes and a narrow viewport. The [development guide](docs/DEVELOPMENT.md) covers verification and Docker deployment. See the [UI guidelines](docs/UI-GUIDELINES.md) for styling and interaction conventions.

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
| Synth | [JonasBlakewood](https://pixabay.com/users/jonasblakewood-48502311/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=618629) | [Pixabay](https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=618629) |
| Future | [Dmitrii Kolesnikov](https://pixabay.com/users/the_mountain-3616498/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=159125) | [Pixabay](https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=159125) |
| Tense (emergency soundtrack) | [Yevhen Astafiev](https://pixabay.com/users/yevhenastafiev-52618283/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=415584) | [Pixabay](https://pixabay.com/music/build-up-scenes-tense-tense-thriller-415584/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=415584) |
