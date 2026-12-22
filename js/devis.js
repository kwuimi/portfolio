/* Page « Travaillons ensemble » : rendu des forfaits, langue et envoi du formulaire.
   Envoi : si CONFIG.formKey (clé Web3Forms) est remplie, la demande arrive directement par courriel ;
   sinon, le logiciel de courriel du visiteur s'ouvre avec la demande déjà rédigée. */
(function () {
  const SUPPORTED = Object.keys(DEVIS);
  const LOCALES = { fr: "fr-CA", en: "en-CA", es: "es", zh: "zh-CN", ar: "ar" };
  const safeGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let lang = (() => {
    const saved = safeGet("lang");
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : CONFIG.defaultLang;
  })();

  const D = () => DEVIS[lang] || DEVIS.fr;
  const t = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), I18N[lang]) ?? "";
  const money = (n) => new Intl.NumberFormat(LOCALES[lang] || "fr-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);

  function card(o, care) {
    const d = D(), info = d.offers[o.id];
    const unit = o.unit === "month" ? ` <small>${esc(d.month)}</small>` : o.unit === "flow" ? ` <small>${esc(d.flow)}</small>` : "";
    return `
      <article class="plan glow-card${o.popular ? " plan--popular" : ""}">
        ${o.popular ? `<span class="plan__badge">${esc(d.popular)}</span>` : ""}
        ${info.tag ? `<p class="plan__tag">${esc(info.tag)}</p>` : ""}
        <h3>${esc(info.name)}</h3>
        <p class="plan__price">${care ? "" : `<span class="plan__from">${esc(d.from)}</span>`}<strong>${esc(money(o.price))}</strong>${unit}</p>
        ${o.quote ? `<p class="plan__quote">${esc(d.onQuote)}</p>` : ""}
        <ul class="plan__list">${info.f.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <button class="btn ${o.popular ? "btn--primary" : "btn--ghost"} plan__cta" type="button" data-pick="${esc(o.id)}">${esc(d.choose)}</button>
      </article>`;
  }

  function options(sel, values, labels, keep) {
    const prev = keep ? sel.value : "";
    sel.innerHTML = values.map((v, i) => `<option value="${esc(v)}">${esc(labels[i])}</option>`).join("");
    if (prev && values.includes(prev)) sel.value = prev;
  }

  function render() {
    const d = D();
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n) || el.textContent; });
    document.querySelectorAll("[data-d]").forEach((el) => { el.textContent = d[el.dataset.d]; });
    document.querySelectorAll("[data-f]").forEach((el) => { el.textContent = d.f[el.dataset.f]; });
    document.getElementById("langCurrent").textContent = lang.toUpperCase();
    document.querySelectorAll("#langMenu li").forEach((li) => li.setAttribute("aria-selected", li.dataset.lang === lang));

    document.getElementById("plans").innerHTML = OFFERS.main.map((o) => card(o, false)).join("");
    document.getElementById("care").innerHTML = OFFERS.care.map((o) => card(o, true)).join("");
    document.getElementById("hourly").textContent = d.hourly.replace("{p}", money(OFFERS.hourly));
    document.getElementById("steps").innerHTML = d.steps.map((s, i) => `<li><span class="steps__n">${i + 1}</span><p>${esc(s)}</p></li>`).join("");

    const ids = [...OFFERS.main, ...OFFERS.care].map((o) => o.id);
    options(document.getElementById("typeSelect"), ["", ...ids, "other"], [d.f.typePick, ...ids.map((id) => d.offers[id].name), d.f.typeOther], true);
    options(document.getElementById("budgetSelect"), ["", "lt1000", "1000-3000", "3000-6000", "gt6000", "unknown"], ["—", ...d.f.budgets], true);
    options(document.getElementById("deadlineSelect"), ["", "lt1m", "1-2m", "3m+", "flexible"], ["—", ...d.f.deadlines], true);
    options(document.getElementById("sourceSelect"), ["", "linkedin", "google", "referral", "lacite", "other"], ["—", ...d.f.sources], true);
    document.getElementById("descField").placeholder = d.f.descPh;
  }

  /* Choisir un forfait : pré-remplit le formulaire et y descend */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (!b) return;
    document.getElementById("typeSelect").value = b.dataset.pick;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector('#quoteForm [name="name"]').focus({ preventScroll: true });
    const top = window.scrollY + document.getElementById("formulaire").getBoundingClientRect().top - 70;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  });

  /* Lien direct vers un forfait : devis.html?forfait=vitrine */
  const preset = new URLSearchParams(location.search).get("forfait");

  /* Envoi */
  const form = document.getElementById("quoteForm");
  const msg = document.getElementById("formMsg");
  const btn = document.getElementById("sendBtn");

  function readable(fd) {
    const d = D(), sel = (id) => { const s = document.getElementById(id); return s.value ? s.options[s.selectedIndex].text : "—"; };
    const langs = fd.getAll("langs").map((v) => (v === "other" ? d.f.langOther : v)).join(", ") || "—";
    const clean = (k) => (fd.get(k) || "").toString().trim() || "—";
    return [
      ["Nom / Name", clean("name")], ["Courriel / Email", clean("email")], ["Téléphone / Phone", clean("phone")],
      ["Entreprise / Business", clean("company")], ["Projet / Project", sel("typeSelect")], ["Budget", sel("budgetSelect")],
      ["Délai / Timeline", sel("deadlineSelect")], ["Langues / Languages", langs], ["Site actuel / Current site", clean("site")],
      ["Source", sel("sourceSelect")], ["Langue du visiteur / Visitor language", lang.toUpperCase()],
      ["Description", clean("desc")],
    ];
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = D();
    msg.textContent = ""; msg.classList.remove("is-error");
    if (!form.checkValidity()) {
      msg.textContent = d.f.invalid; msg.classList.add("is-error");
      const bad = form.querySelector(":invalid"); if (bad) bad.focus();
      return;
    }
    const fd = new FormData(form);
    if (fd.get("botcheck")) return;
    const rows = readable(fd);
    const subject = `${d.f.subject} — ${rows[4][1]} — ${rows[0][1]}`;

    if (!CONFIG.formKey) {
      const body = rows.map(([k, v]) => `${k} : ${v}`).join("\n");
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      done(d.f.mail);
      return;
    }

    btn.disabled = true; btn.textContent = d.f.sending;
    try {
      const payload = { access_key: CONFIG.formKey, subject, from_name: "yannkwuimi.com", replyto: fd.get("email"), botcheck: false };
      rows.forEach(([k, v]) => { payload[k] = v; });
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || res.status);
      done(d.f.ok);
    } catch (err) {
      msg.textContent = d.f.err.replace("{e}", CONFIG.email); msg.classList.add("is-error");
    } finally {
      btn.disabled = false; btn.textContent = d.f.send;
    }
  });

  function done(text) {
    form.hidden = true;
    const box = document.getElementById("formDone");
    document.getElementById("doneText").textContent = text;
    box.hidden = false;
    box.focus();
  }

  /* Langue */
  const langBtn = document.getElementById("langBtn"), langMenu = document.getElementById("langMenu");
  langBtn.addEventListener("click", (e) => { e.stopPropagation(); const open = langMenu.hidden; langMenu.hidden = !open; langBtn.setAttribute("aria-expanded", open); });
  langMenu.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-lang]"); if (!li) return;
    lang = li.dataset.lang; safeSet("lang", lang);
    langMenu.hidden = true; langBtn.setAttribute("aria-expanded", "false");
    render();
  });
  document.addEventListener("click", () => { langMenu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); });

  /* Menu mobile */
  const burger = document.getElementById("burger"), links = document.getElementById("navLinks");
  burger.addEventListener("click", () => { const open = links.classList.toggle("is-open"); burger.setAttribute("aria-expanded", open); });

  /* Halo du curseur (comme sur l'accueil) */
  const root = document.documentElement;
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("has-spotlight");
    let raf = 0, x = 0, y = 0, target = null;
    document.addEventListener("pointermove", (ev) => {
      x = ev.clientX; y = ev.clientY; target = ev.target;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty("--mx", x + "px"); root.style.setProperty("--my", y + "px");
        const c = target && target.closest && target.closest(".glow-card");
        if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--cx", x - r.left + "px"); c.style.setProperty("--cy", y - r.top + "px"); }
      });
    }, { passive: true });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
  if (preset) document.getElementById("typeSelect").value = preset;
})();
