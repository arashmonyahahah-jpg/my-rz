/* ===== CONFIG: edit these values; empty values keep their features hidden ===== */
const CONFIG = {
  siteUrl:  "",   // Final GitHub Pages URL, e.g. https://username.github.io/portfolio/
  github:   "",   // GitHub profile URL (pending)
  linkedin: "",   // Optional
  cvFile:   "",   // e.g. "assets/arash-heidari-cv.pdf" once the final CV exists
  qrImage:  ""    // e.g. "assets/cv-qr.png" once the real QR code is supplied
};

const $ = (s) => document.querySelector(s);

/* Language switch (Persian default) */
function setLang(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-fa]").forEach((el) => { el.textContent = el.dataset[lang]; });
  $("#lang").textContent = lang === "fa" ? "EN" : "فا";
  $("#lang").setAttribute("aria-label", lang === "fa" ? "Switch to English" : "تغییر به فارسی");
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
function initLang() {
  let l = "fa";
  try { l = localStorage.getItem("lang") || "fa"; } catch (e) {}
  setLang(l);
  $("#lang").addEventListener("click", () => setLang(document.documentElement.lang === "fa" ? "en" : "fa"));
}

/* Optional links and QR area */
function initLinks() {
  const show = (btnId, rowId, linkId, url) => {
    if (!url) return;
    if (btnId) { const b = $(btnId); b.href = url; b.hidden = false; }
    if (rowId) { $(rowId).hidden = false; const a = $(linkId); a.href = url; a.textContent = url.replace(/^https?:\/\//, ""); }
  };
  show("#gh-btn", "#gh-row", "#gh-link", CONFIG.github);
  show(null, "#li-row", "#li-link", CONFIG.linkedin);
  if (CONFIG.cvFile) { const c = $("#cv-btn"); c.href = CONFIG.cvFile; c.setAttribute("download", ""); c.hidden = false; }
  if (CONFIG.qrImage) {
    const img = new Image();
    img.src = CONFIG.qrImage; img.alt = "QR code linking to " + (CONFIG.siteUrl || "this portfolio");
    const box = $("#qr-box"); box.textContent = ""; box.style.border = "0"; box.appendChild(img);
  }
}

/* Animated network background */
function initNetwork() {
  const cv = $("#net"), ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, nodes = [];
  function resize() {
    w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
    const n = Math.min(60, Math.round(w * h / 18000));
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const a of nodes) {
      if (!still) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      for (const b of nodes) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) { ctx.strokeStyle = `rgba(36,200,244,${.22 * (1 - d / 140)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      ctx.fillStyle = "#83E7FF"; ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 7); ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  }
  resize(); draw();
  addEventListener("resize", () => { resize(); if (still) draw(); });
}

$("#yr").textContent = new Date().getFullYear();
initLang(); initLinks(); initNetwork();
