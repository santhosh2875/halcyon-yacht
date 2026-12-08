/* Halcyon: the sections below the yacht picture.
 * The yacht stays where it is and these sections slide up over it. All the words are in config.js (HALCYON.below);
 * the pictures are the ones the decks already use. Nothing here is needed to open a deck or a room. */
(() => {
  "use strict";
  const data = window.HALCYON, B = data && data.below, root = document.getElementById("below");
  if (!B || !root) return;
  const DIR = "assets/yacht";
  const $ = (id) => document.getElementById(id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = window.matchMedia("(min-width: 900px)");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pic = (name, small) => `${DIR}/${name}${small ? "-s" : ""}.webp`;
  const deckOf = (id) => data.decks.find((d) => d.id === id);
  const head = (s, tag = "h2") => `<p class="eyebrow">${esc(s.eyebrow)}</p><${tag} class="sec-title">${esc(s.title)}</${tag}>`;

  // ---------- the sections ----------
  const life = `<section class="sec sec-life" id="life">
    <div class="life-grid">
      <div class="reveal">${head(B.life)}</div>
      <div class="life-text reveal">${B.life.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    </div>
    <dl class="numbers">${B.life.numbers.map(([n, unit, label]) => `<div class="reveal"><dd><span data-count="${n}">${Number(n).toLocaleString("en-GB")}</span>${unit ? `<small>${esc(unit)}</small>` : ""}</dd><dt>${esc(label)}</dt></div>`).join("")}</dl>
  </section>`;

  const moments = B.day.moments.map((m) => { const d = deckOf(m.deck), r = d.rooms.find((x) => x.id === m.room); return { ...m, name: `${m.deck}-${m.room}`, place: r.name, deckName: d.name, href: `#/${m.deck}/${m.room}` }; });
  const day = `<section class="sec sec-day" id="day">
    <header class="sec-head reveal">${head(B.day)}<p class="sec-lede">${esc(B.day.text)}</p></header>
    <div class="day-grid">
      <div class="day-stage" id="dayStage" aria-hidden="true">
        ${moments.map((m, i) => `<img data-src="${pic(m.name)}" src="${pic(m.name, true)}" alt="" class="${i ? "" : "on"}" decoding="async">`).join("")}
        <div class="day-shade"></div>
        <p class="day-clock" id="dayClock">${esc(moments[0].time)}</p>
        <p class="day-place" id="dayPlace">${esc(moments[0].place)} · ${esc(moments[0].deckName)}</p>
      </div>
      <ol class="moments" id="moments">
        ${moments.map((m, i) => `<li class="moment${i ? "" : " on"}" data-i="${i}">
          <img class="moment-pic" src="${pic(m.name, true)}" data-src="${pic(m.name)}" alt="${esc(m.place)}" loading="lazy" decoding="async">
          <p class="moment-time">${esc(m.time)}<span>${esc(m.place)}</span></p>
          <h3>${esc(m.title)}</h3>
          <p class="moment-text">${esc(m.text)}</p>
          <a class="more" href="${m.href}">${esc(B.day.link)} <span aria-hidden="true">→</span></a>
        </li>`).join("")}
      </ol>
    </div>
  </section>`;

  // A deck with a plan shows its plan; one without shows the yacht picture, moved in on that deck.
  function zoomOn(band) {
    const s = 1.7, cx = (band.left + band.width / 2) / 100, cy = (band.top + band.height / 2) / 100;
    const at = (c) => Math.min(100, Math.max(0, ((0.5 - c * s) / (1 - s)) * 100)).toFixed(1);
    return `background-image:url('${pic(data.picture)}');background-size:${s * 100}%;background-position:${at(cx)}% ${at(cy)}%`;
  }
  const decks = `<section class="sec sec-decks" id="decks">
    <header class="sec-head reveal">${head(B.decks)}<p class="sec-lede">${esc(B.decks.text)}</p></header>
    <div class="decks-grid">
      <ol class="deck-rows" id="deckRows">
        ${data.decks.map((d, i) => { const open = Boolean(d.plan), tag = open ? "a" : "div"; return `<li class="reveal"><${tag} class="deck-item${open ? " is-open" : ""}" data-i="${i}"${open ? ` href="#/${d.id}"` : ""}>
          <span class="deck-no">0${i + 1}</span>
          <span class="deck-main"><b>${esc(d.name)}</b><span>${esc(d.line)}</span>${d.facts ? `<span class="deck-facts">${d.facts.slice(0, 3).map(([l, v]) => `<i>${esc(l)} <em>${esc(v)}</em></i>`).join("")}</span>` : ""}</span>
          <span class="deck-go">${open ? `${esc(B.decks.open)} <span aria-hidden="true">→</span>` : esc(data.closedNote)}</span>
        </${tag}></li>`; }).join("")}
      </ol>
      <div class="deck-view" id="deckView" aria-hidden="true">
        ${data.decks.map((d, i) => `<div class="deck-shot${i === 1 ? " on" : ""}${d.plan ? " is-plan" : ""}" data-i="${i}" data-style="${d.plan ? `background-image:url('${pic(d.plan)}')` : zoomOn(d.band)}"></div>`).join("")}
        <p class="deck-view-name" id="deckViewName">${esc(data.decks[1].name)}</p>
      </div>
    </div>
  </section>`;

  const spec = `<section class="sec sec-spec" id="spec">
    <div class="spec-grid">
      <header class="reveal">${head(B.spec)}<p class="sec-lede">${esc(B.spec.text)}</p>
        <p class="toys-title">${esc(B.spec.toysTitle)}</p>
        <ul class="toys">${B.spec.toys.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </header>
      <dl class="spec-rows reveal">${B.spec.rows.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
  </section>`;

  const charter = `<section class="sec sec-charter" id="charter">
    <header class="sec-head reveal">${head(B.charter)}</header>
    <div class="seasons">
      ${B.charter.seasons.map((s) => `<article class="season reveal">
        <p class="season-when">${esc(s.name)} <span>${esc(s.months)}</span></p>
        <h3>${esc(s.sea)}</h3>
        <ul>${s.places.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <p class="season-rate"><small>${esc(B.charter.from)}</small> <b>${esc(s.rate)}</b> <small>${esc(s.per)}</small></p>
      </article>`).join("")}
    </div>
    <p class="charter-note reveal">${esc(B.charter.note)}</p>
  </section>`;

  const F = B.ask.fields;
  const ask = `<section class="sec sec-ask" id="ask">
    <div class="ask-grid">
      <header class="reveal">${head(B.ask)}<p class="sec-lede">${esc(B.ask.text)}</p>
        <p class="ask-lines"><a href="mailto:${esc(data.email)}">${esc(data.email)}</a><span>${esc(data.phone)}</span></p>
      </header>
      <form class="ask-form reveal" id="askForm" novalidate>
        <label><span>${esc(F.name)}</span><input name="name" type="text" autocomplete="off"></label>
        <label><span>${esc(F.email)}</span><input name="email" type="email" autocomplete="off"></label>
        <div class="ask-two">
          <label><span>${esc(F.when)}</span><select name="when">${B.ask.whens.map((w) => `<option>${esc(w)}</option>`).join("")}</select></label>
          <label><span>${esc(F.guests)}</span><select name="guests">${Array.from({ length: 12 }, (_, i) => `<option${i === 7 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></label>
        </div>
        <label><span>${esc(F.note)}</span><textarea name="note" rows="3"></textarea></label>
        <button class="btn" type="submit">${esc(B.ask.button)}</button>
        <p class="ask-msg" id="askMsg" role="status"></p>
      </form>
    </div>
  </section>`;

  const foot = `<footer class="foot">
    <p class="foot-mark" aria-hidden="true">${esc(data.name)}</p>
    <div class="foot-row"><p>${esc(B.foot)}</p><a class="more" href="#top" data-top>${esc(B.top)} <span aria-hidden="true">↑</span></a></div>
  </footer>`;

  root.innerHTML = life + day + decks + spec + charter + ask + foot;

  // ---------- the bar: links to the sections, and a way down from the picture ----------
  const go = (id) => { const el = $(id); if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); };
  const nav = $("barNav");
  if (nav) nav.innerHTML = B.nav.map(([label, id]) => `<a href="#${id}" data-go="${id}">${esc(label)}</a>`).join("");
  const cue = $("cue"); if (cue) { cue.innerHTML = `${esc(B.cue)} <span aria-hidden="true">↓</span>`; cue.dataset.go = "life"; }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (a) { e.preventDefault(); go(a.dataset.go); return; }
    if (e.target.closest("[data-top]")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); return; }
    // on the yacht page, "Ask about a charter" in the bar leads to the form
    if (e.target.closest("#enquire") && document.documentElement.dataset.level === "yacht") { e.preventDefault(); go("ask"); }
  });

  // ---------- things that happen as you scroll ----------
  const yacht = $("viewYacht");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    yacht.style.setProperty("--lift", wide.matches ? p.toFixed(3) : "0");                 // the picture sinks back as the page rises over it
    document.documentElement.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.7);
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll); onScroll();

  // parts fade up as they come into view; the numbers count up once
  const count = (el) => {
    const to = +el.dataset.count; if (reduced) return;
    const t0 = performance.now(), step = (now) => { const k = Math.min(1, (now - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e).toLocaleString("en-GB"); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return; x.target.classList.add("in"); seen.unobserve(x.target);
    x.target.querySelectorAll("[data-count]").forEach(count);
  }), { threshold: 0.18 });
  root.querySelectorAll(".reveal").forEach((el) => seen.observe(el));

  // pictures of a section are fetched when it is about to come into view
  const sharp = (img) => { const url = img.dataset.src; if (!url) return; delete img.dataset.src; const full = new Image(); full.onload = () => { img.src = url; }; full.src = url; };
  const near = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return; near.unobserve(x.target);
    x.target.querySelectorAll("img[data-src]").forEach((img) => { if (wide.matches ? !img.classList.contains("moment-pic") : img.classList.contains("moment-pic")) sharp(img); });
    x.target.querySelectorAll("[data-style]").forEach((el) => { el.setAttribute("style", el.dataset.style); delete el.dataset.style; });
  }), { rootMargin: "60% 0px" });
  root.querySelectorAll(".sec-day, .sec-decks").forEach((el) => near.observe(el));

  // a day on board: the moment at the middle of the screen is the one on the stage
  const stageImgs = [...$("dayStage").querySelectorAll("img")], items = [...$("moments").children];
  let nowAt = 0;
  function showMoment(i) {
    if (i === nowAt) return; nowAt = i;
    stageImgs.forEach((im, k) => im.classList.toggle("on", k === i)); items.forEach((li, k) => li.classList.toggle("on", k === i));
    $("dayClock").textContent = moments[i].time; $("dayPlace").textContent = `${moments[i].place} · ${moments[i].deckName}`;
  }
  const mid = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) showMoment(+x.target.dataset.i); }), { rootMargin: "-48% 0px -48% 0px" });
  items.forEach((li) => mid.observe(li));

  // the decks: pointing at a deck shows it beside the list
  const shots = [...$("deckView").querySelectorAll(".deck-shot")];
  const showDeck = (i) => { shots.forEach((s) => s.classList.toggle("on", +s.dataset.i === i)); $("deckViewName").textContent = data.decks[i].name; $("deckRows").querySelectorAll(".deck-item").forEach((el) => el.classList.toggle("is-hot", +el.dataset.i === i)); };
  $("deckRows").addEventListener("pointerover", (e) => { const el = e.target.closest(".deck-item"); if (el) showDeck(+el.dataset.i); });
  $("deckRows").addEventListener("focusin", (e) => { const el = e.target.closest(".deck-item"); if (el) showDeck(+el.dataset.i); });
  showDeck(1);

  // the form is for show: it checks what was typed and says so
  $("askForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, ok = f.name.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), msg = $("askMsg");
    msg.textContent = ok ? B.ask.done : B.ask.bad; msg.className = `ask-msg ${ok ? "good" : "bad"}`;
    if (ok) f.reset();
  });
})();
