// Tomas Kristjansson — portfolio
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = window.matchMedia("(min-width: 761px)");
const body = document.body;

// ---------- Page colour flood ----------
// Anything with --brand (a project strip, the "next project" strip) floods the
// page with that colour while it is hovered or focused.
function flood(el) {
  const s = getComputedStyle(el);
  const brand = s.getPropertyValue("--brand").trim();
  const ink = s.getPropertyValue("--brand-ink").trim();
  if (!brand) return;
  body.style.setProperty("--bg", brand);
  body.style.setProperty("--fg", ink);
}
function unflood() {
  body.style.removeProperty("--bg");
  body.style.removeProperty("--fg");
}

// ---------- The fan deck ----------
const deck = document.querySelector(".deck");
if (deck) {
  const strips = [...deck.querySelectorAll(".strip")];
  const n = strips.length;
  const MAX_SPREAD = 104; // widest opening of the fan, in degrees
  const PUSH = 6;         // how far neighbours move aside when a strip is pulled
  let base = [];

  // Open the fan as wide as the window allows, so every strip's outer end
  // (where its name sits) stays clear of its neighbours and inside the screen.
  const measure = () => {
    const s = strips[0];
    const w = s.offsetWidth, h = s.offsetHeight;
    const r = h - w / 2;                                   // rivet to outer end
    const room = deck.clientWidth / 2 - w * 0.75 - 16;     // horizontal space each side
    const half = Math.min(MAX_SPREAD / 2, (Math.asin(Math.min(1, room / r)) * 180) / Math.PI);
    base = strips.map((_, i) => (n === 1 ? 0 : -half + (2 * half * i) / (n - 1)));
  };

  const layout = (active = -1) => {
    strips.forEach((s, i) => {
      let a = base[i];
      if (active > -1 && i !== active) a += i < active ? -PUSH : PUSH;
      s.style.setProperty("--a", a.toFixed(2) + "deg");
      s.style.setProperty("--lift", i === active ? "-36px" : "0px");
      // cover strips lie under the project strips so they never hide a project
      s.style.setProperty("--z", i === active ? n + 1 : s.classList.contains("cover") ? 0 : i + 1);
    });
  };

  measure();
  window.addEventListener("resize", () => { if (wide.matches) { measure(); layout(); } });

  // Open the fan once on load, from a closed deck.
  if (!calm && wide.matches) {
    strips.forEach((s) => { s.style.transition = "none"; s.style.setProperty("--a", "0deg"); });
    deck.getBoundingClientRect();
    requestAnimationFrame(() => {
      strips.forEach((s, i) => {
        s.style.transition = "";
        s.style.transitionDelay = `${i * 45}ms`;
      });
      layout();
      setTimeout(() => strips.forEach((s) => (s.style.transitionDelay = "")), 1000);
    });
  } else {
    layout();
  }

  strips.forEach((s, i) => {
    const link = s.querySelector("a");
    const on = () => {
      if (wide.matches) layout(i);
      if (!s.classList.contains("cover")) flood(s);
    };
    const off = () => { if (wide.matches) layout(); unflood(); };
    link.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") on(); });
    link.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") off(); });
    link.addEventListener("focus", on);
    link.addEventListener("blur", off);
  });
}

