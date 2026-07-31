/* =========================================================
   Dolores Sciarra — Psicologa
   Script del sito: menu mobile, animazioni, form contatti
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ---------- 1. Menu di navigazione su mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principale");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.getAttribute("data-open") === "true") {
        nav.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- 2. Anno corrente nel footer ---------- */
  var anni = document.querySelectorAll("[data-anno]");
  anni.forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- 3. Comparsa graduale dei blocchi ---------- */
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

  /* ---------- 4. Form contatti: validazione e invio ---------- */
  var form = document.getElementById("form-contatti");
  if (!form) { return; }

  var status = document.getElementById("form-status");

  function showError(input, message) {
    var box = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", "true");
    if (box) { box.textContent = message; }
  }

  function clearError(input) {
    var box = document.getElementById(input.id + "-error");
    input.removeAttribute("aria-invalid");
    if (box) { box.textContent = ""; }
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim());
  }

  function setStatus(message, isError) {
    if (!status) { return; }
    status.textContent = message;
    status.hidden = false;
    status.classList.toggle("form-status--error", Boolean(isError));
    status.setAttribute("role", "status");
  }

  form.querySelectorAll("input, textarea, select").forEach(function (el) {
    el.addEventListener("input", function () { clearError(el); });
    el.addEventListener("change", function () { clearError(el); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nome = form.elements["nome"];
    var email = form.elements["email"];
    var telefono = form.elements["telefono"];
    var messaggio = form.elements["messaggio"];
    var consenso = form.elements["consenso"];
    var primoErrore = null;

    [nome, email, telefono, messaggio, consenso].forEach(clearError);

    if (nome.value.trim().length < 2) {
      showError(nome, "Scrivi il nome con cui vuoi che ti risponda.");
      primoErrore = primoErrore || nome;
    }
    if (!isEmail(email.value)) {
      showError(email, "Controlla l'indirizzo email: serve per poterti rispondere.");
      primoErrore = primoErrore || email;
    }
    if (telefono.value.trim() !== "" && !/^[0-9+\s().-]{6,20}$/.test(telefono.value.trim())) {
      showError(telefono, "Il numero contiene caratteri non validi.");
      primoErrore = primoErrore || telefono;
    }
    if (messaggio.value.trim().length < 10) {
      showError(messaggio, "Scrivi almeno una frase: bastano poche righe.");
      primoErrore = primoErrore || messaggio;
    }
    if (!consenso.checked) {
      showError(consenso, "Per inviare il messaggio serve il consenso al trattamento dei dati.");
      primoErrore = primoErrore || consenso;
    }

    if (primoErrore) {
      setStatus("Il messaggio non è stato inviato: controlla i campi segnalati qui sotto.", true);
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
          "L'invio non è andato a buon fine. Puoi riprovare tra qualche minuto o scrivere direttamente all'indirizzo email indicato qui accanto.",
          true
        );
      })
      .finally(function () {
        if (button) { button.disabled = false; button.textContent = "Invia il messaggio"; }
      });
  });
})();
