(() => {
  "use strict";

  const data = window.HALCYON;
  const DIR = "assets/yacht";
  const IMAGE_TYPES = ["webp", "jpg", "png", "jpeg"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = window.matchMedia("(min-width: 900px)");

  const $ = (id) => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const mail = (subject) => `mailto:${data.email}?subject=${encodeURIComponent(subject)}`;

  /* ================= Pictures ================= */

  // A picture may be saved as .webp, .jpg or .png: try each in turn, once.
  const found = new Map();
  function find(name) {
    if (!found.has(name)) {
      found.set(name, new Promise((resolve) => {
        const attempt = (n) => {
          if (n >= IMAGE_TYPES.length) return resolve(null);
          const img = new Image();
          img.onload = () => resolve(img.src);
          img.onerror = () => attempt(n + 1);
          img.src = `${DIR}/${name}.${IMAGE_TYPES[n]}`;
        };
        attempt(0);
      }));
    }
    return found.get(name);
  }
  // Each picture also has a small copy (<name>-s.webp, about 10 KB) that is shown at once while the full one arrives.
  const smalls = new Map();
  function small(name) {
    if (!smalls.has(name)) {
      smalls.set(name, new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img.src);
        img.onerror = () => resolve(null);
        img.src = `${DIR}/${name}-s.webp`;
      }));
    }
    return smalls.get(name);
  }

  // Show a picture as an element's background: its small copy first, then the full one.
  // Until the file exists, the element says which file it is waiting for.
  function picture(el, name) {
    el.classList.add("pic");
    el.classList.remove("is-empty");
    el.style.backgroundImage = "";
    el.dataset.want = name;
    let sharp = false;
    small(name).then((url) => {
      if (el.dataset.want === name && !sharp && url) el.style.backgroundImage = `url("${url}")`;
    });
    find(name).then((url) => {
      if (el.dataset.want !== name) return; // a newer picture was asked for meanwhile
      if (url) {
        sharp = true;
        el.style.backgroundImage = `url("${url}")`;
      } else {
        small(name).then((s) => {
          if (s || el.dataset.want !== name) return;
          el.classList.add("is-empty");
          el.dataset.file = `${name}.jpg`;
        });
      }
    });
  }

  // Fetching ahead, in the order a visitor needs things: the yacht first, then the small copy of everything
  // (about 170 KB in all), then the two deck plans. A deck's room pictures follow once its plan has arrived.
  const allNames = () => openDecks.flatMap((deck) => [deck.plan, ...deck.rooms.map((room) => `${deck.id}-${room.id}`)]);
  function fetchAhead() {
    find(data.picture).then(() => {
      allNames().forEach(small);
      return Promise.all(openDecks.map((deck) => find(deck.plan)));
    });
  }
  const roomsOf = (deck) => find(deck.plan).then(() => deck.rooms.forEach((room) => find(`${deck.id}-${room.id}`)));

  /* ================= Header ================= */

  $("markName").textContent = data.name;
  $("markKind").textContent = data.kind;
  $("enquire").href = mail(`Charter enquiry: ${data.name}`);

  /* ================= 1. The yacht ================= */

  const views = { yacht: $("viewYacht"), deck: $("viewDeck"), room: $("viewRoom") };
  const openDecks = data.decks.filter((deck) => deck.plan);
  const card = $("deckCard");

  // Where on the screen (in percent) the last deck and room were opened from,
  // so the page can zoom into that spot and back out of it.
  const origins = { deck: [50, 45], room: [50, 50] };

  function centreOf(el, view) {
    const box = el.getBoundingClientRect();
    const frame = view.getBoundingClientRect();
    return [
      clamp(((box.left + box.width / 2 - frame.left) / frame.width) * 100, 0, 100),
      clamp(((box.top + box.height / 2 - frame.top) / frame.height) * 100, 0, 100),
    ];
  }

  $("yachtTitle").textContent = data.title;
  $("yachtIntro").textContent = data.intro;
  picture($("yachtPic"), data.picture);
  fetchAhead();
  data.facts.forEach(([label, value]) => {
    const cell = make("div");
    cell.append(make("dt", "", label), make("dd", "", value));
    $("yachtFacts").append(cell);
  });

  const deckParts = new Map(); // deck id -> its band on the picture and its row in the list

  function heat(deck, on) {
    const parts = deckParts.get(deck.id);
    parts.band.classList.toggle("is-hot", on);
    parts.row.classList.toggle("is-hot", on);
    if (!on || !wide.matches) {
      card.hidden = true;
      return;
    }
    // The card sits beside the deck it describes.
    card.replaceChildren(
      make("h3", "", deck.name),
      make("p", "", deck.line),
      make("p", deck.plan ? "card-state is-open" : "card-state", deck.plan ? "Open the deck plan" : data.closedNote),
    );
    card.hidden = false;
    const band = parts.band.getBoundingClientRect();
    const view = views.yacht.getBoundingClientRect();
    const size = card.getBoundingClientRect();
    let left = band.right + 18;
    if (left + size.width > view.right - 16) left = band.left - size.width - 18;
    card.style.left = `${clamp(left, 16, view.right - size.width - 16) - view.left}px`;
    card.style.top = `${clamp(band.top + band.height / 2 - size.height / 2, 80, view.bottom - size.height - 16) - view.top}px`;
  }

  data.decks.forEach((deck) => {
    const open = Boolean(deck.plan);

    // The strip over the deck on the picture.
    const band = make(open ? "a" : "div", open ? "band is-open" : "band");
    if (open) {
      band.href = `#/${deck.id}`;
      band.setAttribute("aria-label", `${deck.name}: open the deck plan`);
      band.addEventListener("click", () => { origins.deck = centreOf(band, views.yacht); });
      band.addEventListener("focus", () => heat(deck, true));
      band.addEventListener("blur", () => heat(deck, false));
    } else {
      band.setAttribute("aria-hidden", "true");
    }
    Object.entries(deck.band).forEach(([side, value]) => { band.style[side] = `${value}%`; });
    band.addEventListener("pointerenter", () => { heat(deck, true); if (open) roomsOf(deck); });
    band.addEventListener("pointerleave", () => heat(deck, false));
    $("bands").append(band);

    // The same deck in the list.
    const row = make("li", open ? "is-open" : "");
    const inner = make(open ? "a" : "div", "deck-row");
    if (open) {
      inner.href = `#/${deck.id}`;
      inner.addEventListener("click", () => { origins.deck = centreOf(band, views.yacht); });
    }
    inner.append(make("span", "deck-name", deck.name), make("span", "deck-line", deck.line), make("span", "deck-state", open ? "Open the deck plan" : data.closedNote));
    inner.addEventListener("pointerenter", () => { parts.band.classList.add("is-hot"); });
    inner.addEventListener("pointerleave", () => { parts.band.classList.remove("is-hot"); });
    row.append(inner);
    $("deckList").append(row);

    const parts = { band, row };
    deckParts.set(deck.id, parts);
  });

  /* ================= 2. A deck ================= */

  let shownDeck = null;

  function fillDeck(deck) {
    if (shownDeck === deck) return;
    shownDeck = deck;
    $("deckWhere").textContent = `${data.name}, ${data.kind}`;
    $("deckName").textContent = deck.name;
    $("deckText").textContent = deck.text;
    $("deckEnquire").href = mail(`Charter enquiry: ${data.name}, ${deck.name}`);
    picture($("planPic"), deck.plan);

    $("deckFacts").replaceChildren(...deck.facts.map(([label, value]) => {
      const cell = make("div");
      cell.append(make("dt", "", label), make("dd", "", value));
      return cell;
    }));

    const dots = [];
    const rows = [];
    const light = (i, on) => {
      dots[i].classList.toggle("is-hot", on);
      rows[i].classList.toggle("is-hot", on);
    };

    deck.rooms.forEach((room, i) => {
      const href = `#/${deck.id}/${room.id}`;

      // The dot on the plan.
      const dot = make("a", "dot");
      dot.href = href;
      dot.style.left = `${room.dot.x}%`;
      dot.style.top = `${room.dot.y}%`;
      const label = make("span", "dot-label");
      label.append(make("b", "", room.name), make("small", "", room.size));
      dot.append(label);
      dots.push(dot);

      // The same room in the panel's list.
      const row = make("li");
      const link = make("a");
      link.href = href;
      link.append(make("span", "", room.name), make("small", "", room.size));
      row.append(link);
      rows.push(row);

      [dot, link].forEach((el) => {
        el.addEventListener("click", () => { origins.room = centreOf(dot, views.deck); });
        el.addEventListener("pointerenter", () => light(i, true));
        el.addEventListener("pointerleave", () => light(i, false));
        el.addEventListener("focus", () => light(i, true));
        el.addEventListener("blur", () => light(i, false));
      });

    });
    roomsOf(deck); // this deck's room pictures, once its plan is in
    $("dots").replaceChildren(...dots);
    $("roomList").replaceChildren(...rows);
  }

  /* ================= 3. A room ================= */

  function fillRoom(deck, room, fade) {
    $("roomWhere").textContent = deck.name;
    $("roomName").textContent = room.name;
    $("roomText").textContent = room.text;
    $("roomBack").href = `#/${deck.id}`;

    $("tabs").replaceChildren(...deck.rooms.map((other) => {
      const li = make("li");
      const link = make("a", "", other.name);
      link.href = `#/${deck.id}/${other.id}`;
      if (other === room) link.setAttribute("aria-current", "true");
      li.append(link);
      return li;
    }));

    // Moving between rooms fades the new picture in over the old one.
    const layer = make("div");
    picture(layer, `${deck.id}-${room.id}`);
    const old = [...$("roomPics").children];
    $("roomPics").append(layer);
    const clear = () => old.forEach((node) => node.remove());
    if (fade && !reducedMotion && layer.animate) {
      layer.animate([{ opacity: 0, transform: "scale(1.04)" }, { opacity: 1, transform: "scale(1)" }], { duration: 700, easing: "cubic-bezier(0.3, 0, 0.2, 1)" }).onfinish = clear;
    } else {
      clear();
    }
  }

  /* ================= Moving between the three ================= */

  const LEVEL = { yacht: 0, deck: 1, room: 2 };
  let state = null;
  let running = [];

  // "in" flies into the spot that was clicked; "out" pulls back out of it.
  function swap(prev, next, direction, origin) {
    running.forEach((a) => a.finish());
    running = [];
    next.hidden = false;
    card.hidden = true;

    if (reducedMotion || !wide.matches || !prev.animate) {
      prev.hidden = true;
      window.scrollTo(0, 0);
      if (!reducedMotion && next.animate) next.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      return;
    }

    const spot = `${origin[0]}% ${origin[1]}%`;
    const easing = "cubic-bezier(0.6, 0, 0.2, 1)";
    const near = { transform: "scale(2.8)", filter: "blur(12px)", opacity: 0 };
    const here = { transform: "scale(1)", filter: "blur(0px)", opacity: 1 };
    let leaving;
    let arriving;
    if (direction === "in") {
      prev.style.transformOrigin = spot;
      prev.style.zIndex = 2;
      leaving = prev.animate([here, near], { duration: 800, easing });
      arriving = next.animate([{ transform: "scale(1.1)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 800, easing });
    } else {
      next.style.transformOrigin = spot;
      next.style.zIndex = 2;
      leaving = prev.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(0.94)", opacity: 0 }], { duration: 600, easing });
      arriving = next.animate([near, here], { duration: 800, easing });
    }
    running = [leaving, arriving];
    leaving.onfinish = () => {
      prev.hidden = true;
      [prev, next].forEach((view) => {
        view.style.transformOrigin = "";
        view.style.zIndex = "";
      });
    };
  }

  // The address says where you are: #/ is the yacht, #/upper a deck, #/upper/suite a room.
  function read() {
    const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const deck = openDecks.find((d) => d.id === parts[0]);
    if (!deck) return { level: "yacht", deck: null, room: null };
    const room = deck.rooms.find((r) => r.id === parts[1]);
    return room ? { level: "room", deck, room } : { level: "deck", deck, room: null };
  }

  // Where the yacht page was scrolled to when a deck or a room was opened, to come back to the same place.
  let leftAt = 0;

  function route() {
    const next = read();
    const leaving = Boolean(state) && state.level === "yacht" && next.level !== "yacht";
    const returning = Boolean(state) && state.level !== "yacht" && next.level === "yacht";
    if (leaving) leftAt = window.scrollY;
    document.documentElement.dataset.level = next.level; // the sections below the yacht are only there on the yacht page
    if (leaving) window.scrollTo(0, 0);
    if (next.deck) fillDeck(next.deck);
    if (next.room) fillRoom(next.deck, next.room, Boolean(state) && state.level === "room");

    if (!state) {
      // First arrival: just show the right view.
      Object.entries(views).forEach(([level, view]) => { view.hidden = level !== next.level; });
    } else if (next.level !== state.level) {
      const deeper = LEVEL[next.level] > LEVEL[state.level];
      const oneStep = Math.abs(LEVEL[next.level] - LEVEL[state.level]) === 1;
      const between = deeper ? next.level : state.level; // the level whose opening spot applies
      swap(views[state.level], views[next.level], deeper ? "in" : "out", oneStep ? origins[between] : [50, 50]);
    }

    if (returning) window.scrollTo(0, leftAt);

    const moved = Boolean(state);
    state = next;
    document.title = [next.room && next.room.name, next.deck && next.deck.name, `${data.name} | ${data.kind} for charter`].filter(Boolean).join(" | ");
    if (moved) {
      const heading = { yacht: "yachtTitle", deck: "deckName", room: "roomName" }[next.level];
      $(heading).focus({ preventScroll: true });
    }
  }

  window.addEventListener("hashchange", route);
  route();

  // Escape goes up one level.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !state || state.level === "yacht") return;
    window.location.hash = state.level === "room" ? `#/${state.deck.id}` : "#/";
  });

  /* ================= Finding positions (?place in the address) ================= */

  if (new URLSearchParams(window.location.search).has("place")) {
    const out = $("placeRead");
    out.hidden = false;
    out.textContent = "Click on the yacht or on a deck plan to read a position.";
    document.documentElement.classList.add("is-placing");
    [["yachtFrame", "band"], ["planFrame", "dot"]].forEach(([id, kind]) => {
      $(id).addEventListener("click", (event) => {
        const box = $(id).getBoundingClientRect();
        const x = (((event.clientX - box.left) / box.width) * 100).toFixed(1);
        const y = (((event.clientY - box.top) / box.height) * 100).toFixed(1);
        out.textContent = kind === "dot" ? `dot: { x: ${x}, y: ${y} }` : `on the yacht picture: ${x}% from the left, ${y}% from the top`;
        event.preventDefault();
        event.stopPropagation();
      }, true);
    });
  }
})();
