(function (root) {
  "use strict";

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const metres = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  const groups = {
    Airfield: { terminal: "build", tower: "tower", gate: "plus", taxiway: "taxiway", runway: "runway" },
    Services: { hangar: "build", operations: "settings", fire: "warning", police: "shield" }
  };
  const planLabels = { terminal: "Terminal", tower: "Tower", hangar: "Hangar", operations: "Operations", fire: "Fire", police: "Police" };
  const zoomStep = 1.5;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", `#i-${name}`);
    svg.append(use);
    return svg;
  }

  class AirstryAirportBuilderUI {
    constructor({ model, map, getBalance, onSpend, onChange, onStart, onReset }) {
      this.model = model;
      this.map = map;
      this.canvas = map.canvas;
      this.radarLabel = this.canvas.getAttribute("aria-label");
      this.radarShortcuts = this.canvas.getAttribute("aria-keyshortcuts");
      this.getBalance = getBalance;
      this.onSpend = onSpend;
      this.onChange = onChange;
      this.onStart = onStart;
      this.onReset = onReset;
      this.catalog = model.constructor.catalog;
      this.bounds = model.constructor.bounds;
      this.grid = model.constructor.grid;
      this.tool = "terminal";
      this.cursor = null;
      this.anchor = null;
      this.selectedId = null;
      this.confirmRemoval = false;
      this.screen = document.getElementById("airport-builder");
      this.heading = document.getElementById("airport-builder-title");
      this.ui = {};
      for (const id of ["balance", "start", "name", "catalog", "catalog-panel", "catalog-jump", "select", "cancel", "zoom-in", "zoom-out",
        "instruction", "status", "inspector", "selection", "selection-detail", "unlock", "upgrade", "remove", "readiness-title", "issues", "reset", "reset-dialog"]) {
        this.ui[id] = document.getElementById(`builder-${id}`);
      }
      this.mobile = window.matchMedia("(max-width: 760px)");
      this.tools = this.renderCatalog();
      this.ui.name.value = this.model.design.name;
      this.ui.name.addEventListener("change", () => {
        const previous = this.model.design.name;
        this.ui.name.value = this.model.rename(this.ui.name.value);
        if (this.model.design.name !== previous) this.onChange();
      });
      this.ui.start.addEventListener("click", () => this.onStart());
      this.ui["catalog-jump"].addEventListener("click", () => {
        const open = !this.ui["catalog-panel"].hasAttribute("data-expanded");
        this.setCatalogOpen(open);
        if (open) this.tools.get(this.tool || "terminal").button.focus();
      });
      this.ui.reset.addEventListener("click", () => {
        this.ui["reset-dialog"].returnValue = "";
        this.ui["reset-dialog"].showModal();
      });
      this.ui["reset-dialog"].addEventListener("close", () => {
        if (this.ui["reset-dialog"].returnValue === "reset") this.onReset();
      });
      this.ui.select.addEventListener("click", () => this.selectTool(null));
      this.ui.cancel.addEventListener("click", () => this.selectTool(null));
      this.ui["zoom-in"].addEventListener("click", () => this.map.zoomBy(zoomStep));
      this.ui["zoom-out"].addEventListener("click", () => this.map.zoomBy(1 / zoomStep));
      this.ui.unlock.addEventListener("click", () => {
        if (this.apply(this.model.unlock(this.tool, this.getBalance()))) this.canvas.focus({ preventScroll: true });
      });
      this.ui.upgrade.addEventListener("click", () => this.apply(this.model.upgrade(this.selectedId, this.getBalance())));
      this.ui.remove.addEventListener("click", () => this.removeSelected());
      this.canvas.addEventListener("keydown", event => this.handleKey(event));
      this.screen.addEventListener("keydown", event => {
        if (event.key === "Escape") this.handleEscape(event);
      });
    }

    show() {
      this.screen.hidden = false;
      this.canvas.setAttribute("aria-label", "Airport radar construction. Use the arrow keys to move the build cursor, Enter to place or select, and Escape to cancel.");
      this.canvas.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown ArrowLeft ArrowRight Enter Escape");
      this.render();
      this.heading.focus({ preventScroll: true });
    }

    hide() {
      this.setCatalogOpen(false);
      this.screen.hidden = true;
      this.canvas.setAttribute("aria-label", this.radarLabel);
      this.canvas.setAttribute("aria-keyshortcuts", this.radarShortcuts);
      this.anchor = null;
      this.cursor = null;
    }

    setCatalogOpen(open) {
      this.ui["catalog-panel"].toggleAttribute("data-expanded", open);
      this.ui["catalog-jump"].setAttribute("aria-expanded", String(open));
    }

    reset() {
      this.cursor = null;
      this.setCatalogOpen(false);
      this.selectTool("terminal");
      this.setStatus("Custom airport reset. Your new construction budget is $100,000.");
      this.heading.focus({ preventScroll: true });
    }

    setStatus(message = "", isError = false) {
      this.ui.status.textContent = message;
      this.ui.status.dataset.error = String(isError);
    }

    renderCatalog() {
      const rows = new Map();
      for (const [group, items] of Object.entries(groups)) {
        const section = element("section", "builder-catalog-group");
        section.append(element("h3", "", group));
        for (const [type, glyph] of Object.entries(items)) {
          const details = this.catalog[type];
          const button = element("button", "builder-tool");
          button.type = "button";
          button.dataset.type = type;
          const symbol = element("span", "builder-tool-glyph");
          symbol.append(icon(glyph));
          const text = element("span", "builder-tool-detail");
          const price = element("small");
          text.append(element("strong", "", details.label), price);
          const status = element("span", "builder-tool-status");
          button.append(symbol, text, status);
          button.addEventListener("click", event => {
            this.selectTool(type);
            const target = this.ui.unlock.hidden ? this.canvas : this.ui.unlock;
            if (this.mobile.matches) this.setCatalogOpen(false);
            if (this.mobile.matches || !event.detail) target.focus({ preventScroll: true });
          });
          section.append(button);
          rows.set(type, { button, price, status });
        }
        this.ui.catalog.append(section);
      }
      return rows;
    }

    render() {
      const balance = this.getBalance();
      this.ui.balance.textContent = money.format(balance);
      this.ui.reset.hidden = !this.onReset;
      if (document.activeElement !== this.ui.name) this.ui.name.value = this.model.design.name;
      this.items = this.model.design.items;
      this.structures = this.items
        .filter(item => planLabels[item.type])
        .map(item => ({ point: item.start, label: planLabels[item.type], depth: this.catalog[item.type].height }));
      const counts = new Map();
      for (const item of this.items) counts.set(item.type, (counts.get(item.type) || 0) + 1);
      for (const [type, { button, price, status }] of this.tools) {
        const locked = !this.model.design.unlocked.includes(type);
        const details = this.catalog[type];
        const count = counts.get(type) || 0;
        button.dataset.locked = String(locked);
        button.setAttribute("aria-pressed", String(this.tool === type));
        price.textContent = locked ? `Unlock ${money.format(details.unlockCost)}`
          : details.length ? `${money.format(details.rate)}/m` : money.format(details.cost);
        if (locked) {
          status.replaceChildren(icon("lock"));
        } else {
          status.textContent = count ? `${count}` : "";
          if (count) status.setAttribute("aria-label", `${count} built`);
        }
        if (locked || !count) status.removeAttribute("aria-label");
      }
      const issues = this.model.layoutConnections().issues;
      const ready = !issues.length;
      this.ui.start.disabled = !ready;
      this.ui["readiness-title"].textContent = ready ? "Ready to open tower" : "Required before opening";
      this.ui.issues.parentElement.dataset.ready = String(ready);
      this.ui.issues.replaceChildren(...issues.map(issue => element("li", "", issue)));
      this.ui.select.setAttribute("aria-pressed", String(this.tool === null));
      this.ui.cancel.disabled = this.tool === null;
      this.renderInspector(balance);
      this.renderPreview();
    }

    renderInspector(balance) {
      const item = this.items.find(candidate => candidate.id === this.selectedId);
      const locked = this.tool && !this.model.design.unlocked.includes(this.tool);
      this.ui.inspector.hidden = !item && !locked;
      this.ui.unlock.hidden = !locked;
      this.ui.upgrade.hidden = true;
      this.ui.remove.hidden = !item;
      if (locked) {
        const details = this.catalog[this.tool];
        this.ui.selection.textContent = details.label;
        this.ui["selection-detail"].textContent = `${details.description} Construction costs ${money.format(details.cost)} after unlocking.`;
        this.ui.unlock.textContent = `Unlock · ${money.format(details.unlockCost)}`;
        this.ui.unlock.disabled = balance < details.unlockCost;
      } else if (item) {
        const details = this.catalog[item.type];
        const upgrade = this.model.quoteUpgrade(item.id);
        const label = this.itemLabel(item);
        this.ui.selection.textContent = details.upgrades ? `${label} · Level ${item.level}` : label;
        this.ui["selection-detail"].textContent = `${details.description} Removing it refunds ${money.format(Math.floor(item.constructionCost / 2))}.`;
        this.ui.remove.textContent = this.confirmRemoval ? "Confirm removal" : "Remove";
        this.ui.upgrade.hidden = !upgrade.ok;
        this.ui.upgrade.disabled = upgrade.ok && balance < upgrade.cost;
        if (upgrade.ok) this.ui.upgrade.textContent = `Upgrade · ${money.format(upgrade.cost)}`;
      }
    }

    itemLabel(item) {
      if (item.type === "runway") return `Runway ${item.endIds.join(" / ")}`;
      if (item.type === "gate") return `Gate ${this.items.filter(candidate => candidate.type === "gate").indexOf(item) + 1}`;
      if (item.type === "taxiway") return `Taxiway T${item.id}`;
      return this.catalog[item.type].label;
    }

    selectTool(type) {
      this.tool = type;
      this.anchor = null;
      this.selectedId = null;
      this.confirmRemoval = false;
      this.setStatus();
      this.render();
    }

    apply(result) {
      if (!result.ok) {
        this.setStatus(result.message, true);
        return false;
      }
      if (result.cost) this.onSpend(result);
      this.onChange(result);
      this.setStatus(result.message);
      this.render();
      return true;
    }

    removeSelected() {
      if (!this.confirmRemoval) {
        this.confirmRemoval = true;
        this.renderInspector(this.getBalance());
        this.setStatus("Removing this piece may disconnect part of the airport.");
        return;
      }
      const result = this.model.remove(this.selectedId);
      if (result.ok) {
        this.selectedId = null;
        this.confirmRemoval = false;
      }
      this.apply(result);
    }

    insideSite(point) {
      const { minX, minY, maxX, maxY } = this.bounds;
      return point && point.x >= minX && point.x <= maxX && point.y >= minY && point.y <= maxY;
    }

    pointAt(point) {
      if (this.screen.hidden) return;
      if (this.mobile.matches && this.ui["catalog-panel"].hasAttribute("data-expanded")) {
        this.setCatalogOpen(false);
        return;
      }
      if (!this.tool || this.insideSite(point)) this.choosePoint(point);
      else this.setStatus("Choose a point inside the construction site.", true);
    }

    hoverAt(point) {
      if (this.screen.hidden) return;
      const next = this.insideSite(point) ? this.model.snap(point) : null;
      if (next?.x === this.cursor?.x && next?.y === this.cursor?.y) return;
      this.cursor = next;
      this.renderPreview();
    }

    get radarOverlay() {
      const selected = this.items.find(item => item.id === this.selectedId);
      const withSize = piece => {
        if (!piece) return undefined;
        const { width, height } = this.catalog[piece.type];
        return { ...piece, width, height };
      };
      return {
        anchor: this.anchor,
        cursor: this.tool === null || this.model.design.unlocked.includes(this.tool) ? this.cursor : null,
        preview: withSize(this.preview), selected: withSize(selected), structures: this.structures
      };
    }

    handleEscape(event) {
      if (this.ui["reset-dialog"].open) return;
      if (this.mobile.matches && this.ui["catalog-panel"].hasAttribute("data-expanded")) {
        this.setCatalogOpen(false);
        this.ui["catalog-jump"].focus();
      } else if (this.tool || this.selectedId) {
        this.selectTool(null);
      } else {
        return;
      }
      event.preventDefault();
    }

    handleKey(event) {
      if (this.screen.hidden || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") {
        this.handleEscape(event);
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (this.cursor) this.choosePoint(this.cursor);
        return;
      }
      const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      const { minX, minY, maxX, maxY } = this.bounds;
      const view = this.map.getView();
      const viewCenter = { x: view?.centerX, y: view?.centerY };
      const center = this.insideSite(viewCenter) ? viewCenter : { x: (maxX + minX) / 2, y: (maxY + minY) / 2 };
      const point = this.cursor || this.model.snap(center);
      this.cursor = {
        x: Math.min(maxX, Math.max(minX, point.x + direction[0] * this.grid)),
        y: Math.min(maxY, Math.max(minY, point.y + direction[1] * this.grid))
      };
      this.map.revealConstructionPoint(this.cursor);
      this.renderPreview();
    }

    choosePoint(point) {
      if (!this.tool) {
        const item = this.map.constructionItemAt(point, this.items, this.catalog);
        this.selectedId = item?.id ?? null;
        this.confirmRemoval = false;
        this.setStatus();
        this.render();
        return;
      }
      if (!this.model.design.unlocked.includes(this.tool)) return;
      const snapped = this.model.snap(point);
      this.cursor = snapped;
      if (this.catalog[this.tool].length && !this.anchor) {
        this.anchor = snapped;
        this.setStatus();
        this.renderPreview();
        return;
      }
      const result = this.model.place(this.tool, this.anchor ?? snapped, this.anchor && snapped, this.getBalance());
      if (result.ok) this.anchor = null;
      this.apply(result);
    }

    renderPreview() {
      let preview;
      if (!this.tool) {
        this.ui.instruction.textContent = "Select a piece on the radar to upgrade or remove it.";
      } else {
        const details = this.catalog[this.tool];
        const locked = !this.model.design.unlocked.includes(this.tool);
        const description = this.tool === "gate" ? "Place each gate beside the terminal and close to a taxiway." : details.description;
        if (locked) {
          this.ui.instruction.textContent = `Unlock ${details.label.toLowerCase()} to build it.`;
        } else if (details.length && this.anchor) {
          const quote = this.cursor && this.model.quotePlacement(this.tool, this.anchor, this.cursor);
          const price = quote?.length ? `${metres.format(quote.length)} m · ${money.format(quote.cost)}` : "Choose the other endpoint";
          const reason = quote?.length && (!quote.ok ? quote.message : quote.cost > this.getBalance() ? "Insufficient funds." : "");
          this.ui.instruction.textContent = reason ? `${price} · ${reason}` : price;
          if (quote?.length) preview = { type: this.tool, start: this.anchor, end: this.cursor, valid: quote.ok && quote.cost <= this.getBalance() };
        } else {
          this.ui.instruction.textContent = description;
          if (!details.length && this.cursor) {
            const existing = this.items.some(item => item.type === this.tool && item.start.x === this.cursor.x && item.start.y === this.cursor.y);
            if (!existing) {
              const quote = this.model.quotePlacement(this.tool, this.cursor);
              preview = { type: this.tool, start: this.cursor, valid: quote.ok && quote.cost <= this.getBalance() };
            }
          }
        }
      }
      this.preview = preview;
    }
  }

  root.AirstryAirportBuilderUI = AirstryAirportBuilderUI;
})(globalThis);
