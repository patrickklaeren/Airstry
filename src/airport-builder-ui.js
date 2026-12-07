(function (root) {
  "use strict";

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const metres = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  const groups = {
    Airfield: { terminal: "build", tower: "tower", gate: "plus", taxiway: "taxiway", runway: "runway" },
    "Passenger facilities": { "jet-bridge": "taxiway", "parking-small": "build", "parking-medium": "build", "parking-large": "build",
      "walkway-ground": "taxiway", "walkway-suspended": "taxiway" },
    Services: { hangar: "build", operations: "settings", fire: "warning", police: "shield" }
  };
  const planLabels = { terminal: "Terminal", tower: "Tower", hangar: "Hangar", operations: "Operations", fire: "Fire", police: "Police",
    "parking-small": "Parking", "parking-medium": "Parking", "parking-large": "Parking" };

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
    constructor({ model, map, getBalance, layoutIssue, onSpend, onChange, onStart, onReset, onRedraw }) {
      this.model = model;
      this.map = map;
      this.canvas = map.canvas;
      this.radarLabel = this.canvas.getAttribute("aria-label");
      this.radarShortcuts = this.canvas.getAttribute("aria-keyshortcuts");
      this.getBalance = getBalance;
      this.layoutIssue = layoutIssue;
      this.onSpend = onSpend;
      this.onChange = onChange;
      this.onStart = onStart;
      this.onReset = onReset;
      this.onRedraw = onRedraw;
      this.catalog = model.constructor.catalog;
      this.dimensions = model.constructor.dimensions;
      this.quickBuildCost = model.constructor.quickBuildCost;
      this.bounds = model.constructor.bounds;
      this.grid = model.constructor.grid;
      this.tool = "terminal";
      this.cursor = null;
      this.anchor = null;
      this.placementRotation = 0;
      this.selectedId = null;
      this.confirmRemoval = false;
      this.screen = document.getElementById("airport-builder");
      this.heading = document.getElementById("airport-builder-title");
      this.ui = {};
      for (const id of ["balance", "start", "name", "catalog", "catalog-panel", "catalog-jump", "select", "cancel", "rotate",
        "instruction", "status", "inspector", "selection", "selection-detail", "unlock", "upgrade", "remove",
        "readiness", "issues", "quick-build", "quick-build-cost", "reset", "reset-dialog",
        "contract-dialog", "contract-impacts", "contract-cost"]) {
        this.ui[id] = document.getElementById(`builder-${id}`);
      }
      this.mobile = window.matchMedia("(max-width: 760px)");
      this.tools = this.renderCatalog();
      this.ui["quick-build-cost"].textContent = money.format(this.quickBuildCost);
      this.ui["quick-build"].addEventListener("click", () => this.quickBuild());
      this.ui.name.value = this.model.design.name;
      this.ui.name.addEventListener("change", () => {
        const previous = this.model.design.name;
        this.ui.name.value = this.model.rename(this.ui.name.value);
        if (this.model.design.name !== previous) this.onChange();
      });
      this.ui.start.addEventListener("click", () => this.onStart());
      this.ui["contract-dialog"].addEventListener("close", () => {
        if (this.ui["contract-dialog"].returnValue === "finish") this.onStart(true);
      });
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
      this.ui.cancel.addEventListener("click", () => this.cancelPlacement());
      this.ui.rotate.addEventListener("click", () => this.rotate());
      this.ui.unlock.addEventListener("click", () => {
        if (this.apply(() => this.model.unlock(this.tool, this.getBalance()))) this.canvas.focus({ preventScroll: true });
      });
      this.ui.upgrade.addEventListener("click", () => this.apply(() => this.model.upgrade(this.selectedId, this.getBalance())));
      this.ui.remove.addEventListener("click", () => this.removeSelected());
      this.canvas.addEventListener("keydown", event => this.handleKey(event));
      this.screen.addEventListener("keydown", event => {
        if (event.key === "Escape") this.handleEscape(event);
      });
      document.addEventListener("keydown", event => {
        if (this.screen.hidden || this.ui["reset-dialog"].open || this.ui["contract-dialog"].open || event.defaultPrevented || event.repeat
          || event.altKey || event.ctrlKey || event.metaKey
          || event.target.closest?.("dialog, input, textarea, select, [contenteditable]")) return;
        if (event.key === "Delete" && this.selectedId !== null) {
          event.preventDefault();
          if (!this.confirmRemoval) this.removeSelected();
          this.canvas.focus({ preventScroll: true });
        } else if (event.key.toLowerCase() === "r" && !this.ui.rotate.disabled) {
          event.preventDefault();
          this.rotate();
        }
      });
      const cancelFromMenu = event => {
        if (this.screen.hidden || this.ui["reset-dialog"].open || this.ui["contract-dialog"].open
          || event.target.closest("input, textarea, [contenteditable]")) return;
        event.preventDefault();
        this.cancelPlacement();
      };
      this.canvas.addEventListener("contextmenu", cancelFromMenu);
      this.screen.addEventListener("contextmenu", cancelFromMenu);
    }

    show() {
      this.screen.hidden = false;
      this.canvas.setAttribute("aria-label", "Airport building radar. Use the arrow keys to move the build cursor and Enter to place or select. Press R to rotate, Delete then Enter to remove, or Escape to cancel.");
      this.canvas.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown ArrowLeft ArrowRight Enter R Delete Escape");
      this.render();
      this.heading.focus({ preventScroll: true });
    }

    hide() {
      this.setCatalogOpen(false);
      this.screen.hidden = true;
      this.canvas.setAttribute("aria-label", this.radarLabel);
      this.canvas.setAttribute("aria-keyshortcuts", this.radarShortcuts);
      if (this.confirmRemoval) {
        this.confirmRemoval = false;
        this.setStatus();
      }
      this.anchor = null;
      this.cursor = null;
      this.placementRotation = 0;
    }

    setCatalogOpen(open) {
      this.ui["catalog-panel"].toggleAttribute("data-expanded", open);
      this.ui["catalog-jump"].setAttribute("aria-expanded", String(open));
      this.onRedraw?.();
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

    showContractImpact(impacts) {
      const lostRent = impacts.reduce((total, impact) => total + impact.rentLost, 0);
      const fees = impacts.reduce((total, impact) => total + impact.fee, 0);
      this.ui["contract-impacts"].replaceChildren(...impacts.map(({ name, before, after, reasons, ended }) => {
        const row = element("li");
        row.append(element("strong", "", name), element("span", "", `Reputation ${before} → ${after}`),
          element("p", "", [...reasons, ended ? "Lease ends" : "Lease continues"].join(" · ")));
        return row;
      }));
      const cost = this.ui["contract-cost"];
      cost.hidden = !fees;
      if (fees) cost.textContent = `${money.format(fees)} in early termination fees. ${money.format(lostRent)} less gate rent per cycle.`;
      const dialog = this.ui["contract-dialog"];
      dialog.returnValue = "";
      dialog.showModal();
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
      this.ui["quick-build"].disabled = Boolean(this.items.length) || balance < this.quickBuildCost;
      this.structures = this.items
        .filter(item => planLabels[item.type])
        .map(item => ({ point: item.start, label: planLabels[item.type], depth: this.dimensions(item.type, item.rotation).height }));
      const counts = new Map();
      for (const item of this.items) counts.set(item.type, (counts.get(item.type) || 0) + 1);
      for (const [type, { button, price, status }] of this.tools) {
        const locked = !this.model.design.unlocked.includes(type);
        const details = this.catalog[type];
        const count = counts.get(type) || 0;
        button.dataset.locked = String(locked);
        button.setAttribute("aria-pressed", String(this.tool === type));
        price.textContent = locked ? `Unlock ${money.format(details.unlockCost)}` : this.buildPrice(details);
        if (locked) {
          status.replaceChildren(icon("lock"));
        } else {
          status.textContent = count ? `${count}` : "";
          if (count) status.setAttribute("aria-label", `${count} built`);
        }
        if (locked || !count) status.removeAttribute("aria-label");
      }
      const { issues, requirements } = this.model.layoutConnections();
      const ready = !issues.length;
      this.ui.start.disabled = !ready;
      this.ui.readiness.hidden = ready;
      this.ui.issues.replaceChildren(...requirements.map(({ label, complete, details }) => {
        const row = element("li", "builder-requirement");
        const check = element("span", "builder-requirement-check");
        check.setAttribute("aria-hidden", "true");
        row.dataset.complete = String(complete);
        row.setAttribute("aria-description", complete ? "Complete" : ["Incomplete", ...(details ?? [])].join(". "));
        if (complete) check.append(icon("check"));
        if (details?.length) row.title = details.join("\n");
        row.append(check, element("span", "builder-requirement-label", label));
        return row;
      }));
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
        this.ui["selection-detail"].textContent = `${details.description} Construction costs ${this.buildPrice(details)} after unlocking.`;
        this.ui.unlock.textContent = `Unlock · ${money.format(details.unlockCost)}`;
        this.ui.unlock.disabled = balance < details.unlockCost;
      } else if (item) {
        const details = this.catalog[item.type];
        const upgrade = this.model.quoteUpgrade(item.id);
        const { refund, attached } = this.model.quoteRemoval(item.id);
        const label = this.itemLabel(item);
        this.ui.selection.textContent = details.upgrades ? `${label} · Level ${item.level}` : label;
        const connections = attached.length ? ` and ${attached.length} connected ${attached.length === 1 ? "link" : "links"}` : "";
        this.ui["selection-detail"].textContent = `${details.description} Removing this piece${connections} refunds ${money.format(refund)}.`;
        this.ui.remove.textContent = this.confirmRemoval ? "Confirm removal" : "Remove";
        this.ui.remove.setAttribute("aria-keyshortcuts", this.confirmRemoval ? "Enter" : "Delete");
        this.ui.upgrade.hidden = !upgrade.ok;
        this.ui.upgrade.disabled = upgrade.ok && balance < upgrade.cost;
        if (upgrade.ok) this.ui.upgrade.textContent = `Upgrade · ${money.format(upgrade.cost)}`;
      }
    }

    buildPrice(details) {
      return details.rate ? `${money.format(details.rate)}/m` : money.format(details.cost);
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
      this.placementRotation = 0;
      this.selectedId = null;
      this.confirmRemoval = false;
      this.setStatus();
      this.render();
    }

    cancelPlacement() {
      this.setCatalogOpen(false);
      this.selectTool(null);
    }

    quickBuild() {
      if (this.apply(() => this.model.quickBuild(this.getBalance()), () => this.selectTool(null))) {
        this.setCatalogOpen(false);
        this.canvas.focus({ preventScroll: true });
      }
    }

    rotate() {
      if (this.selectedId) {
        this.apply(() => this.model.rotate(this.selectedId));
      } else {
        this.placementRotation = (this.placementRotation + 90) % 360;
        this.renderPreview();
      }
    }

    placementPoint(point) {
      if (!this.anchor || !point || !this.placementRotation) return point;
      let x = point.x - this.anchor.x;
      let y = point.y - this.anchor.y;
      for (let degrees = this.placementRotation; degrees > 0; degrees -= 90) [x, y] = [-y, x];
      return { x: this.anchor.x + x, y: this.anchor.y + y };
    }

    apply(change, afterChange) {
      const previousDesign = this.layoutIssue && structuredClone(this.model.design);
      const result = change();
      if (!result.ok) {
        this.setStatus(result.message, true);
        this.renderPreview();
        return false;
      }
      const issue = this.layoutIssue?.();
      if (issue) {
        this.model.design = previousDesign;
        this.render();
        this.setStatus(issue, true);
        return false;
      }
      afterChange?.();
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
        this.setStatus("Press Enter to confirm removal. This may disconnect part of the airport.");
        return;
      }
      const removed = this.apply(() => this.model.remove(this.selectedId), () => {
        this.selectedId = null;
        this.confirmRemoval = false;
      });
      if (!removed) {
        this.confirmRemoval = false;
        this.renderInspector(this.getBalance());
      }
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
      const attachment = this.model.linkAttachment(this.tool, point, this.anchor ? 1 : 0);
      const next = this.insideSite(point) ? attachment?.start ?? this.model.snap(point) : null;
      if (next?.x === this.cursor?.x && next?.y === this.cursor?.y) return;
      this.cursor = next;
      this.renderPreview();
    }

    get radarOverlay() {
      const selected = this.items.find(item => item.id === this.selectedId);
      const withSize = piece => {
        if (!piece) return undefined;
        const { width, height } = this.dimensions(piece.type, piece.rotation);
        return { ...piece, width, height };
      };
      return {
        anchor: this.anchor,
        cursor: this.tool === null || this.model.design.unlocked.includes(this.tool) ? this.placementPoint(this.cursor) : null,
        preview: withSize(this.preview), selected: withSize(selected), structures: this.structures
      };
    }

    handleEscape(event) {
      if (this.ui["reset-dialog"].open || this.ui["contract-dialog"].open) return;
      if (this.mobile.matches && this.ui["catalog-panel"].hasAttribute("data-expanded")) {
        this.setCatalogOpen(false);
        this.ui["catalog-jump"].focus();
      } else if (this.tool || this.selectedId) {
        this.cancelPlacement();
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
      if (event.key === "Enter" && this.confirmRemoval) {
        event.preventDefault();
        if (!event.repeat) this.removeSelected();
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
      this.map.revealConstructionPoint(this.placementPoint(this.cursor));
      this.renderPreview();
    }

    choosePoint(point) {
      if (!this.tool) {
        const item = this.map.constructionItemAt(point, this.items, this.dimensions);
        this.selectedId = item?.id ?? null;
        this.confirmRemoval = false;
        this.setStatus();
        this.render();
        return;
      }
      if (!this.model.design.unlocked.includes(this.tool)) return;
      const details = this.catalog[this.tool];
      const attachment = this.model.linkAttachment(this.tool, point, this.anchor ? 1 : 0);
      if (details.attachments && !attachment) {
        this.setStatus(`Choose a ${details.attachments[this.anchor ? 1 : 0]}.`, true);
        return;
      }
      const snapped = attachment?.start ?? this.model.snap(point);
      this.cursor = snapped;
      if (details.length && !this.anchor) {
        this.anchor = snapped;
        this.setStatus();
        this.renderPreview();
        return;
      }
      this.apply(() => this.model.place(this.tool, this.anchor ?? snapped, this.anchor && this.placementPoint(snapped),
        this.getBalance(), this.placementRotation), () => {
        if (!this.anchor) return;
        this.anchor = null;
        this.placementRotation = 0;
      });
    }

    renderPreview() {
      let preview;
      if (!this.tool) {
        const selected = this.items.find(item => item.id === this.selectedId);
        this.ui.rotate.disabled = !selected || Boolean(selected.attachments);
        this.ui.instruction.textContent = "Select a piece on the radar to rotate, upgrade or remove it.";
      } else {
        const details = this.catalog[this.tool];
        const locked = !this.model.design.unlocked.includes(this.tool);
        const point = this.placementPoint(this.cursor);
        this.ui.rotate.disabled = locked || Boolean(details.attachments) || Boolean(details.length && !this.anchor);
        const description = this.tool === "gate" ? "Place each gate beside the terminal and close to a taxiway." : details.description;
        if (locked) {
          this.ui.instruction.textContent = `Unlock ${details.label.toLowerCase()} to build it.`;
        } else if (details.length && this.anchor) {
          const quote = point && (point.x !== this.anchor.x || point.y !== this.anchor.y) && this.model.quotePlacement(this.tool, this.anchor, point);
          const target = details.attachments ? `Choose a ${details.attachments[1]}` : "Choose the other endpoint";
          const price = quote?.length ? `${metres.format(quote.length)} m · ${money.format(quote.cost)}` : target;
          const reason = quote && (!quote.ok ? quote.message : quote.cost > this.getBalance() ? "Insufficient funds." : "");
          this.ui.instruction.textContent = reason ? `${price} · ${reason}` : price;
          if (quote && (!details.attachments || quote.ok)) {
            preview = {
              type: this.tool, start: quote.start ?? this.anchor, end: quote.end ?? point,
              attachments: quote.attachments, valid: quote.ok && quote.cost <= this.getBalance()
            };
          }
        } else {
          this.ui.instruction.textContent = description;
          if (!details.length && this.cursor) {
            const existing = this.items.some(item => item.type === this.tool && item.start.x === this.cursor.x && item.start.y === this.cursor.y);
            if (!existing) {
              const quote = this.model.quotePlacement(this.tool, this.cursor, null, this.placementRotation);
              preview = { type: this.tool, start: this.cursor, rotation: this.placementRotation, valid: quote.ok && quote.cost <= this.getBalance() };
            }
          }
        }
      }
      this.preview = preview;
      this.onRedraw?.();
    }
  }

  root.AirstryAirportBuilderUI = AirstryAirportBuilderUI;
})(globalThis);
