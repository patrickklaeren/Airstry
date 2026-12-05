# Airstry UI guidelines

Airstry takes its visual cues from airport charts and controller flight strips. Use a flat, quiet workspace with a prominent map, predictable controls, and enough contrast to scan while aircraft are moving.

## Appearance

| Role | Day | Night |
| --- | --- | --- |
| Paper and secondary surfaces | `#f7f6f1` | `#101113` |
| Panels and toolbars | `#fdfcf8` | `#151619` |
| Text | `#202927` | `#eceef1` |
| Muted text | `#53605d` | `#acb2bc` |
| Dividers | `#d7d9d0` | `#35383e` |
| Links, focus, and selection rule | `#1d5979` | `#98c6dc` |
| Selected row | `#e7eff2` | `#202f38` |
| Primary clearance and action fill | `#164966` | `#a6cddd` |

- Use opaque, solid surfaces and thin rules. Keep corners square or nearly square. Use contiguous sections, with a rule to show where a tool or group starts. Avoid blur, floating cards, heavy shadows, and pill-shaped status labels. Keep gradients to the seam between the main menu and the live airport preview.
- Use Roboto for text and the existing monospace stack for callsigns, runway codes, money, times, and instrument readings. Use tabular numerals for values that update. Keep labels in sentence case and limit type sizes to the hierarchy users need.
- Reserve filled buttons for the next primary action in a group. Use flat outlined buttons for secondary actions and underline the active item in a tab row. Show selected flight strips and choices with a thin blue leading rule and a pale fill.
- Use blue for arrivals, green for departures, amber for holds and warnings, red for emergencies and collisions, and neutral gray for ordinary ground traffic. Include a label or icon for each state. Use blue focus outlines and visibly distinct hover, disabled, and selected states in both themes.

## Layout and components

- **Main menu and setup.** Pair a left-hand control column with the live airport preview. Give the main actions their own rows and put help, sound, and project links below them. In setup, keep related options together, put choices in compact horizontal rows where they fit, and give the preview the remaining width. Advanced groups may expand within the setup column. Keep the active airport, weather, and runway choices visible when they affect the next step.
- **Tower.** Dock the map beside the overview column and place the radio and tower tools flush with the lower edge. Keep map attribution within that row on wide screens and at the chart edge on narrow screens. Show the airport ICAO code beside the flight rules badge. Put time, pause, and settings in the top bar. Keep on-map overlays for transient instructions and alerts. Use a chart with sparse grid lines, muted water, graphite runways, and yellow taxiway centerlines. Clearly mark active runway ends, cleared routes, and selectable targets.
- **Flight strips.** Put the callsign and aircraft type on the left and the current status and instrument values on the right. Align rows for fast scanning. Show the selected flight, its measurements, and its next clearance together in the Clearance panel. Keep Traffic independently collapsible. Explain an unavailable clearance next to the affected control.
- **Passenger reviews.** Open the review list from the footer star. Identify each fictional reviewer and expose the star rating as text for assistive technology.
- **Construction.** Keep the shared radar and camera. Dock the build catalogue at the map edge and use compact rows for parts and costs. Place construction funds and the finish action in the tool row. Present readiness as a plain checklist. Continue to give the map most of the workspace.
- **Dialogs and account views.** Use a clear title row, divided sections, and an action row for confirmation or dismissal. Keep dialogs open on backdrop clicks, with Sound options as the exception. Use grids with shared separators for financial values and use ledger rows for transactions and airline bids. Display negotiation messages in order, with the speaker identified inline. Present weather direction, values, and selectable presets as instruments and compact controls.
- **Narrow screens.** Prioritize a usable map and the selected aircraft. Stack sections or use the game’s existing disclosure controls when there is too little width for docked columns. Keep document and dialog widths within the viewport at 320 px. Let rows wrap before letting them overflow.

## Working on the interface

- Add copy only when it identifies a control, state, or next step. Prefer direct phrases such as **New game**, **Finish building**, or **Clear to land**.
- Use the shared tokens in `src/styles.css` and the chart renderer in `src/airport-map.js`. Preserve button IDs, native form semantics, keyboard bindings, disclosure state, and focus handling. Update radar insets alongside any layout that changes the area available for the map.
- Start the menu with its own demo. Keep setup previews independent of a live career. Opening settings pauses play, and returning to the menu suspends the tower. Continue and transfer follow the saved profile rules.
- Verify both themes at desktop and phone widths through the actual game controls. For tower changes, check selected aircraft state, the radar path, and the radio call together. Check the builder checklist and selection, current focus, and any scrolling or collapsed panels that changed.
