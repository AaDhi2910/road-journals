"use strict";

(() => {
  if (typeof currentTrip === "undefined" || !currentTrip) {
    throw new Error("trips.js must load before mobile-app.js");
  }

  const storageKey = (area) =>
    currentTrip.id === "coffee-coast-curves-2026"
      ? `ccc_${area}`
      : `ccc_${currentTrip.id}_${area}`;

  const STORAGE = {
    bookings: storageKey("bookings"),
    calculator: storageKey("calc"),
    checks: storageKey("checks")
  };

  const CALCULATOR_IDS = ["calcMil", "calcPet", "calcRiders", "calcBikes", "calcStay", "calcFood"];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function make(tag, options = {}) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.html !== undefined) node.innerHTML = options.html;
    if (options.id) node.id = options.id;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([name, value]) => node.setAttribute(name, value));
    }
    return node;
  }

  function readStorage(key, fallback = {}) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Page remains usable when storage is disabled.
    }
  }

  let activeDay = 0;
  let activePanel = "today";
  let checklistState = {};

  function allBookings() {
    return currentTrip.days.flatMap((day) => day.bookings);
  }

  function bookingFields(booking) {
    return {
      name: document.getElementById(`${booking.id}-n`),
      reference: document.getElementById(`${booking.id}-r`),
      checked: document.getElementById(`${booking.id}-ok`)
    };
  }

  function setPanel(name) {
    activePanel = name;
    $$(".panel").forEach((panel) => {
      const on = panel.dataset.panel === name;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
    $$(".nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === name);
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateChrome() {
    const day = currentTrip.days[activeDay];
    const total = currentTrip.days.length;
    const pct = Math.round(((activeDay + 1) / total) * 100);
    $("#chromeDay").textContent = `D${day.day}`;
    $("#chromeTagline").textContent = currentTrip.tagline || "";
    $("#progressLabel").textContent = `Day ${activeDay + 1} of ${total}`;
    $("#progressKm").textContent = `${day.km} km · ${day.hrs}`;
    $("#progressFill").style.width = `${pct}%`;
    $(".progress-bar")?.setAttribute("aria-valuenow", String(pct));
    $("#journalDayLabel").textContent = `${String(activeDay + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }

  function renderToday() {
    $("#todayDates").textContent = currentTrip.dates?.label || "";
    const facts = $("#todayFacts");
    facts.replaceChildren();
    [
      ["Distance", `${currentTrip.metrics.distanceKm.toLocaleString("en-IN")} km`],
      ["Days", String(currentTrip.metrics.days)],
      ["Riders", String(currentTrip.metrics.riders)],
      ["Nights", String(currentTrip.metrics.nights)]
    ].forEach(([label, value]) => {
      const row = make("div");
      row.append(make("dt", { text: label }), make("dd", { text: value }));
      facts.append(row);
    });

    const day = currentTrip.days[activeDay];
    const focus = $("#todayFocus");
    focus.replaceChildren(
      make("p", { className: "kicker", text: `Day ${String(day.day).padStart(2, "0")} · ${day.date}` }),
      make("h3", { text: day.title }),
      make("p", { text: `${day.km} km · ${day.hrs} · Stay · ${day.stay}` }),
      make("p", { text: day.tag })
    );
  }

  function renderDayStrip() {
    const strip = $("#dayStrip");
    strip.replaceChildren();
    currentTrip.days.forEach((day, index) => {
      const btn = make("button", {
        className: `day-tab${index === activeDay ? " is-active" : ""}`,
        attrs: {
          type: "button",
          "aria-pressed": String(index === activeDay)
        }
      });
      btn.append(
        make("span", { text: `Day ${day.day}` }),
        make("strong", { text: `${day.km} km` })
      );
      btn.addEventListener("click", () => {
        activeDay = index;
        syncDayUi();
        requestAnimationFrame(() => {
          btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        });
      });
      strip.append(btn);
    });
  }

  function appendSchedule(root, day) {
    const wrap = make("section");
    wrap.append(make("h4", { className: "block-title", text: "Timeline" }));
    const list = make("ul", { className: "schedule-list" });
    day.schedule.forEach((entry) => {
      const item = make("li", { className: "schedule-item" });
      const what = make("span", { className: "schedule-what", text: entry.w });
      what.append(make("span", { className: "tag", text: entry.tag }));
      item.append(make("time", { className: "schedule-time", text: entry.t }), what);
      list.append(item);
    });
    wrap.append(list);
    root.append(wrap);
  }

  function appendFood(root, day) {
    const wrap = make("section");
    wrap.append(make("h4", { className: "block-title", text: "Food notes" }));
    const list = make("ul", { className: "food-list" });
    day.food.forEach((food) => list.append(make("li", { className: "food-item", text: food })));
    wrap.append(list);
    root.append(wrap);
  }

  function appendStay(root, day) {
    const wrap = make("section", { className: "stay-box" });
    wrap.append(
      make("h4", {
        className: "block-title",
        text: day.bookings.length ? `Stay · ${day.stay}` : day.stay
      })
    );
    if (!day.bookings.length) {
      root.append(wrap);
      return;
    }
    day.bookings.forEach((booking) => {
      wrap.append(make("div", { className: "booking-label", text: booking.label }));
      const grid = make("div", { className: "booking-grid" });
      grid.append(
        make("input", {
          id: `${booking.id}-n`,
          attrs: {
            type: "text",
            placeholder: "Hotel / property name",
            "aria-label": `${booking.label} property name`
          }
        }),
        make("input", {
          id: `${booking.id}-r`,
          attrs: {
            type: "text",
            placeholder: "Booking reference or link",
            "aria-label": `${booking.label} reference`
          }
        })
      );
      const checkLabel = make("label");
      checkLabel.append(
        make("input", { id: `${booking.id}-ok`, attrs: { type: "checkbox" } }),
        document.createTextNode("Booked")
      );
      grid.append(checkLabel);
      wrap.append(grid);
    });
    root.append(wrap);
  }

  function renderDayCard() {
    const day = currentTrip.days[activeDay];
    const card = $("#dayCard");
    card.replaceChildren();

    const head = make("div", { className: "day-card-head" });
    head.append(
      make("span", { className: "num", text: `Day ${String(day.day).padStart(2, "0")}` }),
      make("h3", { text: day.title }),
      make("p", { className: "meta", text: `${day.date} · ${day.km} km · ${day.hrs}` }),
      make("span", { className: "day-badge", text: day.tag })
    );
    card.append(head);

    const facts = make("div", { className: "fact-row" });
    [
      ["Distance", `${day.km} km`],
      ["Saddle", day.hrs],
      ["Date", day.date]
    ].forEach(([label, value]) => {
      const cell = make("div");
      cell.append(make("span", { text: label }), make("strong", { text: value }));
      facts.append(cell);
    });
    card.append(facts);

    appendSchedule(card, day);
    appendFood(card, day);
    appendStay(card, day);

    card.append(
      make("a", {
        className: "gmaps-link",
        text: "Open route in Google Maps ↗",
        attrs: { href: day.gmaps, target: "_blank", rel: "noopener noreferrer" }
      })
    );

    // Booking fields for this day exist in the card; other days' fields live in desk list
    loadBookings();
    bindDayBookingInputs(card);
  }

  function bindDayBookingInputs(root) {
    root.addEventListener("input", (event) => {
      if (event.target.closest(".booking-grid")) saveBookings();
    });
    root.addEventListener("change", (event) => {
      if (event.target.closest(".booking-grid")) saveBookings();
    });
  }

  function syncDayUi() {
    updateChrome();
    renderToday();
    $$(".day-tab", $("#dayStrip")).forEach((btn, index) => {
      const on = index === activeDay;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    renderDayCard();
    renderMap(activeDay + 1 < currentTrip.maps.length ? activeDay + 1 : 0);
  }

  function moveDay(direction) {
    activeDay = Math.min(currentTrip.days.length - 1, Math.max(0, activeDay + direction));
    syncDayUi();
    const activeTab = $$(".day-tab", $("#dayStrip"))[activeDay];
    activeTab?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }

  function saveBookings() {
    const state = readStorage(STORAGE.bookings);
    allBookings().forEach((booking) => {
      const fields = bookingFields(booking);
      if (!fields.name) return;
      state[booking.id] = {
        name: fields.name.value,
        ref: fields.reference?.value || "",
        ok: Boolean(fields.checked?.checked)
      };
      const deskName = document.getElementById(`${booking.id}-desk-n`);
      if (deskName) deskName.value = fields.name.value;
      const deskRef = document.getElementById(`${booking.id}-desk-r`);
      if (deskRef) deskRef.value = fields.reference?.value || "";
      const deskOk = document.getElementById(`${booking.id}-desk-ok`);
      if (deskOk) deskOk.checked = Boolean(fields.checked?.checked);
    });
    writeStorage(STORAGE.bookings, state);
    updateBookingTracker();
  }

  function loadBookings() {
    const state = readStorage(STORAGE.bookings);
    allBookings().forEach((booking) => {
      const saved = state[booking.id];
      const fields = bookingFields(booking);
      if (!fields.name) return;
      fields.name.value = saved?.name || booking.name || "";
      fields.reference.value = saved?.ref || booking.ref || "";
      fields.checked.checked = Boolean(saved?.ok ?? booking.ok);
    });
    updateBookingTracker();
  }

  function updateBookingTracker() {
    const state = readStorage(STORAGE.bookings);
    const bookings = allBookings();
    const completed = bookings.filter((booking) => {
      const saved = state[booking.id];
      const fields = bookingFields(booking);
      if (fields.checked) return fields.checked.checked;
      return Boolean(saved?.ok ?? booking.ok);
    }).length;
    const percent = bookings.length ? Math.round((completed / bookings.length) * 100) : 0;
    $("#trackerLabel").textContent = `${completed} / ${bookings.length} booked`;
    $("#trackerPercent").textContent = `${percent}%`;
    $("#trackerFill").style.width = `${percent}%`;
  }

  function renderBookingList() {
    const list = $("#bookingList");
    list.replaceChildren();
    const state = readStorage(STORAGE.bookings);

    allBookings().forEach((booking) => {
      const kind = /raft|party|dinner|ticket|activity/i.test(booking.label) ? "Ticket" : "Stay";
      const saved = state[booking.id] || {};
      const card = make("article", { className: "booking-card" });
      card.append(
        make("span", { className: "kind", text: kind }),
        make("h3", { text: booking.label })
      );

      // Desk uses parallel ids with -desk suffix to avoid colliding with journal day fields
      const nameId = `${booking.id}-desk-n`;
      const refId = `${booking.id}-desk-r`;
      const okId = `${booking.id}-desk-ok`;

      const grid = make("div", { className: "booking-grid" });
      const name = make("input", {
        id: nameId,
        attrs: {
          type: "text",
          placeholder: "Hotel / property name",
          "aria-label": `${booking.label} property name`
        }
      });
      const reference = make("input", {
        id: refId,
        attrs: {
          type: "text",
          placeholder: "Booking reference or link",
          "aria-label": `${booking.label} reference`
        }
      });
      name.value = saved.name || booking.name || "";
      reference.value = saved.ref || booking.ref || "";
      const checkLabel = make("label");
      const check = make("input", { id: okId, attrs: { type: "checkbox" } });
      check.checked = Boolean(saved.ok ?? booking.ok);
      checkLabel.append(check, document.createTextNode("Booked"));
      grid.append(name, reference, checkLabel);
      card.append(grid);

      const persist = () => {
        const next = readStorage(STORAGE.bookings);
        next[booking.id] = {
          name: name.value,
          ref: reference.value,
          ok: check.checked
        };
        writeStorage(STORAGE.bookings, next);
        updateBookingTracker();
        // Mirror into journal fields if currently on that day
        const live = bookingFields(booking);
        if (live.name) live.name.value = name.value;
        if (live.reference) live.reference.value = reference.value;
        if (live.checked) live.checked.checked = check.checked;
      };

      name.addEventListener("input", persist);
      reference.addEventListener("input", persist);
      check.addEventListener("change", persist);
      list.append(card);
    });

    updateBookingTracker();
  }

  function calculatorValues() {
    const [mil, pet, riders, bikes, stay, food] = CALCULATOR_IDS.map((id) => {
      const input = document.getElementById(id);
      const minimum = Number(input.min) || 0;
      return Math.max(minimum, Number(input.value) || Number(input.defaultValue) || minimum);
    });
    return { mil, pet, riders, bikes, stay, food };
  }

  function calculateBudget() {
    const values = calculatorValues();
    const litres = Math.ceil((currentTrip.metrics.distanceKm / values.mil) * values.bikes);
    const fuel = litres * values.pet;
    const stay = values.stay * currentTrip.metrics.nights;
    const food = values.food * currentTrip.metrics.days * values.riders;
    const total = fuel + stay + food;
    const perPerson = Math.ceil(total / values.riders);
    const grid = make("div", { className: "result-grid" });
    [
      [fuel, `Fuel · ${litres} L`],
      [stay, `Stay · ${currentTrip.metrics.nights} nights`],
      [food, `Food · ${values.riders} × ${currentTrip.metrics.days} days`]
    ].forEach(([value, label]) => {
      const row = make("div");
      row.append(
        make("div", {
          className: "result-value",
          text: `₹${Math.round(value).toLocaleString("en-IN")}`
        }),
        make("div", { className: "result-label", text: label })
      );
      grid.append(row);
    });
    $("#calcResult").replaceChildren(
      grid,
      make("div", { className: "big", text: `₹${Math.round(total).toLocaleString("en-IN")} total` }),
      make("div", {
        className: "per",
        text: `About ₹${perPerson.toLocaleString("en-IN")} per person`
      })
    );
    writeStorage(STORAGE.calculator, values);
  }

  function bindCalculator() {
    const saved = readStorage(STORAGE.calculator);
    const keys = ["mil", "pet", "riders", "bikes", "stay", "food"];
    const defaults = {
      mil: currentTrip.budget.defaultMileage,
      pet: currentTrip.budget.petrolPrice,
      riders: currentTrip.metrics.riders,
      bikes: currentTrip.metrics.bikes,
      stay: currentTrip.budget.stayPerNight,
      food: currentTrip.budget.foodPerDayPerPerson
    };

    const preset = $("#bikePreset");
    currentTrip.bikes.forEach((bike) => {
      preset.append(
        make("option", {
          text: `${bike.name} · ${bike.mileage} km/l`,
          attrs: { value: String(bike.mileage) }
        })
      );
    });

    CALCULATOR_IDS.forEach((id, index) => {
      const key = keys[index];
      document.getElementById(id).value = saved[key] ?? defaults[key];
      document.getElementById(id).addEventListener("input", calculateBudget);
    });
    preset.addEventListener("change", (event) => {
      if (event.target.value) $("#calcMil").value = event.target.value;
      calculateBudget();
    });
    calculateBudget();
  }

  function updateChecklistProgress() {
    const count = currentTrip.checklist.filter((_, index) => checklistState[index]).length;
    $("#checklistProgress").textContent = `${count} of ${currentTrip.checklist.length} packed`;
  }

  function renderChecklist() {
    checklistState = readStorage(STORAGE.checks);
    const list = $("#checklist");
    list.replaceChildren();
    currentTrip.checklist.forEach((item, index) => {
      const row = make("li", { className: checklistState[index] ? "done" : "" });
      const label = make("label");
      const input = make("input", {
        attrs: { type: "checkbox", "data-check-index": String(index) }
      });
      input.checked = Boolean(checklistState[index]);
      label.append(input, make("span", { text: item }));
      row.append(label);
      list.append(row);
    });
    list.addEventListener("change", (event) => {
      const input = event.target.closest("[data-check-index]");
      if (!input) return;
      checklistState[input.dataset.checkIndex] = input.checked;
      input.closest("li").classList.toggle("done", input.checked);
      writeStorage(STORAGE.checks, checklistState);
      updateChecklistProgress();
    });
    $("#clearChecklist").addEventListener("click", () => {
      checklistState = {};
      $$("[data-check-index]", list).forEach((input) => {
        input.checked = false;
        input.closest("li").classList.remove("done");
      });
      writeStorage(STORAGE.checks, checklistState);
      updateChecklistProgress();
    });
    updateChecklistProgress();
  }

  async function copyTripBrief() {
    const status = $("#copyStatus");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(currentTrip.shareText);
      } else {
        const field = make("textarea");
        field.value = currentTrip.shareText;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.left = "-9999px";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy unavailable");
      }
      status.textContent = "Trip brief copied.";
    } catch {
      status.textContent = "Could not copy. Select the text above manually.";
    }
  }

  function collectPlanExport() {
    const stored = readStorage(STORAGE.bookings);
    const bookings = {};
    allBookings().forEach((booking) => {
      const fields = bookingFields(booking);
      const deskName = document.getElementById(`${booking.id}-desk-n`);
      bookings[booking.id] = {
        name: deskName?.value || fields.name?.value || stored[booking.id]?.name || booking.name || "",
        ref:
          document.getElementById(`${booking.id}-desk-r`)?.value ||
          fields.reference?.value ||
          stored[booking.id]?.ref ||
          booking.ref ||
          "",
        ok: Boolean(
          document.getElementById(`${booking.id}-desk-ok`)?.checked ??
            fields.checked?.checked ??
            stored[booking.id]?.ok ??
            booking.ok
        )
      };
    });
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      tripId: currentTrip.id,
      tripTitle: currentTrip.title || "Coffee, Coast & Curves",
      bookings,
      calculator: calculatorValues(),
      checklist: readStorage(STORAGE.checks)
    };
  }

  function setPlanStatus(message) {
    const status = $("#planTransferStatus");
    if (status) status.textContent = message;
  }

  function exportPlan() {
    const payload = collectPlanExport();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const stamp = payload.exportedAt.slice(0, 10);
    const link = make("a", {
      attrs: {
        href: URL.createObjectURL(blob),
        download: `road-journal-plan-${stamp}.json`
      }
    });
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    setPlanStatus("Plan downloaded.");
  }

  function applyImportedPlan(data) {
    if (!data || typeof data !== "object") throw new Error("Invalid plan file");
    if (data.tripId && data.tripId !== currentTrip.id) {
      throw new Error("Wrong trip");
    }
    if (data.bookings && typeof data.bookings === "object") {
      writeStorage(STORAGE.bookings, data.bookings);
      renderBookingList();
      loadBookings();
    }
    if (data.calculator && typeof data.calculator === "object") {
      writeStorage(STORAGE.calculator, data.calculator);
      const keys = ["mil", "pet", "riders", "bikes", "stay", "food"];
      CALCULATOR_IDS.forEach((id, index) => {
        const key = keys[index];
        if (data.calculator[key] != null) document.getElementById(id).value = data.calculator[key];
      });
      calculateBudget();
    }
    if (data.checklist && typeof data.checklist === "object") {
      writeStorage(STORAGE.checks, data.checklist);
      checklistState = data.checklist;
      $$("[data-check-index]").forEach((input) => {
        const checked = Boolean(checklistState[input.dataset.checkIndex]);
        input.checked = checked;
        input.closest("li")?.classList.toggle("done", checked);
      });
      updateChecklistProgress();
    }
    setPlanStatus("Plan imported into this device.");
  }

  function bindPlanTransfer() {
    $("#exportPlan").addEventListener("click", exportPlan);
    $("#importPlan").addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        applyImportedPlan(data);
      } catch {
        setPlanStatus("Could not import that file.");
      } finally {
        event.target.value = "";
      }
    });
  }

  function bindDeskTabs() {
    $$(".seg-btn").forEach((tab) => {
      tab.addEventListener("click", () => {
        const panel = tab.dataset.desk;
        $$(".seg-btn").forEach((item) => {
          const on = item === tab;
          item.classList.toggle("is-active", on);
          item.setAttribute("aria-selected", String(on));
        });
        $$(".desk-panel").forEach((node) => {
          const on = node.dataset.deskPanel === panel;
          node.classList.toggle("is-active", on);
          node.hidden = !on;
        });
      });
    });
  }

  function renderMap(index) {
    const embed = currentTrip.maps[index];
    if (!embed) return;
    const routes = embed.routes || [{ label: embed.label, src: embed.src }];
    const maps = routes.map((route) => {
      const figure = make("figure", { className: "route-map" });
      figure.append(
        make("figcaption", { text: route.label }),
        make("iframe", {
          attrs: {
            src: route.src,
            title: `${route.label} route map`,
            loading: "lazy",
            allowfullscreen: "",
            referrerpolicy: "no-referrer-when-downgrade"
          }
        })
      );
      return figure;
    });
    $("#map").replaceChildren(...maps);
    $$(".map-tab").forEach((tab, tabIndex) => {
      tab.classList.toggle("active", tabIndex === index);
      tab.setAttribute("aria-selected", String(tabIndex === index));
    });
  }

  function renderMapTabs() {
    const tabs = $("#mapTabs");
    tabs.replaceChildren();
    currentTrip.maps.forEach((embed, index) => {
      const button = make("button", {
        className: `map-tab${index === 0 ? " active" : ""}`,
        text: embed.label,
        attrs: {
          type: "button",
          role: "tab",
          "aria-selected": String(index === 0)
        }
      });
      button.addEventListener("click", () => renderMap(index));
      tabs.append(button);
    });
    renderMap(0);
  }

  function defaultDayIndex() {
    const start = currentTrip.dates?.start;
    if (!start) return 0;
    const today = new Date();
    const startDate = new Date(`${start}T12:00:00`);
    const diff = Math.floor((today - startDate) / 86400000);
    if (Number.isNaN(diff)) return 0;
    return Math.min(currentTrip.days.length - 1, Math.max(0, diff));
  }

  function bindNav() {
    $$(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => setPanel(btn.dataset.nav));
    });
    $("#jumpJournal").addEventListener("click", () => setPanel("journal"));
    $("#prevDay").addEventListener("click", () => moveDay(-1));
    $("#nextDay").addEventListener("click", () => moveDay(1));
    $("#copyBrief").addEventListener("click", copyTripBrief);
  }

  function init() {
    activeDay = defaultDayIndex();
    document.title = `${currentTrip.title} — Ride view`;
    $("#waBox").textContent = currentTrip.shareText;
    renderDayStrip();
    syncDayUi();
    renderBookingList();
    bindCalculator();
    renderChecklist();
    bindDeskTabs();
    bindPlanTransfer();
    renderMapTabs();
    bindNav();
    setPanel("today");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
