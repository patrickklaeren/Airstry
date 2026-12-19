"use strict";

// Optional browser benchmark, separate from the dependency-free Node tests.
// Give two checkout paths for alternating, sequential comparisons.
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");

const roots = process.argv.length > 2 ? process.argv.slice(2) : ["."];
const repeats = Number(process.env.RUNS || 3);
const throttle = Number(process.env.CPU_RATE || 3);
const mobile = process.env.MOBILE === "1";
const street = process.env.STREET === "1";
const viewport = mobile ? { width: 390, height: 844 } : { width: 1500, height: 906 };

function instrument(withStreetMap) {
  let Simulation, Radar, Basemap;
  if (withStreetMap) Object.defineProperty(window, "AirstryBasemap", {
    get: () => Basemap,
    set(Base) {
      Basemap = class extends Base {
        constructor(canvas, ...args) {
          super(canvas, ...args);
          if (canvas.id === "openmap-background") window.basemap = this;
        }
      };
    }
  });
  Object.defineProperty(window, "AirstrySimulation", {
    get: () => Simulation,
    set(Base) {
      Simulation = class extends Base {
        constructor(airport, options = {}) {
          super(airport, options.progression ? { ...options, random: () => 0.5 } : options);
          if (options.progression) window.sim = this;
        }
      };
    }
  });
  Object.defineProperty(window, "AirstryMap", {
    get: () => Radar,
    set(Base) {
      Radar = class extends Base {
        render(state, selection, options) {
          if (this.canvas.id === "airport-map") {
            window.radar = this;
            window.preview = options.taxiPreview;
            if (window.sample) window.sample.draws++;
          }
          return super.render(state, selection, options);
        }
      };
    }
  });

  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = callback => callback.name !== "animate" ? raf(callback) : raf(now => {
    const start = performance.now();
    callback(now);
    window.sample?.work.push(performance.now() - start);
  });
}

// Visit the extremes of the pan and each wheel step before timing, so a
// slower connection cannot make one build look more expensive to draw.
async function warmStreetMap(page) {
  await page.click("#pause-button");
  await page.evaluate(() => {
    radar.resetView();
    radar.zoomBy(1.3);
  });
  for (const action of ["pan", "return", ...Array(18).fill("zoom")]) {
    await page.evaluate(async action => {
      if (action === "pan") radar.panBy(144, 54);
      if (action === "return") radar.panBy(-144, -54);
      if (action === "zoom") radar.canvas.dispatchEvent(new WheelEvent("wheel", {
        clientX: radar.width * 0.36, clientY: radar.height * 0.42, deltaY: -26, cancelable: true
      }));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }, action);
    await page.waitForFunction(() => basemap.status === "map/ready", null, { timeout: 30000 });
  }
  await page.click("#pause-button");
}

// Inject the same camera deltas once per animation frame. A real pointer
// drag would blur the intersection button and remove the route under test.
async function measure(action) {
  const frame = () => new Promise(requestAnimationFrame);
  let previous = await frame();
  const start = sim.state.elapsed;
  const result = window.sample = { work: [], intervals: [], draws: 0, mutations: 0 };
  const observer = new MutationObserver(records => result.mutations += records.length);
  observer.observe(document.body, { childList: true, attributes: true, characterData: true, subtree: true });
  const count = action === "paused" ? 36 : 108;
  for (let i = 0; i < count; i++) {
    const sign = i % 36 < 18 ? 1 : -1;
    if (action === "pan") radar.panBy(8 * sign, 3 * sign);
    if (action === "zoom") radar.canvas.dispatchEvent(new WheelEvent("wheel", {
      clientX: radar.width * 0.36, clientY: radar.height * 0.42, deltaY: -26 * sign, cancelable: true
    }));
    const now = await frame();
    result.intervals.push(now - previous);
    previous = now;
  }
  observer.disconnect();
  delete window.sample;
  result.elapsed = sim.state.elapsed - start;
  result.route = window.preview?.points.length;
  return result;
}

async function run(browser, root) {
  const page = await browser.newPage({ viewport, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(10000);
  try {
    await page.addInitScript(instrument, street);
    if (!street) await page.context().setOffline(true);
    const url = pathToFileURL(resolve(root, "src/index.html"));
    url.searchParams.set("airport", "EGLL");
    await page.goto(url.href, { waitUntil: "domcontentloaded" });
    await page.click(`#setup-map-display label:has(input[value=${street ? "map" : "diagram"}])`);
    await page.click("#setup-weather-settings");
    await page.click("[data-weather-preset=calm]");
    await page.click("#weather-apply");
    await page.click("#start-game");
    await page.click("#tutorial-skip");
    await page.click("#settings-toggle");
    for (const code of ["day", "dev2"]) {
      await page.fill("#cheat-code", code);
      await page.press("#cheat-code", "Enter");
    }
    await page.click("[data-close=tower-settings]");
    await page.click("[data-command=pushback]");
    await page.evaluate(() => sim.step(8));
    if (street) await warmStreetMap(page);
    await page.click("#departure-entries-toggle");
    await page.locator("#departure-entries button").first().hover();
    await page.waitForFunction(() => window.preview?.points.length);
    const route = await page.evaluate(() => {
      radar.resetView();
      radar.zoomBy(1.3);
      return preview.points.length;
    });
    assert.equal(await page.evaluate(() => sim.state.flights.length), 12);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
    let tileRequests = 0;
    if (street) {
      await page.waitForFunction(() => basemap.status === "map/ready");
      page.on("request", request => {
        if (request.url().includes(".pbf")) tileRequests++;
      });
    }
    const results = {};
    for (const action of ["stationary", "pan", "zoom", "paused"]) {
      if (action === "paused") await page.click("#pause-button");
      await page.waitForTimeout(450);
      const result = results[action] = await page.evaluate(measure, action);
      if (action === "paused") {
        assert.equal(result.draws, 0);
        assert.equal(result.elapsed, 0);
      } else {
        assert.equal(result.route, route);
        assert.ok(result.draws > 0 && result.work.length > 0 && result.elapsed > 0);
      }
    }
    if (street) assert.equal(tileRequests, 0, "Street map fetched tiles during measurement");
    assert.deepEqual(errors, []);
    return results;
  } finally {
    await page.close();
  }
}

function summarize(runs) {
  const percentile = (values, q) => values.sort((a, b) => a - b)[Math.ceil(values.length * q) - 1]?.toFixed(2) ?? "–";
  return Object.keys(runs[0]).map(action => {
    const samples = runs.map(run => run[action]);
    const work = samples.flatMap(sample => sample.work);
    const intervals = samples.flatMap(sample => sample.intervals);
    const sum = key => samples.reduce((total, sample) => total + sample[key], 0);
    return {
      action, frames: intervals.length, draws: sum("draws"), mutations: sum("mutations"),
      "mean work": (work.reduce((a, b) => a + b, 0) / intervals.length).toFixed(2),
      "p50 work": percentile(work, 0.5), "p95 work": percentile(work, 0.95),
      "p95 interval": percentile(intervals, 0.95), ">25ms": intervals.filter(ms => ms > 25).length
    };
  });
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "msedge" });
  try {
    console.log(browser.version(), viewport, { throttle, repeats, street });
    const results = new Map(roots.map(root => [root, []]));
    for (let i = 0; i < repeats; i++) {
      for (const root of i % 2 ? [...roots].reverse() : roots) {
        console.log("Run", i + 1, root);
        results.get(root).push(await run(browser, root));
      }
    }
    for (const [root, runs] of results) {
      console.log(root, "in milliseconds");
      console.table(summarize(runs));
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