// ---------- Phones: turn the fan by swiping ----------
// Below 761px every strip stays on the one rivet. An invisible track on top of the
// deck takes the swipe (with native momentum); each page of the track is one strip,
// so a swipe always stops with a strip standing straight up in the middle.
// The middle strip floods the page with its colour, like hovering on desktop.
if (deck) {
  // On phones the projects run in reverse (newest first), between the two covers.
  const all = [...deck.querySelectorAll(".strip")];
  const strips = [all[0], ...all.slice(1, -1).reverse(), all[all.length - 1]];
  const n = strips.length;
  const hint = deck.querySelector(".deck-hint");
  const hintText = hint ? hint.textContent : "";
  const STEP = 22;   // degrees between strips in the fan

  const track = document.createElement("div");
  track.className = "fan-track";
  track.setAttribute("aria-hidden", "true");
  for (let i = 0; i < n; i++) track.append(document.createElement("span"));
  deck.append(track);

  let current = -1, inView = true, ticking = false;
  const pos = () => track.scrollLeft / Math.max(1, track.clientWidth);   // 0 … n-1
  const goTo = (i, smooth = !calm) => track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? "smooth" : "auto" });

  const update = () => {
    ticking = false;
    if (wide.matches) return;
    const p = pos();
    strips.forEach((s, i) => {
      const d = i - p;
      s.style.setProperty("--a", (d * STEP).toFixed(2) + "deg");
      s.style.setProperty("--lift", "0px");
      s.style.setProperty("--z", 20 - Math.round(Math.abs(d) * 2));
    });
    const best = Math.max(0, Math.min(n - 1, Math.round(p)));
    if (best !== current) {
      current = best;
      strips.forEach((s, i) => s.classList.toggle("is-current", i === best));
      if (hint) {
        hint.textContent = "";
        const c = document.createElement("span");
        c.className = "count";
        c.textContent = String(best + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
        hint.append(c, "Swipe to flip through");
      }
    }
    if (inView && !strips[best].classList.contains("cover")) flood(strips[best]); else unflood();
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  track.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", () => { if (!wide.matches) { goTo(current < 0 ? 0 : current, false); request(); } });
  wide.addEventListener("change", () => {
    if (wide.matches) { if (hint) hint.textContent = hintText; unflood(); }
    else { goTo(current < 0 ? 0 : current, false); request(); }
  });

  // Only colour the page while the fan is on screen.
  new IntersectionObserver(([e]) => { inView = e.intersectionRatio > 0.5; request(); }, { threshold: [0, 0.5, 1] }).observe(deck);

  // A tap goes through the track to the strip under the finger: the middle strip
  // opens, a strip at the side turns to the middle.
  track.addEventListener("click", (e) => {
    track.style.pointerEvents = "none";
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    track.style.pointerEvents = "";
    const s = hit && hit.closest(".strip");
    if (!s) return;
    const i = strips.indexOf(s);
    if (i === current) s.querySelector("a").click();
    else goTo(i);
  });

  // Keyboard users tab through the strips; turn the fan to follow them.
  strips.forEach((s, i) => s.querySelector("a").addEventListener("focus", () => { if (!wide.matches && i !== current) goTo(i); }));

  request();
}

// ---------- "Next project" strip on case pages ----------
document.querySelectorAll(".next").forEach((el) => {
  el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") flood(el); });
  el.addEventListener("pointerleave", unflood);
  el.addEventListener("focus", () => flood(el));
  el.addEventListener("blur", unflood);
});

// Reset the flood when coming back with the browser's back button.
window.addEventListener("pageshow", unflood);

// Keep the year in the footer current.
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ---------- Recently watched (Letterboxd) ----------
// data/letterboxd.json is refreshed once a day by .github/workflows/letterboxd.yml.
// If the file is missing, the line simply stays hidden.
document.querySelectorAll("[data-letterboxd]").forEach(async (el) => {
  try {
    const res = await fetch(el.dataset.letterboxd, { cache: "no-cache" });
    if (!res.ok) return;
    const data = await res.json();
    const films = (data.films || []).slice(0, 3);
    if (!films.length) return;
    const add = (tag, text, cls) => {
      const n = document.createElement(tag);
      if (text) n.textContent = text;
      if (cls) n.className = cls;
      el.append(n);
      return n;
    };
    add("span", "Recently watched", "watching-label");
    films.forEach((f, i) => {
      if (i) el.append(" · ");
      const a = add("a", f.title);
      a.href = f.link;
      a.title = f.year ? `${f.title} (${f.year})` : f.title;
      if (f.stars) add("span", ` ${f.stars}`, "stars");
    });
    el.append(" ");
    const more = add("a", "on Letterboxd", "u");
    more.href = data.profile;
    el.hidden = false;
  } catch (e) { /* no data yet */ }
});
