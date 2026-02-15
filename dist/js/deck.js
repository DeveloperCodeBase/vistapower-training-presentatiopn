/* global Reveal, RevealNotes */

const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function getSlideTitle(section, index) {
  const t = section?.getAttribute("data-timeline");
  if (t && t.trim()) return t.trim();
  const h = qs("h1, h2, h3", section);
  if (h?.textContent?.trim()) return h.textContent.trim();
  return `اسلاید ${index + 1}`;
}

function buildTimeline() {
  const timeline = qs("#deckTimeline");
  if (!timeline) return;

  const slides = qsa(".reveal .slides > section");
  const dotsWrap = qs(".deck-timeline__dots", timeline);
  const label = qs("#deckTimelineLabel", timeline);
  const embedModal = qs("#embedModal");

  dotsWrap.innerHTML = "";

  slides.forEach((section, i) => {
    const title = getSlideTitle(section, i);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "deck-dot";
    btn.setAttribute("aria-label", `رفتن به اسلاید ${i + 1}: ${title}`);
    btn.setAttribute("data-title", title);
    btn.addEventListener("click", () => {
      Reveal.slide(i);
      btn.blur();
    });
    dotsWrap.appendChild(btn);
  });

  function update() {
    const total = slides.length || 1;
    const { h = 0 } = Reveal.getIndices();
    const clamped = Math.max(0, Math.min(total - 1, h));

    timeline.style.setProperty("--progress", total === 1 ? 0 : clamped / (total - 1));

    // Match timeline gradient to the active slide scheme.
    const active = slides[clamped];
    const cs = active ? getComputedStyle(active) : null;
    const accent = cs?.getPropertyValue("--accent")?.trim();
    const accent2 = cs?.getPropertyValue("--accent-2")?.trim();
    if (accent) timeline.style.setProperty("--accent", accent);
    if (accent2) timeline.style.setProperty("--accent-2", accent2);
    if (embedModal) {
      if (accent) embedModal.style.setProperty("--accent", accent);
      if (accent2) embedModal.style.setProperty("--accent-2", accent2);
    }

    const currentTitle = getSlideTitle(slides[clamped], clamped);
    label.textContent = `${clamped + 1} / ${total} | ${currentTitle}`;

    const dots = qsa(".deck-dot", dotsWrap);
    dots.forEach((d, idx) => {
      d.classList.toggle("is-active", idx === clamped);
      d.classList.toggle("is-done", idx < clamped);
    });
  }

  Reveal.on("ready", update);
  Reveal.on("slidechanged", update);
}

function setupEmbedModal() {
  const modal = qs("#embedModal");
  if (!modal) return;

  const frame = qs("#embedFrame", modal);
  const closeBtn = qs("#embedClose", modal);
  const openNewTab = qs("#embedOpenNewTab", modal);
  const urlCode = qs("#embedUrlCode", modal);

  let prevKeyboard = true;
  let prevTouch = true;

  function open(url) {
    const cfg = Reveal.getConfig ? Reveal.getConfig() : null;
    prevKeyboard = cfg?.keyboard ?? true;
    prevTouch = cfg?.touch ?? true;
    Reveal.configure({ keyboard: false, touch: false });

    urlCode.textContent = url;
    openNewTab.href = url;
    frame.src = url;
    modal.classList.add("is-open");
    closeBtn.focus();
  }

  function close() {
    modal.classList.remove("is-open");
    frame.src = "about:blank";
    Reveal.configure({ keyboard: prevKeyboard, touch: prevTouch });
  }

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });

  qsa("[data-embed-url]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const url = el.getAttribute("data-embed-url");
      if (url) open(url);
    });
  });
}

Reveal.initialize({
  hash: true,
  rtl: true,
  center: false,
  transition: "fade",
  backgroundTransition: "fade",
  controls: true,
  progress: false,
  slideNumber: false,
  // Enables pacing info in the speaker notes window (press "S").
  totalTime: 20 * 60,
  minimumTimePerSlide: 18,
  width: 1920,
  height: 1080,
  margin: 0.055,
  plugins: [RevealNotes],
});

buildTimeline();
setupEmbedModal();
