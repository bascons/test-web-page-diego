/* Salteñas Bolivianas — shared behavior for every page.
 * No build step, no frameworks: works as-is on GitHub Pages.
 * Bilingual (English / Spanish): see js/i18n.js for translations. */
(function () {
  "use strict";

  var S = window.SITE;
  var I = window.I18N;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var WA_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.48-8.42"/></svg>';

  /* ---------- language ---------- */
  var LANGS = ["en", "es"];
  var lang = detectLang();
  var langListeners = [];

  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage blocked */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    if (/^es\b/i.test(nav)) return "es";
    return S.defaultLanguage || "en";
  }

  /* UI string for the current language, with {placeholders} filled in */
  function t(key, vars) {
    var s = (I.ui[lang] && I.ui[lang][key]) || I.ui.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    }
    return s;
  }
  /* Bilingual config value ({en, es}) or plain string */
  function tr(v) {
    return v && typeof v === "object" ? (v[lang] || v.en) : v;
  }

  // Remember the English text written in the HTML so we can switch back to it.
  $$("[data-i18n]").forEach(function (el) {
    el._en = el.tagName === "TITLE" ? el.textContent : el.innerHTML;
  });
  $$("[data-i18n-attr]").forEach(function (el) {
    el._enAttr = {};
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var attr = pair.split(":")[0].trim();
      el._enAttr[attr] = el.getAttribute(attr);
    });
  });

  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = lang === "en" ? el._en : (I[lang] && I[lang][key]) || el._en;
      if (el.tagName === "TITLE") el.textContent = val;
      else el.innerHTML = val;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim(), key = (parts[1] || "").trim();
        var val = lang === "en" ? el._enAttr[attr] : (I[lang] && I[lang][key]) || el._enAttr[attr];
        if (val != null) el.setAttribute(attr, val);
      });
    });
  }

  function setLang(l, save) {
    if (LANGS.indexOf(l) < 0) return;
    lang = l;
    if (save) {
      try { localStorage.setItem("lang", l); } catch (e) { /* ignore */ }
    }
    applyStatic();
    fillShared();
    langListeners.forEach(function (fn) { fn(); });
  }

  /* ---------- helpers ---------- */
  function money(n) {
    return "$" + (Math.round(n * 100) / 100).toFixed(n % 1 === 0 ? 0 : 2);
  }
  function waLink(text) {
    return "https://wa.me/" + S.whatsappNumber + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg) {
    var el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._h);
    el._h = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  var singlePack = S.packs.filter(function (p) { return p.size === 1; })[0];
  var singlePrice = singlePack ? singlePack.price : S.packs[S.packs.length - 1].price;

  /* Best price for n salteñas using the largest packs first */
  function priceFor(n) {
    var rem = n, total = 0, lines = [];
    S.packs.forEach(function (p) {
      var k = Math.floor(rem / p.size);
      if (k > 0) {
        lines.push({ pack: p, qty: k, subtotal: k * p.price });
        total += k * p.price;
        rem -= k * p.size;
      }
    });
    var regular = n * singlePrice;
    return { total: total, lines: lines, regular: regular, saved: Math.max(0, regular - total) };
  }

  /* ---------- shared: nav, language switch, promo, links ---------- */
  var toggle = $(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  $$(".lang-switch button[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  // Floating WhatsApp bubble on every page
  var fab = document.createElement("a");
  fab.className = "wa-float";
  fab.setAttribute("data-wa", "wa.question");
  fab.setAttribute("data-wa-aria", "wa.float");
  fab.innerHTML = WA_ICON;
  document.body.appendChild(fab);

  /* Fill everything that depends on settings or language (runs on every language change) */
  function fillShared() {
    $$("[data-promo]").forEach(function (el) { el.textContent = tr(S.promo); });
    $$("[data-phone]").forEach(function (el) { el.textContent = S.phoneDisplay; });
    $$("[data-zelle]").forEach(function (el) { el.textContent = S.zellePhone; });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$("[data-wa]").forEach(function (a) {
      a.href = waLink(t(a.getAttribute("data-wa")));
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-wa-aria]").forEach(function (a) { a.setAttribute("aria-label", t(a.getAttribute("data-wa-aria"))); });
    $$("[data-wa-icon]").forEach(function (el) {
      if (!el.querySelector("svg")) el.insertAdjacentHTML("afterbegin", WA_ICON);
    });
    $$(".lang-switch").forEach(function (g) { g.setAttribute("aria-label", t("lang.group")); });
    $$(".lang-switch button[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      copyText(text).then(
        function () { toast(t("copied", { text: text })); },
        function () { toast(t("copyFail")); }
      );
    });
  });

  /* ---------- home: flavors & offers ---------- */
  var flavorGrid = $("#flavor-grid");
  if (flavorGrid) {
    langListeners.push(function () {
      flavorGrid.innerHTML = S.flavors.map(function (f) {
        return (
          '<article class="card flavor-card" style="--c:' + f.color + ';--c-soft:' + f.color + '22">' +
            '<span class="tag">' + esc(tr(f.tag)) + "</span>" +
            '<div class="art"><img src="assets/saltena.svg" alt="' + esc(f.name) + '" loading="lazy" width="200" height="150"></div>' +
            "<h3>" + esc(f.name) + "</h3>" +
            "<p>" + esc(tr(f.desc)) + "</p>" +
          "</article>"
        );
      }).join("");
    });
  }

  var offerGrid = $("#offer-grid");
  if (offerGrid) {
    langListeners.push(function () {
      var packs = S.packs.slice().sort(function (a, b) { return a.size - b.size; });
      offerGrid.innerHTML = packs.map(function (p) {
        var each = p.price / p.size;
        var save = p.size * singlePrice - p.price;
        var parts = money(p.price).replace("$", "").split(".");
        return (
          '<article class="card offer' + (p.popular ? " popular" : "") + '">' +
            (p.popular ? '<span class="ribbon">' + t("offer.popular") + "</span>" : "") +
            '<div class="count">' + p.size + "</div>" +
            "<h3>" + esc(p.name) + "</h3>" +
            '<div class="price"><sup>$</sup>' + parts[0] + (parts[1] ? "<sup>." + parts[1] + "</sup>" : "") + "</div>" +
            '<div class="each">' + (p.size > 1 ? t("offer.each", { price: money(each) }) : t("offer.single")) + "</div>" +
            (save > 0 ? '<span class="save">' + t("offer.save", { amount: money(save) }) + "</span>" : "") +
            '<p class="note">' + esc(tr(p.note)) + "</p>" +
            '<a class="btn ' + (p.popular ? "btn-primary" : "btn-outline") + '" href="order.html?qty=' + p.size + '#builder">' +
              esc(t("offer.btn", { name: p.name })) + "</a>" +
          "</article>"
        );
      }).join("");
    });
  }

  /* ---------- order page: builder ---------- */
  var builder = $("#order-builder");
  if (builder) initBuilder();

  function initBuilder() {
    var qty = {};
    S.flavors.forEach(function (f) { qty[f.id] = 0; });

    var rows = $("#qty-rows");
    var quick = $("#quick-add");

    function drawRows() {
      rows.innerHTML = S.flavors.map(function (f) {
        var n = esc(f.name);
        return (
          '<div class="qty-row">' +
            '<img src="assets/saltena.svg" alt="" width="64" height="48">' +
            "<div><h3><span class=\"dot\" style=\"background:" + f.color + '"></span>' + n + "</h3>" +
            "<small>" + esc(tr(f.tag)) + "</small></div>" +
            '<div class="stepper" role="group" aria-label="' + esc(t("qty.label", { name: f.name })) + '">' +
              '<button type="button" data-step="-1" data-id="' + f.id + '" aria-label="' + esc(t("qty.remove", { name: f.name })) + '">−</button>' +
              '<input type="number" min="0" max="500" inputmode="numeric" value="' + qty[f.id] + '" data-id="' + f.id + '" aria-label="' + n + '">' +
              '<button type="button" data-step="1" data-id="' + f.id + '" aria-label="' + esc(t("qty.add", { name: f.name })) + '">+</button>' +
            "</div>" +
          "</div>"
        );
      }).join("");

      quick.setAttribute("aria-label", t("quick.label"));
      quick.innerHTML = S.packs.filter(function (p) { return p.size > 1; }).slice().reverse().map(function (p) {
        return '<button type="button" class="chip" data-fill="' + p.size + '">+ ' + esc(p.name) + " (" + p.size + ")</button>";
      }).join("") + '<button type="button" class="chip" data-clear>' + t("quick.clear") + "</button>";
    }

    function setQty(id, v) {
      v = Math.max(0, Math.min(500, parseInt(v, 10) || 0));
      qty[id] = v;
      var input = $('input[data-id="' + id + '"]', rows);
      if (input && String(input.value) !== String(v)) input.value = v;
    }

    rows.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-step]");
      if (!b) return;
      var id = b.getAttribute("data-id");
      setQty(id, qty[id] + parseInt(b.getAttribute("data-step"), 10));
      render();
    });
    rows.addEventListener("input", function (e) {
      if (e.target.matches("input[data-id]")) {
        setQty(e.target.getAttribute("data-id"), e.target.value);
        render();
      }
    });

    // Fill a pack evenly across the flavors already chosen (or the first two)
    function addPack(size) {
      var chosen = S.flavors.filter(function (f) { return qty[f.id] > 0; });
      if (!chosen.length) chosen = S.flavors.slice(0, 2);
      for (var i = 0; i < size; i++) {
        var f = chosen[i % chosen.length];
        setQty(f.id, qty[f.id] + 1);
      }
    }

    quick.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-clear")) {
        S.flavors.forEach(function (f) { setQty(f.id, 0); });
      } else {
        addPack(parseInt(b.getAttribute("data-fill"), 10));
      }
      render();
    });

    $$('input[name="fulfillment"]', builder).forEach(function (r) { r.addEventListener("change", render); });
    ["#o-name", "#o-date", "#o-notes", "#o-address"].forEach(function (s) {
      var el = $(s, builder);
      if (el) el.addEventListener("input", render);
    });

    // Earliest date = tomorrow
    var dateInput = $("#o-date");
    if (dateInput) {
      var d = new Date();
      d.setDate(d.getDate() + 1);
      dateInput.min = d.toISOString().slice(0, 10);
    }

    // Pre-fill from ?qty= links on the home page
    var preset = parseInt(new URLSearchParams(location.search).get("qty"), 10);
    if (preset > 0) addPack(preset);

    function render() {
      var n = 0;
      S.flavors.forEach(function (f) { n += qty[f.id]; });
      var p = priceFor(n);
      var delivery = $('input[name="fulfillment"]:checked', builder);
      var isDelivery = delivery && delivery.value === "delivery";
      var fee = isDelivery && n > 0 ? S.deliveryFee : 0;
      var total = p.total + fee;

      var feeLabel = $("#delivery-fee");
      if (feeLabel) feeLabel.textContent = S.deliveryFee ? "+" + money(S.deliveryFee) : t("fee.free");

      var addrWrap = $("#address-wrap");
      if (addrWrap) addrWrap.hidden = !isDelivery;

      $("#sum-count").textContent = n + " " + (n === 1 ? t("sum.one") : t("sum.many"));

      var list = $("#sum-lines");
      if (!n) {
        list.innerHTML = '<li class="empty-note">' + t("sum.empty") + "</li>";
      } else {
        var html = S.flavors.filter(function (f) { return qty[f.id] > 0; }).map(function (f) {
          return "<li><span>" + qty[f.id] + " × " + esc(f.name) + "</span></li>";
        }).join("");
        html += p.lines.map(function (l) {
          return '<li class="muted"><span>' + l.qty + " × " + esc(l.pack.name) + (l.pack.size > 1 ? " (" + l.pack.size + ")" : "") +
            "</span><span>" + money(l.subtotal) + "</span></li>";
        }).join("");
        if (fee) html += '<li class="muted"><span>' + t("sum.delivery") + "</span><span>" + money(fee) + "</span></li>";
        if (p.saved > 0) html += '<li class="saving"><span>' + t("sum.savings") + "</span><span>−" + money(p.saved) + "</span></li>";
        list.innerHTML = html;
      }
      $("#sum-total").textContent = money(total);
      $$("[data-total]").forEach(function (el) { el.textContent = money(total); });

      var nextPack = S.packs.slice().reverse().filter(function (pk) { return pk.size > n && pk.size > 1; })[0];
      var hint = $("#sum-hint");
      if (hint) {
        if (n > 0 && nextPack && nextPack.size - n <= 3) {
          hint.textContent = t("sum.hint", { n: nextPack.size - n, name: nextPack.name });
          hint.hidden = false;
        } else {
          hint.hidden = true;
        }
      }

      // WhatsApp order message, written in the visitor's language
      var name = ($("#o-name") || {}).value || "";
      var date = ($("#o-date") || {}).value || "";
      var notes = ($("#o-notes") || {}).value || "";
      var address = ($("#o-address") || {}).value || "";
      var msg = t("msg.intro") + "\n";
      S.flavors.forEach(function (f) { if (qty[f.id]) msg += "• " + qty[f.id] + " × " + f.name + "\n"; });
      msg += "\n" + t("msg.total", { total: money(total), n: n, extra: fee ? t("msg.inclDelivery") : "" });
      msg += "\n" + (isDelivery ? t("msg.delivery") + (address ? t("msg.to") + address : "") : t("msg.pickup"));
      if (date) msg += "\n" + t("msg.date") + date;
      if (name) msg += "\n" + t("msg.name") + name;
      if (notes) msg += "\n" + t("msg.notes") + notes;
      msg += "\n\n" + t("msg.zelle", { phone: S.zellePhone });

      var send = $("#send-order");
      send.href = waLink(msg);
      send.classList.toggle("is-disabled", n === 0);
      send.setAttribute("aria-disabled", String(n === 0));
    }

    $("#send-order").addEventListener("click", function (e) {
      if (this.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        toast(t("sum.needOne"));
      }
    });

    langListeners.push(function () { drawRows(); render(); });
  }

  /* ---------- contact page: form ---------- */
  var form = $("#contact-form");
  if (form) {
    // Plain HTML fallback works without JS; with JS we send in the background.
    form.action = "https://formsubmit.co/" + S.contactEmail;
    var status = $("#form-status");
    var btn = $('button[type="submit"]', form);
    var next = $('input[name="_next"]', form);
    if (next) next.value = new URL("thanks.html", location.href).href;

    langListeners.push(function () { status.className = "form-status"; status.textContent = ""; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if ($('input[name="_honey"]', form).value) return; // bot

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.language = lang === "es" ? "Español" : "English";
      data._subject = t("form.subject", { name: data.name || t("form.someone"), biz: S.businessName });

      btn.disabled = true;
      var label = btn.innerHTML;
      btn.textContent = t("form.sending");
      status.className = "form-status";

      fetch("https://formsubmit.co/ajax/" + S.contactEmail, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
        .then(function (res) {
          if (res.ok && String(res.body.success) === "true") {
            status.className = "form-status ok";
            status.textContent = t("form.ok");
            form.reset();
          } else {
            throw new Error(res.body && res.body.message);
          }
        })
        .catch(function () {
          status.className = "form-status err";
          status.innerHTML = t("form.err", {
            wa: waLink(t("form.waFallback", { msg: data.message || "" })),
            email: S.contactEmail
          });
        })
        .then(function () {
          btn.disabled = false;
          btn.innerHTML = label;
        });
    });
  }

  /* ---------- start ---------- */
  setLang(lang, false);
})();
