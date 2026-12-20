/* Logique du site : langue, rendu des listes, menu, animations. */
(function () {
  const SUPPORTED = Object.keys(I18N);
  const RTL = ["ar"];
  let lang = pickLang();
  let filter = "all";

  function pickLang() {
    const saved = safeGet("lang");
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : CONFIG.defaultLang;
  }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function t(path) {
    const get = (obj) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
    return get(I18N[lang]) ?? get(I18N.fr) ?? "";
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function applyText() {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
    document.title = t("meta.title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      // Les textes peuvent contenir <strong> (écrits par nous, pas par des visiteurs).
      el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    document.getElementById("langCurrent").textContent = lang.toUpperCase();
    document.querySelectorAll("#langMenu li").forEach((li) => li.setAttribute("aria-selected", li.dataset.lang === lang));
    renderSkills();
    renderFilters();
    renderProjects();
    renderTimeline();
    observeReveal();
  }

  function renderSkills() {
    document.getElementById("skillsGrid").innerHTML = SKILLS.map((g) => `
      <article class="skill-card glow-card reveal">
        <h3>${esc(t("skills.groups." + g.key))}</h3>
        <ul class="chips">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function renderFilters() {
    const cats = ["all", "web", "ai", "embedded", "games", "mobile", "software"];
    const el = document.getElementById("filters");
    el.innerHTML = cats.map((c) =>
      `<button class="filter${c === filter ? " is-active" : ""}" data-cat="${c}" role="tab" aria-selected="${c === filter}">${esc(t("projects.cats." + c))}</button>`
    ).join("");
    el.querySelectorAll(".filter").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.cat;
      renderFilters();
      renderProjects();
      observeReveal();
    }));
  }

  function renderProjects() {
    document.getElementById("projectsGrid").innerHTML = PROJECTS.map((p) => {
      const hidden = filter !== "all" && p.cat !== filter;
      const featured = p.featured && filter === "all";
      return `
      <article class="project glow-card reveal${featured ? " project--featured" : ""}${hidden ? " is-hidden" : ""}">
        <div class="project__media${p.invert ? " is-invert" : ""}">
          ${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : (ART[p.art] ? ART[p.art]() : "")}
        </div>
        <div class="project__top">
          <span class="project__cat">${esc(t("projects.cats." + p.cat))}</span>
          ${p.course ? `<span class="project__course">${esc(t("projects.course"))} ${esc(p.course)}</span>` : ""}
        </div>
        <h3>${esc(t("projects.items." + p.id + ".t"))}</h3>
        <p>${esc(t("projects.items." + p.id + ".d"))}</p>
        <ul class="chips">${p.tech.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="project__actions">
          ${p.link ? `<a class="project__link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("projects.view"))} →</a>` : ""}
          ${p.play ? `<a class="project__link" href="${esc(p.play)}" target="_blank" rel="noopener">${esc(dl("play"))} ↓</a>` : ""}
          ${detail(p.id) ? `<button class="project__link project__more" type="button" data-detail="${esc(p.id)}">${esc(dl("open"))} →</button>` : ""}
        </div>
      </article>`;
    }).join("");
  }

  /* Fiches détaillées (projets sans lien public) */
  const detail = (id) => (DETAILS[lang] || DETAILS.fr)[id] || DETAILS.fr[id];
  const dl = (k) => ((DETAILS[lang] || DETAILS.fr).labels || DETAILS.fr.labels)[k];
  const dialog = document.getElementById("projectDialog");
  let lastFocus = null;

  function openDetail(id) {
    const p = PROJECTS.find((x) => x.id === id), d = detail(id);
    if (!p || !d) return;
    document.getElementById("pdBody").innerHTML = `
      <div class="pdialog__media${p.invert ? " is-invert" : ""}">
        ${p.img ? `<img src="${esc(p.img)}" alt="">` : (ART[p.art] ? ART[p.art]() : "")}
      </div>
      <div class="pdialog__content">
        <div class="project__top">
          <span class="project__cat">${esc(t("projects.cats." + p.cat))}</span>
          ${p.course ? `<span class="project__course">${esc(t("projects.course"))} ${esc(p.course)}</span>` : ""}
        </div>
        <h3 id="pdTitle">${esc(t("projects.items." + id + ".t"))}</h3>
        <h4>${esc(dl("about"))}</h4>
        <p>${esc(d.about)}</p>
        <h4>${esc(dl("learn"))}</h4>
        <ul class="pdialog__list">${d.learn.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>${esc(dl("world"))}</h4>
        <p>${esc(d.world)}</p>
        <ul class="chips">${p.tech.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="project__actions">
          ${p.link ? `<a class="project__link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("projects.view"))} →</a>` : ""}
          ${p.play ? `<a class="project__link" href="${esc(p.play)}" target="_blank" rel="noopener">${esc(dl("play"))} ↓</a>` : ""}
        </div>
      </div>`;
    const close = document.getElementById("pdClose");
    close.setAttribute("aria-label", dl("close"));
    close.title = dl("close");
    lastFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add("no-scroll");
    dialog.scrollTop = 0;
  }

  document.getElementById("projectsGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-detail]");
    if (b) openDetail(b.dataset.detail);
  });
  document.getElementById("pdClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  });

  function renderTimeline() {
    document.getElementById("timeline").innerHTML = JOURNEY.map((k) => `
      <li class="reveal${k === CURRENT_TERM ? " is-current" : ""}">
        <span class="timeline__term">${esc(t("journey.items." + k + ".term"))}</span>
        <h3>${esc(t("journey.items." + k + ".t"))}</h3>
        <p>${esc(t("journey.items." + k + ".d"))}</p>
      </li>`).join("");
  }

  /* Liens de contact */
  function setupLinks() {
    const email = document.getElementById("emailBtn");
    if (CONFIG.email) email.href = "mailto:" + CONFIG.email; else email.hidden = true;
    const li = document.getElementById("linkedinBtn");
    if (CONFIG.linkedin) li.href = CONFIG.linkedin; else li.hidden = true;
    const gh = document.getElementById("githubBtn");
    if (CONFIG.github) gh.href = CONFIG.github; else gh.hidden = true;
    const ph = document.getElementById("phoneBtn");
    if (CONFIG.phone) { ph.href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, ""); ph.textContent = "📞 " + CONFIG.phone; } else ph.hidden = true;
    const fg = document.getElementById("footGithub"), fl = document.getElementById("footLinkedin");
    if (CONFIG.github) fg.href = CONFIG.github; else fg.hidden = true;
    if (CONFIG.linkedin) fl.href = CONFIG.linkedin; else fl.hidden = true;
  }

  /* Sélecteur de langue */
  const langBtn = document.getElementById("langBtn");
  const langMenu = document.getElementById("langMenu");
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open;
    langBtn.setAttribute("aria-expanded", open);
  });
  langMenu.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-lang]");
    if (!li) return;
    lang = li.dataset.lang;
    safeSet("lang", lang);
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
    applyText();
  });
  document.addEventListener("click", () => { langMenu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); });

  /* Menu mobile */
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* Barre de navigation + lien actif */
  const nav = document.querySelector(".nav");
  window.addEventListener("scroll", () => nav.classList.toggle("is-scrolled", window.scrollY > 10), { passive: true });
  const sections = document.querySelectorAll("main section[id]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.querySelectorAll("a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* Apparition au défilement */
  let revealObs;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObs = revealObs || new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObs.unobserve(en.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObs.observe(el));
  }

  /* Halo lumineux qui suit le curseur (souris uniquement, pas sur mobile) */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fine && !calm) {
    const root = document.documentElement;
    root.classList.add("has-spotlight");
    let raf = 0, x = 0, y = 0, target = null;
    document.addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY; target = e.target;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty("--mx", x + "px");
        root.style.setProperty("--my", y + "px");
        const card = target && target.closest && target.closest(".glow-card");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--cx", x - r.left + "px");
          card.style.setProperty("--cy", y - r.top + "px");
        }
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => root.classList.remove("spot-on"));
    document.addEventListener("pointerenter", () => root.classList.add("spot-on"));
    root.classList.add("spot-on");
  }


  document.getElementById("year").textContent = new Date().getFullYear();
  setupLinks();
  applyText();
})();
