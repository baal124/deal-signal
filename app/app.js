/* Deal Signal — search, filters, sorting, the detail sheet and the
   deal-quality signal. No network requests: the deals are in deals.js,
   loaded before this file.
 *
 * The board reads its starting state from the URL query string
 * (?q=, ?signal=, ?category=, ?store=, ?minoff=, ?last24=, ?sort=,
 * ?deal=<id>) and writes the state back on every change, so any view of
 * the board can be linked to and reproduced — that is how the
 * screenshots in ../screenshots were taken. */
(function () {
  "use strict";

  var DEALS = (window.DEALS || []).slice();
  var NOW = DEALS.reduce(function (m, d) {
    return Math.max(m, Date.parse(d.checkedAt));
  }, 0);

  var state = {
    q: "",
    sig: "all",
    cat: "all",
    stores: [],
    minoff: 0,
    last24: false,
    sort: "off"
  };

  function $(sel) {
    return document.querySelector(sel);
  }

  /* ---------- numbers ---------- */

  function money(n) {
    var hasCents = Math.round(n * 100) % 100 !== 0;
    return (
      "$" +
      n.toLocaleString("en-US", {
        minimumFractionDigits: hasCents ? 2 : 0,
        maximumFractionDigits: 2
      })
    );
  }

  function pct(x) {
    return Math.round(x * 100) + "%";
  }

  function discount(d) {
    return 1 - d.sale / d.usual;
  }

  function saving(d) {
    return d.usual - d.sale;
  }

  function ago(ts) {
    var mins = Math.max(0, Math.round((NOW - Date.parse(ts)) / 60000));
    if (mins < 1) return "just now";
    if (mins < 60) return mins + "m ago";
    return Math.round(mins / 60) + "h ago";
  }

  function stamp(ts) {
    var iso = new Date(ts).toISOString();
    return iso.slice(0, 10) + " " + iso.slice(11, 16) + " UTC";
  }

  function lowLine(d) {
    var diff = d.sale - d.low90;
    if (diff <= 0.5) return "matches its 90-day low of " + money(d.low90);
    return money(diff) + " above its 90-day low of " + money(d.low90);
  }

  /* The signal is the point of the board: a discount only counts as a deal
     if it beats what the product has actually been selling for. A big
     percentage off a price nobody paid is marketing, not a deal. */
  function signal(d) {
    var off = discount(d);
    var atLow = d.sale <= d.low90 * 1.001;
    if (atLow && off >= 0.2) {
      return {
        key: "record",
        label: "Record low",
        why: "Lowest we have recorded in 90 days — " + pct(off) + " under the usual price."
      };
    }
    if (off >= 0.25) {
      return {
        key: "real",
        label: "Real deal",
        why: pct(off) + " under the usual price, " + lowLine(d) + "."
      };
    }
    if (off >= 0.12) {
      return {
        key: "fair",
        label: "Fair",
        why: "Only " + pct(off) + " under the usual price and " + lowLine(d) + "."
      };
    }
    return {
      key: "weak",
      label: "Weak",
      why: "Just " + pct(off) + " off — this is not a Black Friday price, " + lowLine(d) + "."
    };
  }

  /* ---------- filtering ---------- */

  function matches(d) {
    if (state.sig !== "all" && signal(d).key !== state.sig) return false;
    if (state.cat !== "all" && d.category !== state.cat) return false;
    if (state.stores.length && state.stores.indexOf(d.store) === -1) return false;
    if (state.minoff > 0 && discount(d) * 100 < state.minoff) return false;
    if (state.last24 && NOW - Date.parse(d.checkedAt) > 24 * 3600 * 1000) return false;
    if (state.q) {
      var hay = (d.product + " " + d.brand + " " + d.store + " " + d.category).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function sortDeals(list) {
    var by = state.sort;
    return list.sort(function (a, b) {
      if (by === "price") return a.sale - b.sale;
      if (by === "save") return saving(b) - saving(a);
      if (by === "check") return Date.parse(b.checkedAt) - Date.parse(a.checkedAt);
      return discount(b) - discount(a);
    });
  }

  function filtered() {
    return sortDeals(DEALS.filter(matches));
  }

  /* ---------- chrome ---------- */

  function renderStamp() {
    $("#stamp").textContent = "prices checked " + stamp(NOW).slice(11, 16) + " UTC";
  }

  function renderStats() {
    var stores = {};
    var atLow = 0;
    var offs = [];
    DEALS.forEach(function (d) {
      stores[d.store] = true;
      if (signal(d).key === "record") atLow += 1;
      offs.push(discount(d) * 100);
    });
    offs.sort(function (a, b) {
      return a - b;
    });
    var median = Math.round(offs[Math.floor(offs.length / 2)]);

    var cells = [
      ["Deals on the board", DEALS.length],
      ["Stores", Object.keys(stores).length],
      ["Median discount", median + "%"],
      ["At a 90-day low", atLow],
      ["Last sweep", stamp(NOW).slice(11, 16) + " <small>UTC</small>"]
    ];

    $("#stats").innerHTML = cells
      .map(function (c) {
        return "<div><dt>" + c[0] + "</dt><dd>" + c[1] + "</dd></div>";
      })
      .join("");
  }

  function renderChips() {
    var signals = [
      ["all", "Any"],
      ["record", "Record low"],
      ["real", "Real deal"],
      ["fair", "Fair"],
      ["weak", "Weak"]
    ];
    var counts = {};
    DEALS.forEach(function (d) {
      var k = signal(d).key;
      counts[k] = (counts[k] || 0) + 1;
    });

    $("#sigchips").innerHTML = signals
      .map(function (s) {
        var n = s[0] === "all" ? DEALS.length : counts[s[0]] || 0;
        return (
          '<button class="chip" type="button" data-sig="' +
          s[0] +
          '" aria-pressed="' +
          (state.sig === s[0]) +
          '">' +
          s[1] +
          " <b>" +
          n +
          "</b></button>"
        );
      })
      .join("");

    var cats = ["all"];
    DEALS.forEach(function (d) {
      if (cats.indexOf(d.category) === -1) cats.push(d.category);
    });

    $("#catchips").innerHTML = cats
      .map(function (c) {
        var n =
          c === "all"
            ? DEALS.length
            : DEALS.filter(function (d) {
                return d.category === c;
              }).length;
        return (
          '<button class="chip" type="button" data-cat="' +
          c +
          '" aria-pressed="' +
          (state.cat === c) +
          '">' +
          (c === "all" ? "Every category" : c) +
          " <b>" +
          n +
          "</b></button>"
        );
      })
      .join("");

    var byStore = {};
    DEALS.forEach(function (d) {
      byStore[d.store] = (byStore[d.store] || 0) + 1;
    });

    $("#stores").innerHTML = Object.keys(byStore)
      .sort()
      .map(function (name) {
        return (
          "<li><label><input type=\"checkbox\" value=\"" +
          name +
          "\" " +
          (state.stores.indexOf(name) !== -1 ? "checked" : "") +
          " /><span>" +
          name +
          "</span><b>" +
          byStore[name] +
          "</b></label></li>"
        );
      })
      .join("");
  }

  function renderCount(n) {
    var parts = [];
    if (state.q) parts.push("“" + state.q + "”");
    if (state.sig !== "all") parts.push(state.sig);
    if (state.cat !== "all") parts.push(state.cat);
    if (state.stores.length) parts.push(state.stores.length + " stores");
    if (state.minoff > 0) parts.push(state.minoff + "%+ off");
    if (state.last24) parts.push("checked today");

    $("#count").innerHTML =
      "<b>" +
      n +
      "</b> of " +
      DEALS.length +
      " deals" +
      (parts.length ? " · " + parts.join(" · ") : "");

    var active =
      (state.q ? 1 : 0) +
      (state.sig !== "all" ? 1 : 0) +
      (state.cat !== "all" ? 1 : 0) +
      state.stores.length +
      (state.minoff > 0 ? 1 : 0) +
      (state.last24 ? 1 : 0);
    $("#fcount").textContent = active ? active + " active" : "none";
  }

  /* ---------- cards ---------- */

  function card(d) {
    var s = signal(d);
    var off = discount(d);
    return (
      '<article class="card" tabindex="0" data-id="' +
      d.id +
      '" aria-label="' +
      d.product +
      " at " +
      d.store +
      '">' +
      '<div class="card-top"><span class="cat">' +
      d.category +
      '</span><span class="sig sig-' +
      s.key +
      '">' +
      s.label +
      "</span></div>" +
      "<h3>" +
      d.product +
      "</h3>" +
      '<p class="meta"><span class="store">' +
      d.store +
      '</span><span class="dot">·</span>price checked ' +
      ago(d.checkedAt) +
      "</p>" +
      '<div class="price"><span class="now">' +
      money(d.sale) +
      '</span><span class="was">' +
      money(d.usual) +
      '</span><span class="off">−' +
      pct(off) +
      "</span></div>" +
      '<p class="why">' +
      s.why +
      "</p>" +
      '<div class="card-foot"><span class="low">90-day low ' +
      money(d.low90) +
      '</span><a class="btn" href="' +
      d.url +
      '" target="_blank" rel="noopener">Open at ' +
      d.store +
      " ↗</a></div>" +
      "</article>"
    );
  }

  /* Keep the address bar describing the current view, so a filtered
     board can be shared or bookmarked and lands exactly here. On
     file:// some browsers refuse history writes — the board itself
     does not care, so failures are ignored. */
  function syncUrl() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.sig !== "all") p.set("signal", state.sig);
    if (state.cat !== "all") p.set("category", state.cat);
    if (state.stores.length) p.set("store", state.stores.join(","));
    if (state.minoff > 0) p.set("minoff", String(state.minoff));
    if (state.last24) p.set("last24", "1");
    if (state.sort !== "off") p.set("sort", state.sort);
    var qs = p.toString();
    try {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (qs ? "?" + qs : "")
      );
    } catch (err) {
      /* file:// — the view still works, it just is not in the URL */
    }
  }

  function render() {
    var list = filtered();
    $("#grid").innerHTML = list.map(card).join("");
    $("#empty").hidden = list.length > 0;
    renderCount(list.length);
    renderChips();
    syncUrl();
  }

  /* ---------- detail sheet ---------- */

  function openSheet(id) {
    var d = DEALS.filter(function (x) {
      return x.id === id;
    })[0];
    if (!d) return;
    var s = signal(d);

    $("#sheetbody").innerHTML =
      '<span class="cat">' +
      d.category +
      " · " +
      d.brand +
      "</span>" +
      "<h2 id=\"sheetTitle\">" +
      d.product +
      "</h2>" +
      '<p class="meta"><span class="store">' +
      d.store +
      "</span><span class=\"dot\">·</span>" +
      d.id +
      "</p>" +
      '<div class="price"><span class="now">' +
      money(d.sale) +
      '</span><span class="was">' +
      money(d.usual) +
      '</span><span class="off">−' +
      pct(discount(d)) +
      "</span></div>" +
      '<span class="sig sig-' +
      s.key +
      '">' +
      s.label +
      "</span>" +
      '<p class="why">' +
      s.why +
      "</p>" +
      '<dl class="facts">' +
      "<div><dt>Price we saw</dt><dd>" +
      money(d.sale) +
      "</dd></div>" +
      "<div><dt>Usual price</dt><dd>" +
      money(d.usual) +
      "</dd></div>" +
      "<div><dt>You save</dt><dd>" +
      money(saving(d)) +
      "</dd></div>" +
      "<div><dt>90-day low</dt><dd>" +
      money(d.low90) +
      "</dd></div>" +
      "<div><dt>Checked at</dt><dd>" +
      stamp(d.checkedAt) +
      "</dd></div>" +
      "<div><dt>Store</dt><dd>" +
      d.store +
      "</dd></div>" +
      "</dl>" +
      '<div class="sheet-actions">' +
      '<a class="btn" href="' +
      d.url +
      '" target="_blank" rel="noopener">Open at ' +
      d.store +
      " ↗</a>" +
      '<button class="sheet-close" type="button" id="sheetclose">Close</button>' +
      "</div>" +
      '<p class="sheet-note">The link is the store\'s own product page, with no affiliate tag added. Stock and price can change after ' +
      stamp(d.checkedAt) +
      "; confirm it at the store before you buy.</p>";

    $("#sheet").hidden = false;
    document.body.style.overflow = "hidden";
    $("#sheetclose").focus();
  }

  function closeSheet() {
    $("#sheet").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- events ---------- */

  function syncRange() {
    $("#minout").textContent = state.minoff > 0 ? state.minoff + "%+" : "any";
  }

  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (chip) {
      if (chip.dataset.sig) state.sig = chip.dataset.sig;
      if (chip.dataset.cat) state.cat = chip.dataset.cat;
      render();
      return;
    }
    if (e.target.closest("a")) return; // store links leave the board
    var cardEl = e.target.closest(".card");
    if (cardEl) openSheet(cardEl.dataset.id);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== $("#find")) {
      e.preventDefault();
      $("#find").focus();
    }
    if (e.key === "Escape") {
      if (!$("#sheet").hidden) closeSheet();
      else if (document.activeElement === $("#find")) $("#find").blur();
    }
    if (
      (e.key === "Enter" || e.key === " ") &&
      document.activeElement &&
      document.activeElement.classList.contains("card")
    ) {
      e.preventDefault();
      openSheet(document.activeElement.dataset.id);
    }
  });

  $("#find").addEventListener("input", function (e) {
    state.q = e.target.value.trim().toLowerCase();
    render();
  });

  $("#stores").addEventListener("change", function (e) {
    var name = e.target.value;
    if (e.target.checked) state.stores.push(name);
    else
      state.stores = state.stores.filter(function (s) {
        return s !== name;
      });
    render();
  });

  $("#minoff").addEventListener("input", function (e) {
    state.minoff = Number(e.target.value);
    syncRange();
    render();
  });

  $("#last24").addEventListener("change", function (e) {
    state.last24 = e.target.checked;
    render();
  });

  $("#sort").addEventListener("change", function (e) {
    state.sort = e.target.value;
    render();
  });

  function resetAll() {
    state.q = "";
    state.sig = "all";
    state.cat = "all";
    state.stores = [];
    state.minoff = 0;
    state.last24 = false;
    state.sort = "off";
    $("#find").value = "";
    $("#minoff").value = "0";
    $("#last24").checked = false;
    $("#sort").value = "off";
    syncRange();
    render();
  }

  $("#reset").addEventListener("click", resetAll);
  $("#reset2").addEventListener("click", resetAll);

  $("#ftoggle").addEventListener("click", function () {
    var rail = $("#rail");
    rail.classList.toggle("open");
    this.setAttribute("aria-expanded", String(rail.classList.contains("open")));
  });

  $("#sheetback").addEventListener("click", closeSheet);

  /* ---------- starting state from the URL ---------- */

  function applyParams() {
    var p = new URLSearchParams(window.location.search);
    if (p.get("q")) {
      state.q = p.get("q").trim().toLowerCase();
      $("#find").value = p.get("q");
    }
    if (p.get("signal")) state.sig = p.get("signal");
    if (p.get("category")) state.cat = p.get("category");
    if (p.get("store")) {
      state.stores = p
        .get("store")
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
    }
    if (p.get("minoff")) {
      state.minoff = Number(p.get("minoff")) || 0;
      $("#minoff").value = String(state.minoff);
    }
    if (p.get("last24") === "1") {
      state.last24 = true;
      $("#last24").checked = true;
    }
    if (p.get("sort")) {
      state.sort = p.get("sort");
      $("#sort").value = state.sort;
    }
    return p.get("deal");
  }

  /* ---------- boot ---------- */

  var dealParam = applyParams();
  renderStamp();
  renderStats();
  syncRange();
  render();
  if (dealParam) openSheet(dealParam);
})();
