# Airstry repository instructions

- Read [development and verification](docs/DEVELOPMENT.md) before changing source or deployment files. For interface changes, also read the [UI guidelines](docs/UI-GUIDELINES.md).
- Keep browser files in `src/` and use paths relative to `src/index.html`. Keep asset and vendor licenses beside the files they cover.
- Keep simulation rules in `src/simulation.js`, interface wiring in `src/app.js`, and radar drawing and hit testing in `src/airport-map.js`.
- Verify changes through the game controls that players use. For simulation or clearance changes, check the aircraft state, radar path, and radio log together.
