<h1 align="center">
  <img src="src/assets/airstry-logo.svg" width="280" alt="Airstry">
</h1>

<p align="center">
  <strong>Build your airport. Run the tower.</strong><br>
  An open-source airport management game for your browser.
</p>

<p align="center">
  <a href="#play">Play</a> ·
  <a href="#build-an-airport">Build an airport</a> ·
  <a href="#work-the-tower">Work the tower</a> ·
  <a href="#airport-management">Airport management</a> ·
  <a href="#build-and-host">Build and host</a> ·
  <a href="#latest-release">Latest release</a>
</p>

[![Heathrow at night with Lufthansa 2542 taxiing to runway 09R, a highlighted route and a wake turbulence caution in the Clearance panel](docs/images/tower.png)](docs/images/tower.png)

It’s 21:04 at Heathrow. A Cessna has just lifted off from runway 09R and Lufthansa 2542 is taxiing out behind it. The wake caution clears in four seconds. You have 27 seconds left to hand off the Cessna.

In Airstry, you run both sides of the airport. Sequence arrivals, guide departures and send crews to clear a blocked runway. Between flights, negotiate gate leases and decide how much of the next rent payment to spend on repairs. Each shift is open-ended and saves in your browser.

## Play

Download or clone the repository and open the local [`src/index.html`](src/index.html) in a recent browser. There’s no package install or build step. You can also [host it with Docker](#build-and-host).

| Start a career | First steps |
| --- | --- |
| **Real-world airport** | Choose **New game**, search for **EGLL** and select London Heathrow. Choose **Next**, then **Airport diagram** and **Start game**. You start with **$25,000** and existing airline contracts. |
| **Custom airport** | Choose **Build an airport** and name your site. Spend your **$100,000** on a layout of your own, or choose **Quick build simple airfield** and then **Finish building**. The remaining money funds operations. |

The tutorial walks you through your first clearances, finances and maintenance in your live game. Restart it from **Settings → How to play → Restart tutorial**. For a quieter shift, move traffic difficulty towards **Calm** in **Settings → Advanced gameplay**. See the [keyboard controls](#keyboard-controls) for shortcuts.

### Latest release

**Airstry 0.23** brings a hand-mapped [London Heathrow](src/aerodromes.html) and more control over departures. Pick a full-length takeoff or compare the runway remaining at each intersection. At the holding point, choose **Line up and wait** to put the aircraft on the runway while you decide when to release it.

[![Lufthansa 2530 lined up at A7 on Heathrow runway 27R with Clear takeoff and Vacate runway available](src/assets/releases/0.23/line-up-and-wait.png)](src/assets/releases/0.23/line-up-and-wait.png)

Arrivals can [turn off earlier](src/assets/releases/0.23/runway-exit.png) when speed and traffic permit. The radar pans and zooms more smoothly at busy airports. We also fixed reversed wind suggestions and a departure deadline that reset on returning to stand. See [What’s changed](src/whats-changed.html#version-0-23) for the full release history.

### Install on your home screen

Open the hosted game over HTTPS. On Android, open Chrome’s menu and choose **Install** or **Add to home screen**. On iPhone or iPad, open Safari and choose **Share → Add to Home Screen**, then enable **Open as Web App** if offered. [Chrome installation guide](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid) · [Safari installation guide](https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iphea86e5236/ios)

After the game loads online, Airport diagram and generated custom maps are available offline. Real-world street tiles, music, and voice pack downloads use the network. Use `http://localhost:8080` to test installation with the local Docker image.

### Build an airport

Place a terminal, a control tower, at least three gates, a connected taxiway network and a runway at least 700 m long. Put gates beside the terminal and connect them to the taxiways. A taxiway must reach at least one end of each runway.

[![Maple Point in Build tools with two terminals linked by a suspended walkway, two jet bridges, four gates and runway 09/27](docs/images/builder.png)](docs/images/builder.png)

*Maple Point can open with $606 left. Building the second terminal later would leave more cash for the first runway repair.*

Runways cost **$20 per metre** and taxiways cost **$11 per metre**. Pick two endpoints to see the price as you plan. Press **R** to rotate a selected piece, or right-click to cancel placement. Use **Select** to inspect a building, pay for an upgrade, or remove a piece for half its original construction cost. The requirements checklist tracks what’s left before you can choose **Finish building**.

Custom airfields have a generated street map with fictional settlements and roads. The region stays the same when you reload or edit the site, and access roads adapt to your airport layout. The map works offline. In the tower’s display settings, you can switch to **Airport diagram**.

Connect a terminal to a gate with a **jet bridge**, or link two terminals with a **ground walkway** or **suspended walkway**. Build small, medium, or large parking lots to add parking spaces. Terminals and parking increase passenger capacity, which improves airline relationships and raises rent on new or renewed leases. See the breakdown under **Airport → Manage airport**.

**Build** pauses a running custom tower and opens construction tools on the same radar. Wait until aircraft and service vehicles clear before removing pavement or stands they are using. **Finish building** resumes the same flights and clearances.

**Check your leases before you rebuild.** If a change cuts passenger capacity, removes commercial stands or limits which aircraft the airport can accommodate, the game previews the impact on each airline. Choosing **Finish anyway** applies a 30-point relationship penalty to affected airlines and can trigger cancellations and termination fees.

### Run a real-world airport

Search more than 13,000 airports by name, city or code. Choose **Airport diagram** to play offline, or use the street map to see nearby roads and towns. Most airports use generated taxiways and stands around real runways. San Francisco (KSFO) has its own ground layout.

Open [Curated aerodromes](src/aerodromes.html) from the main menu to preview **London Heathrow (EGLL)**, then select **Choose Heathrow**. The layout follows the UK AIP aerodrome chart AD 2-EGLL-2-1 dated 26 November 2026, with 43 representative stands and simplified taxi routes. Saved shifts keep their original layout.

[![Heathrow’s Terminal 4 south of runway 27L, with Lufthansa 2530 waiting for clearance to cross on the way to 27R](docs/images/heathrow.png)](docs/images/heathrow.png)

Setup suggests runways based on wind. You can activate multiple arrival and departure runways, adjust the weather, and choose a traffic difficulty and collision mode. **Realistic** ends the session at the first collision. **Passive** lets the session continue after a collision. Set **Aircraft incidents** and **Airport incidents** independently to Off, Low, Medium, or High, and choose whether to allow **GA touch-and-go training**. These settings are also available in **Settings → Advanced gameplay** during play.

Choose **Replay collision** on the radar in Passive mode or on the Game over screen in Realistic mode. Step back from impact to review up to two earlier radar snapshots, aircraft routes, and radio calls. Closing the replay returns you to the same session state.

Each collision costs two tower safety points and caps that shift’s score at 4/5. Airport reputation and passenger reviews have their own ratings.

## Work the tower

Select an aircraft on the radar to open **Clearance**. Use the arrows beside the callsign to switch flights or expand **Traffic** to see arrivals and departures together. On phones, tapping a flight closes the list and opens its controls. Tap **×** beside the callsign or tap empty radar space to deselect the aircraft. Drag with one finger to pan, pinch with two to zoom and tap the compass to recenter the airport.

Click a runway label with **no aircraft selected** to change its arrival and departure roles. With an aircraft selected, the same label can issue a taxi or landing clearance.

| San Francisco by day | Heathrow after dark |
| --- | --- |
| [![Glass concourses and curved taxiways around San Francisco’s tower](src/assets/releases/0.19/san-francisco-terminal.png)](src/assets/releases/0.19/san-francisco-terminal.png) | [![Heathrow’s illuminated stands, wingtip lights and red stop bars at A1](src/assets/releases/0.19/heathrow-night.png)](src/assets/releases/0.19/heathrow-night.png) |

### From stand to handoff

New shifts open with a few departures on the ground. One may already be ready to taxi or holding short. The first arrival calls in after 30–60 simulated seconds.

1. **Clear pushback.** Select a parked aircraft. On singles, twins and turboprops, watch the propellers start spinning as the aircraft leaves the stand.
2. **Assign a taxi route.** Click a runway label for a full-length departure. For an intersection departure, click a blue diamond or open **Intersections** in Clearance to compare the runway remaining at each entry. Only reachable entries with enough runway for the aircraft type appear. The pilot taxis to the selected stop bar and holds short. You can also taxi in stages via taxiway labels and waypoints, or hold a flight and change its route.
3. **Choose when to depart.** Check the runway, final approach and wake advisory. **Clear takeoff** works during taxi or at the holding point. To enter the runway and stop, choose **Line up and wait** at the front of the queue. The pilot reports when lined up and an amber outline marks the occupied runway. Choose **Clear takeoff** to release the aircraft or **Vacate runway** to taxi clear.
4. **Hand off to departure** within 30 simulated seconds of liftoff to avoid a $425 delay fee. The aircraft continues on its heading and stays visible briefly as background traffic.

**Runway crossings need separate clearance in both directions.** The solid taxi route ends at the next hold. The dashed amber section shows the onward route. At Heathrow, a departure from Terminal 4 bound for 27R can request a crossing of 27L. Check traffic, then choose **Cross 27L** or press **Space**. Green lights replace the red stop bar and the pilot follows the remaining route. Takeoff clearance still applies to the assigned departure runway only.

If the runway closes before the aircraft enters, the pilot holds short. Reroute the aircraft or give fresh crossing clearance once the runway reopens. Each aircraft in the queue needs its own clearance.

Returning a commercial departure to its stand voluntarily keeps the original takeoff deadline. Once overdue, the flight incurs another delay fee every 30 simulated seconds, including time at the stand.

### From approach to stand

Arrivals come from all directions and get a stand deadline on first contact. Select a flight to choose an approach. Open **More** to change speed, altitude or heading, or divert the flight. Press **G** and draw a heading on the radar to steer it around traffic. If weather rules out landing and the aircraft has no landing clearance, **Divert** appears on its own with a weather waiver.

Click an eligible runway label to assign it and clear the aircraft to land. The first clearance starts a sequence for that runway. Later arrivals join in instruction order and adjust speed or hold for spacing. A manual speed can change the order on final. Choose **More → Auto spacing** to return speed control to the pilot without cancelling the approach.

Pilots take the first clear turn-off they can make given their aircraft type, touchdown speed, wind and turn angle. A departure waiting at an exit can make the arrival roll farther. Check Clearance for the planned exit and the radio for the pilot's report, then clear the aircraft to taxi to its stand.

- **Missed approaches** can happen if an aircraft is still too high to land. Give it time to climb away before planning another approach. After three go-arounds, the pilot diverts and needs a handoff.
- **Diverted aircraft** show a sector exit countdown after turning. Hand them off before they leave. If you miss the handoff, Center takes over at the boundary and you lose half a tower safety point. The flight can no longer run out of fuel under your control.
- **Arrival fuel** starts at 70–85 minutes of endurance, including a conservative 45-minute reserve benchmark based on [U.S. IFR fuel requirements](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-B/section-91.167) and [domestic airline fuel requirements](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-121/subpart-U/section-121.639). Aircraft use four minutes of fuel per simulated minute in the air. A minimum-fuel advisory comes before a fuel emergency, and fuel exhaustion causes a crash.
- **GA training** flights request one to three touch-and-goes. Clear each pass separately. The pilot stays in your circuit and requests a full-stop landing after the last pass.

### On the apron

Zoom in to see airline liveries, individual paint schemes on general aviation aircraft and the lights on each wingtip. Baggage tugs, catering trucks and service vans work around the stands. They never need clearance or block your aircraft.

[![A baggage tug and catering truck beside the gates at Heathrow, with a Lufthansa A321 parked at A7](src/assets/releases/0.19/ground-handling.png)](src/assets/releases/0.19/ground-handling.png)

### Weather and incidents

- **Low visibility** can prevent landing before it stops takeoffs. Look for **weather waiver** on **Divert** or **Cancel departure**. If a departure has already pushed back, send it back to its stand to cancel. [See how the penalties work](#airport-management).
- **Aircraft incidents** include emergencies during approach, priority returns after takeoff, and stand requests for passenger emergencies or faults. After a rejected takeoff, clear the pilot to vacate before issuing onward taxi instructions. Overruns and veer-offs close the runway while recovery crews tow the aircraft clear. Emergency arrivals are exempt from delay fees, and unresolved fuel or flight-control emergencies can end in a crash.
- **Airport incidents** such as drone sightings, bird activity, and disabled vehicles can suspend movements for up to 30 simulated seconds. The alert gives the location and countdown. Select **Show on radar** to find the hazard. A debris report closes the affected runway until a paid cleanup vehicle collects the debris and exits.
- **Military exercises** temporarily restrict part of the airspace away from the airport. Select the exercise alert to locate it on radar and vector traffic around the marked area. Set background flight density in **Settings → Advanced gameplay → Ambient traffic**.
- **Winter operations** include snow buildup that can close a runway. Track snow levels and order plowing in **Operations**. The crew clears one runway at a time.
- **Evening operations** switch on runway, taxiway, apron, and aircraft lights from **18:00 to 06:00** local tower time. A green and white beacon marks the airport, and taxiing aircraft cast a beam ahead of the nose.

### Sound options

Open **Sound options** from the main menu or the tower header. Choose a track or press **Random** to play a different one. **Play endless random** keeps choosing another track each time one ends. **Loop track** repeats the selected track. Set separate music and spoken radio volumes and manage your voice and Kokoro settings in the same panel. Click or tap outside the panel to close it. The game saves your sound preferences in your browser. Music that was playing pauses and resumes with the game. See the [music credits](#music-from-pixabay) below.

Enable **Cinematic aircraft incidents** in tower setup or **Settings → Advanced gameplay**. The radar eases toward a priority arrival and plays the emergency soundtrack until touchdown. Any music that was playing resumes from where it paused. The cue uses the Music volume setting.

### Cheat codes

<details>
<summary>Show cheat codes and test scenarios</summary>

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

</details>

### Keyboard controls

| Key | Action |
| --- | --- |
| `W`, `A`, `S`, `D` | Pan the radar |
| `↑` / `↓` | Cycle through aircraft while focused on the radar or a flight in Traffic |
| `Tab` / `Shift+Tab` | Move between controls |
| `←` / `→`, then `Enter` | Cycle through visible taxi targets and issue taxi clearance while focused on the radar |
| `Space` | Use the marked clearance, such as resume taxi, clear takeoff or hand off |
| `Shift+Space` | Pause or resume the tower |
| `1`, `2`, `3`, `4` | Clear direct to land, assign base, assign downwind, or assign holding |
| `F` | Hold a taxiing aircraft or send an arrival around |
| `G` | Start assigning a heading |
| `Esc` | Cancel heading selection or building placement, or deselect the aircraft |
| `R` | Rotate a selected piece in Build mode |
| `Delete`, then `Enter` | Remove a selected piece in Build mode |
| Arrow keys, `Enter` | Move the build cursor, then place or select a piece while focused on the radar in Build mode |

## Airport management

Takeoffs and landings earn fees. Incursions and flight delays cost money and can hurt your reputation. Gate leases and shops provide recurring income. Close your only usable runway and those payments stop, but wages continue.

The **Airport** sidebar shows your balance, contracts, recent transactions and recurring income and expenses. Open **Airport** in the footer for **Finances**, **Manage airport** and **Airline contracts**. The star opens passenger reviews. Follow a review’s suggested action to check traffic deadlines, add shops, hire crews or inspect a runway.

| Operating forecast and ledger | Negotiating a gate lease with United |
| --- | --- |
| [![Heathrow’s operating forecast, income chart and latest gate rent payments](docs/images/finances.png)](docs/images/finances.png) | [![United counters a rent offer with projected revenue, signing fees and a walk-away risk](docs/images/negotiation.png)](docs/images/negotiation.png) |

### Penalties and weather waivers

| Event | Cost | Airport reputation | When the penalty is waived |
| --- | ---: | ---: | --- |
| Cancel a departure at its stand | $1,500 | −6 | Visibility below its takeoff minimum, or a VFR-only flight in IFR conditions |
| Divert an arrival | $3,500 | −12 | Visibility below its landing minimum, or a VFR-only flight in IFR conditions |
| Let an arrival leave the sector without handling it | $3,500 | −12 | Only for a VFR-only flight in IFR conditions |
| Enter a military exercise zone | $5,000 | −18 | Never |

At 0.4 miles of visibility, a commercial arrival can divert for free while a commercial departure can still take off. Leaving the arrival to fly out of your airspace costs the full penalty and hurts your relationship with its airline.

### Airline contracts and marketing

Each airline needs at least one aircraft type that can both land and depart using the active runways. If the whole two-minute payment cycle passes without that access, the airline pays 50% of its gate rent. Restoring access before payment preserves full rent. A complete airport closure still pauses rent and shop income.

Open **Relationship history** on a contract or select an airline’s relationship score in **Airline bids** to see which flights and other events changed its score. The contracts tab shows each airline’s relationship score and mood and suggests ways to improve it. During negotiations, you can fill the offer field with the airline’s latest counteroffer plus 10 percentage points, up to the offer limit.

Hire a **Contracts manager** under **Airport → Airline contracts** for **$3,000** plus **$425 every two simulated minutes**. The manager negotiates at irregular intervals during play, pursuing renewals and new leases. Airlines can walk away or sign at a higher or lower rent. Signed renewals change rent when the current lease ends. The contracts tab shows recent outcomes, and you can still negotiate directly or dismiss the manager.

Start a **Marketing campaign** from **Airport → Manage airport** and set a budget from **$1,000 to $150,000**. A bigger budget improves your odds of a positive reception, though any campaign can backfire. The cost appears in Finances. The newspaper shows how the local area and the wider public reacted and how their response affected airport reputation and airline relationships. Wait five minutes of tower time before launching another campaign.

### Runway maintenance

Worn runway surfaces can cause missed approaches. The tower alerts you at **35%** runway condition. At **25%** or below, the runway closes. Open **Operations → Runway maintenance** to choose a target and preview the cost and closure time. A partial repair can get traffic moving again on a tight budget.

**Dispatch repair** sends a vehicle that waits for the runway to clear and closes both directions until the work is done and the vehicle exits. Larger repairs take longer.

### Custom airport services

Pay to unlock a facility type, then select a site and pay to build it. Hangars, airport operations centers, and fire stations need taxiway access. Police stations can also serve the airport from near a terminal.

| Facility | Operational effect |
| --- | --- |
| Airport operations center | Enables paid snow plowing and debris cleanup. Upgrades speed up the crews. |
| Fire station | Sends local crews to aircraft emergencies and shortens the response. Off-site crews respond if you have yet to build a station. |
| Police station | Shortens drone and wildlife movement holds. |
| Hangar | Speeds up general aviation pushback. |
| Terminal and control tower | Terminal upgrades give commercial departures more time on the ground. Tower upgrades give earlier collision warnings. |

### Saved careers

Custom and real-world careers have separate saves. Choose **Continue building** to reopen your custom layout or **Continue at EGLL** to return to Heathrow. The code on the button follows your assigned airport. Each career can run in one browser tab at a time. Return to the main menu before opening it in another tab.

Choose **Transfer airport**, configure another airport and select **Review transfer** to compare your current balance and reputation with the new starting values. You can still go back. Confirming ends the current shift and resets your balance, airport reputation, ledger, facilities, contracts and staff. Your name, career record and achievements carry over. See **Profile → Achievements** for your milestones.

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

Set `AIRSTRY_PUBLIC_URL` to the address visitors use. At startup the container sets the canonical URL and absolute Open Graph and Twitter image URLs. The [link preview](src/assets/airstry-social.png) gets a new URL when the PNG changes so sharing services can refresh their cached copy.

If your reverse proxy terminates HTTPS on the host, point its upstream at `http://127.0.0.1:8080`. For a proxy container on a shared Docker network, use `http://airstry:80` as the upstream.

## Architecture

AI generated or assisted with approximately 99% of Airstry’s development.

[`src/index.html`](src/index.html) loads classic scripts in dependency order. The interface sends player clearances to the simulation and renders each flight’s current status, route, and radio calls. Construction and traffic share airport-local coordinates, a Canvas radar, and a camera.

| Source | Responsibility |
| --- | --- |
| [`src/simulation.js`](src/simulation.js) | Flight states, clearances, approach geometry, taxi routing, weather, incidents, and airport service dispatch |
| [`src/app.js`](src/app.js) | Menu, tower controls, keyboard shortcuts, HUD, dialogs, and persistence wiring |
| [`src/airport-map.js`](src/airport-map.js) | Canvas 2D radar, aircraft and isometric buildings, camera, cached terrain, and click targets |
| [`src/menu-demo.js`](src/menu-demo.js) | Autonomous flights in the menu and setup previews, independent of the saved career |
| [`src/airports.js`](src/airports.js) and [`src/airports-data.js`](src/airports-data.js) | Airport search, runway and diagram geometry, and diversion alternates from the bundled snapshot |
| [`src/airport-builder.js`](src/airport-builder.js) and [`src/airport-builder-ui.js`](src/airport-builder-ui.js) | Construction costs, fit and connectivity checks, facility upgrades, layout conversion for the simulation, and build controls |
| [`src/progression.js`](src/progression.js) | Controller profiles, transactions, runway wear and maintenance, airline leases, and negotiations |
| [`src/tutorial.js`](src/tutorial.js) | Live tutorial steps and the version used to store completion |
| [`src/openmap.js`](src/openmap.js) and [`src/street-map.js`](src/street-map.js) | Optional street-map vector tiles and basemap rendering |
| [`src/custom-geography.js`](src/custom-geography.js) | Repeatable street layouts and settlements for custom airports |
| [`src/pwa.js`](src/pwa.js) and [`src/service-worker.js`](src/service-worker.js) | Home-screen installation and offline game assets |
| [`src/radio-speech.js`](src/radio-speech.js) and [`src/radio-kokoro.js`](src/radio-kokoro.js) | Browser speech, radio effects, and optional Kokoro speech synthesis in a worker |

The custom layout, airport profiles, live shifts, preferences, and tutorial completion use browser `localStorage`. Continue restores the airport's flights, clearances, weather and runway work at the saved simulation time. The optional Kokoro voice pack downloads about 118 MB to IndexedDB and generates speech locally once installed.

### Verify a change

Run the simulation regressions with Node.js and check the syntax of the JavaScript files you changed.

```sh
node --test tests/*.test.js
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
