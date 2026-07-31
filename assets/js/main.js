/* =========================================================
   Dolores Sciarra — Psicologa
   Menu, sottomenu, animazioni, validazione dei moduli
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ---------- 1. Menu principale su mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principale");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });
  }

  /* ---------- 2. Sottomenu (pattern disclosure) ---------- */
  var subToggles = Array.prototype.slice.call(document.querySelectorAll(".nav__sub-toggle"));

  function chiudiSottomenu(escluso) {
    subToggles.forEach(function (btn) {
      if (btn === escluso) { return; }
      btn.parentNode.setAttribute("data-open", "false");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  subToggles.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var li = btn.parentNode;
      var open = li.getAttribute("data-open") === "true";
      chiudiSottomenu(btn);
      li.setAttribute("data-open", String(!open));
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  // Clic fuori: chiude i sottomenu aperti
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".nav__item--has-sub")) { chiudiSottomenu(null); }
  });

  // Esc: chiude prima il sottomenu, poi il menu principale
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") { return; }
    var apertoSub = document.querySelector('.nav__item--has-sub[data-open="true"]');
    if (apertoSub) {
      chiudiSottomenu(null);
      var b = apertoSub.querySelector(".nav__sub-toggle");
      if (b) { b.focus(); }
      return;
    }
    if (nav && nav.getAttribute("data-open") === "true") {
      nav.setAttribute("data-open", "false");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    }
  });

  /* ---------- 3. Anno corrente nel footer ---------- */
  document.querySelectorAll("[data-anno]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 4. Comparsa graduale dei blocchi ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var blocks = document.querySelectorAll(".reveal");

  if (reduced || !("IntersectionObserver" in window)) {
    blocks.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    blocks.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 5. Validazione dei moduli ---------- */
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v); }
  function isTelefono(v) {
    return /^[0-9+\s().-]{6,20}$/.test(v) && (v.replace(/\D/g, "").length >= 6);
  }

  function messaggioErrore(el) {
    var vuoto = el.getAttribute("data-msg") || "Questo campo è obbligatorio.";
    var formato = el.getAttribute("data-msg-format") || "Controlla il formato di questo campo.";
    var regola = el.getAttribute("data-rule") || "";
    var min = parseInt(el.getAttribute("data-min") || "0", 10);

    if (el.type === "checkbox") { return el.checked ? "" : vuoto; }

    var v = el.value.trim();
    if (v === "") { return el.required ? vuoto : ""; }
    if (regola === "email" && !isEmail(v)) { return formato; }
    if (regola === "telefono" && !isTelefono(v)) { return formato; }
    if (regola === "contatto" && !isEmail(v) && !isTelefono(v)) { return formato; }
    if (min && v.length < min) { return vuoto; }
    return "";
  }

  function preparaForm(form) {
    var statusId = form.getAttribute("data-status") || "form-status";
    var status = document.getElementById(statusId);
    var campi = Array.prototype.slice.call(
      form.querySelectorAll("input[required], textarea[required], input[data-rule], textarea[data-rule]")
    );

    function boxErrore(el) { return document.getElementById(el.id + "-error"); }

    function pulisci(el) {
      el.removeAttribute("aria-invalid");
      var b = boxErrore(el);
      if (b) { b.textContent = ""; }
    }

    function mostra(el, msg) {
      el.setAttribute("aria-invalid", "true");
      var b = boxErrore(el);
      if (b) { b.textContent = msg; }
    }

    function setStatus(msg, errore) {
      if (!status) { return; }
      status.textContent = msg;
      status.hidden = false;
      status.classList.toggle("form-status--error", Boolean(errore));
      status.setAttribute("role", "status");
    }

    campi.forEach(function (el) {
      el.addEventListener("input", function () { pulisci(el); });
      el.addEventListener("change", function () { pulisci(el); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var primoErrore = null;
      campi.forEach(function (el) {
        pulisci(el);
        var msg = messaggioErrore(el);
        if (msg) {
          mostra(el, msg);
          primoErrore = primoErrore || el;
        }
      });

      if (primoErrore) {
        setStatus("Il messaggio non è stato inviato: controlla i campi segnalati.", true);
        primoErrore.focus();
        return;
      }

      var endpoint = form.getAttribute("action");
      if (!endpoint || endpoint.indexOf("SOSTITUIRE") !== -1) {
        setStatus(
          "Anteprima: i dati sono corretti, ma il modulo non è ancora collegato a un servizio di invio. " +
          "Vedi il file LEGGIMI.md per attivarlo.",
          false
        );
        return;
      }

      var button = form.querySelector("button[type='submit']");
      var etichetta = button ? button.textContent : "";
      if (button) { button.disabled = true; button.textContent = "Invio in corso…"; }

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) { throw new Error("Invio non riuscito"); }
          form.reset();
          setStatus("Messaggio inviato. Ti risponderò entro due giorni lavorativi.", false);
        })
        .catch(function () {
          setStatus(
            "L'invio non è andato a buon fine. Puoi riprovare tra qualche minuto oppure scrivere " +
            "direttamente all'indirizzo email indicato in fondo alla pagina.",
            true
          );
        })
        .finally(function () {
          if (button) { button.disabled = false; button.textContent = etichetta; }
        });
    });
  }

  document.querySelectorAll("form[data-validate]").forEach(preparaForm);
})();

/* =========================================================
   Accordion responsivo e sidebar ancorata (pagina Aree di intervento)
   ========================================================= */
(function () {
  "use strict";

  /* --- Accordion: chiuso su mobile, aperto da tablet in su --- */
  var acc = Array.prototype.slice.call(document.querySelectorAll("details.acc"));
  if (acc.length) {
    var mq = window.matchMedia("(min-width: 700px)");
    function adatta(e) {
      acc.forEach(function (d) { d.open = e.matches; });
    }
    adatta(mq);
    if (mq.addEventListener) { mq.addEventListener("change", adatta); }
    else if (mq.addListener) { mq.addListener(adatta); }
  }

  /* --- Sidebar: evidenzia la sezione visibile --- */
  var voci = Array.prototype.slice.call(document.querySelectorAll(".sidebar__nav a[href^='#']"));
  if (!voci.length || !("IntersectionObserver" in window)) { return; }

  var mappa = {};
  var sezioni = [];
  voci.forEach(function (a) {
    var t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) { mappa[t.id] = a; sezioni.push(t); }
  });

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      voci.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (mappa[e.target.id]) { mappa[e.target.id].setAttribute("aria-current", "true"); }
    });
  }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });

  sezioni.forEach(function (s) { spy.observe(s); });
})();
