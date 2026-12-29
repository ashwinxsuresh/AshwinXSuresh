{
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const src = name => "site/stills/" + name + ".jpg";
  const still = (f, i, lazy) => { const m = el("img"); m.src = src(f.stills[i]); m.alt = ""; m.style.objectPosition = f.focus; if (lazy) m.loading = "lazy"; return m; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Player ---------- */
  const player = $("player");
  function play(f) {
    $("p-title").textContent = f.title + ", " + f.by;
    $("p-link").href = "https://www.youtube.com/watch?v=" + f.youtube;
    const v = el("iframe");
    v.src = "https://www.youtube-nocookie.com/embed/" + f.youtube + "?autoplay=1&rel=0&playsinline=1";
    v.title = f.title; v.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; v.allowFullscreen = true;
    v.referrerPolicy = "strict-origin-when-cross-origin";
    $("p-video").style.backgroundImage = "url(" + src(f.stills[0]) + ")";
    $("p-video").replaceChildren(v);
    player.showModal();
  }
  $("p-close").addEventListener("click", () => player.close());
  player.addEventListener("click", e => { if (e.target === player) player.close(); });
  player.addEventListener("close", () => $("p-video").replaceChildren());

  /* ---------- Opening frame: move across it to scrub through the films ---------- */
  const frame = $("frame"), strip = $("strip"), root = document.documentElement.style;
  const imgs = FILMS.map(f => { const m = still(f, 0); frame.append(m); return m; });
  const marks = FILMS.map((f, i) => {
    const b = el("button"); b.type = "button"; b.style.setProperty("--c", f.stripe || f.bg);
    b.setAttribute("aria-label", f.title + ", " + f.by);
    b.addEventListener("click", () => { stop(); show(i); });
    b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { stop(); show(i); } });
    strip.append(b); return b;
  });
  let at = -1, timer = 0;
  function show(i) {
    if (i === at) return;
    if (at >= 0) { imgs[at].classList.remove("on"); marks[at].removeAttribute("aria-current"); }
    at = i; const f = FILMS[i];
    imgs[i].classList.add("on"); marks[i].setAttribute("aria-current", "true");
    root.setProperty("--bg", f.bg); root.setProperty("--ink", f.ink);
    frame.setAttribute("aria-label", "Play " + f.title + " by " + f.by);
    const name = el("b", "", f.title);
    $("now").replaceChildren(name, ", " + f.by + ", " + f.year, el("br"), f.role);
  }
  const stop = () => { clearInterval(timer); timer = 0; };

  let down = null, dragged = false;
  function scrub(e) {
    const r = frame.getBoundingClientRect();
    show(Math.max(0, Math.min(FILMS.length - 1, Math.floor((e.clientX - r.left) / r.width * FILMS.length))));
  }
  frame.addEventListener("pointerdown", e => { down = e.clientX; dragged = false; });
  frame.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") { stop(); scrub(e); return; }
    if (down !== null && Math.abs(e.clientX - down) > 6) { dragged = true; stop(); scrub(e); }
  });
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, () => { down = null; });
  frame.addEventListener("click", () => { if (dragged) { dragged = false; return; } stop(); play(FILMS[at]); });
  strip.addEventListener("keydown", e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); stop(); show((at + d + FILMS.length) % FILMS.length); marks[at].focus();
  });

  /* A short run through the first few films shows that the frame moves, then it rests. */
  show(0);
  if (!calm) { let n = 0; timer = setInterval(() => { n++; show(n % 6); if (n === 6) stop(); }, 900); }

  /* ---------- Featured films ---------- */
  function still_button(f, i, cls, label) {
    const b = el("button", "play " + cls); b.type = "button"; b.setAttribute("aria-label", "Play " + f.title);
    b.append(still(f, i, true)); if (label) b.append(el("span", "tag", label));
    b.addEventListener("click", () => play(f)); return b;
  }
  for (const f of FILMS.filter(f => f.feature)) {
    const s = el("section", "feat"); s.id = "film-" + f.id;
    s.style.cssText = `background:${f.bg};color:${f.ink};--b:${f.bg};--i:${f.ink}`;
    const side = el("div", "side"), txt = el("div", "txt");
    const meta = el("p"); meta.append(el("strong", "", f.by), el("br"), f.kind + ", " + f.year);
    const role = el("p"); role.append(f.role); if (f.withs) role.append(el("br"), f.withs);
    txt.append(meta, el("p", "line", f.line), role);
    side.append(txt);
    f.stills.slice(1).forEach((_, k) => {
      const m = el("div", "still" + (k ? " third" : "") + (f.stills.length === 2 ? " solo" : "")); m.append(still(f, k + 1, true)); side.append(m);
    });
    s.append(el("h2", "", f.title), still_button(f, 0, "main", "Play"), side);
    $("films").append(s);
  }

  /* ---------- All films, filtered by what you did ---------- */
  const cards = FILMS.map(f => {
    const li = el("li"), b = el("button"); b.type = "button";
    const pic = el("span", "play"); pic.append(still(f, 0, true));
    const cap = el("span", "cap"); cap.append(el("b", "", f.title), el("span", "", f.by + ", " + f.year), el("span", "", f.role));
    b.append(pic, cap); b.addEventListener("click", () => play(f)); li.append(b); $("grid").append(li);
    return li;
  });
  const jobs = ["All", "Directing", "Camera", "Lighting", "Editing", "Color", "VFX", "Producing"];
  const tabs = jobs.map(j => {
    const n = j === "All" ? FILMS.length : FILMS.filter(f => f.did.includes(j)).length;
    const b = el("button", "", j + " " + n); b.type = "button"; b.setAttribute("aria-pressed", j === "All");
    b.addEventListener("click", () => {
      tabs.forEach(t => t.setAttribute("aria-pressed", t === b));
      cards.forEach((c, i) => { c.hidden = j !== "All" && !FILMS[i].did.includes(j); });
    });
    $("filters").append(b); return b;
  });
}
