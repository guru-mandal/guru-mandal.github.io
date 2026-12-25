const OWNER = "guru-mandal";
const SLIDE_DURATION = 3000;

const APPS = [
  {
    id: "orvitube-pro",
    name: "OrviTube Pro",
    category: "Video & Music",
    repo: "OrviTube-Pro",
    publicRepo: true,
    accent: "linear-gradient(135deg, #ff2d3b 0%, #b91c1c 100%)",
    accentHex: "#ff2d3b",
    glow: "rgba(255, 45, 59, 0.36)",
    glow2: "rgba(185, 28, 28, 0.16)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6L19 12 8 5.2z"/></svg>`,
    description:
      "Ad-free video & music client with OrviTune, synced lyrics, karaoke, spatial audio, Shorts, downloads, PiP playback & Android Auto.",
    features: ["OrviTune", "Synced Lyrics", "PiP Mode", "Downloads"],
    screenshots: [
      { label: "OrviTube Pro — Music Player", url: "https://raw.githubusercontent.com/guru-mandal/OrviTube-Pro/main/docs/screenshots/music-player.webp" },
      { label: "OrviTube Pro — Search & Video", url: "https://raw.githubusercontent.com/guru-mandal/OrviTube-Pro/main/docs/screenshots/video-search.webp" },
      { label: "OrviTube Pro — Settings", url: "https://raw.githubusercontent.com/guru-mandal/OrviTube-Pro/main/docs/screenshots/settings.webp" },
    ],
    fallbackRelease: {
      version: "v4.1.7",
      date: "2026-12-25",
      releaseUrl: "https://github.com/guru-mandal/OrviTube-Pro/releases/tag/v4.1.7",
      assets: [
        { name: "OrviTube_4.1.7_arm64-v8a.apk", sizeMB: 36.8, downloads: 213, url: "https://github.com/guru-mandal/OrviTube-Pro/releases/download/v4.1.7/OrviTube_4.1.7_arm64-v8a.apk" },
        { name: "OrviTube_4.1.7_universal.apk", sizeMB: 48.4, downloads: 7, url: "https://github.com/guru-mandal/OrviTube-Pro/releases/download/v4.1.7/OrviTube_4.1.7_universal.apk" },
        { name: "OrviTube_4.1.7_armeabi-v7a.apk", sizeMB: 34.8, downloads: 9, url: "https://github.com/guru-mandal/OrviTube-Pro/releases/download/v4.1.7/OrviTube_4.1.7_armeabi-v7a.apk" },
        { name: "OrviTube_4.1.7_x86.apk", sizeMB: 37.2, downloads: 1, url: "https://github.com/guru-mandal/OrviTube-Pro/releases/download/v4.1.7/OrviTube_4.1.7_x86.apk" },
      ],
    },
  },
  {
    id: "orvi-player-pro",
    name: "Orvi Player Pro",
    category: "Media & IPTV",
    repo: "Orvi-Player-Pro",
    publicRepo: true,
    accent: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
    accentHex: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.36)",
    glow2: "rgba(79, 70, 229, 0.18)",
    iconUrl: "https://raw.githubusercontent.com/guru-mandal/Orvi-Player-Pro/master/website/public/icon-192.png",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/></svg>`,
    description:
      "Next-gen Android video, music & IPTV player powered by libmpv — 4K HDR playback, dynamic album themes, 10-band EQ & Xtream/M3U Live TV.",
    features: ["libmpv 4K HDR", "IPTV / M3U", "10-Band EQ", "Dynamic Theme"],
    screenshots: [
      { label: "Orvi Player Pro — Home", url: "https://raw.githubusercontent.com/guru-mandal/Orvi-Player-Pro/master/docs/screenshots/home.webp" },
      { label: "Orvi Player Pro — Video Player", url: "https://raw.githubusercontent.com/guru-mandal/Orvi-Player-Pro/master/docs/screenshots/video-player.webp" },
      { label: "Orvi Player Pro — Music Player", url: "https://raw.githubusercontent.com/guru-mandal/Orvi-Player-Pro/master/docs/screenshots/music-player.webp" },
    ],
    fallbackRelease: {
      version: "v3.3.1",
      date: "2026-12-21",
      releaseUrl: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/tag/v3.3.1",
      assets: [
        { name: "Orvi-Player-Pro-arm64-v8a-v3.3.1.apk", sizeMB: 27.2, downloads: 4, url: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/download/v3.3.1/Orvi-Player-Pro-arm64-v8a-v3.3.1.apk" },
        { name: "Orvi-Player-Pro-universal-v3.3.1.apk", sizeMB: 86.6, downloads: 3, url: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/download/v3.3.1/Orvi-Player-Pro-universal-v3.3.1.apk" },
        { name: "Orvi-Player-Pro-armeabi-v7a-v3.3.1.apk", sizeMB: 26.0, downloads: 4, url: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/download/v3.3.1/Orvi-Player-Pro-armeabi-v7a-v3.3.1.apk" },
        { name: "Orvi-Player-Pro-x86_64-v3.3.1.apk", sizeMB: 28.8, downloads: 1, url: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/download/v3.3.1/Orvi-Player-Pro-x86_64-v3.3.1.apk" },
        { name: "Orvi-Player-Pro-x86-v3.3.1.apk", sizeMB: 28.7, downloads: 2, url: "https://github.com/guru-mandal/Orvi-Player-Pro/releases/download/v3.3.1/Orvi-Player-Pro-x86-v3.3.1.apk" },
      ],
    },
  },
  {
    id: "orvi-pdf-reader",
    name: "Orvi PDF Reader",
    category: "Productivity",
    repo: "Orvi-PDF-Reader",
    publicRepo: true,
    accent: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
    accentHex: "#10b981",
    glow: "rgba(16, 185, 129, 0.34)",
    glow2: "rgba(13, 148, 136, 0.16)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    description:
      "Lightweight, 100% offline, open-source Android PDF reader built with Kotlin, Jetpack Compose & Material 3.",
    features: ["100% Offline", "Material 3", "Fast Scan", "Zero Ads"],
    screenshots: [],
    fallbackRelease: null,
  },
  {
    id: "orvi-music",
    name: "Orvi Music",
    category: "Music & Audio",
    repo: null,
    publicRepo: false,
    accent: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
    accentHex: "#a855f7",
    glow: "rgba(168, 85, 247, 0.36)",
    glow2: "rgba(236, 72, 153, 0.18)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    description:
      "Dot-matrix music & HD video reels player with 8D Audio Lab, 5-source synced lyrics, Song DNA & custom theme studio.",
    features: ["8D Audio Lab", "HD Reels", "Synced Lyrics", "Custom Themes"],
    screenshots: [],
    fallbackRelease: null,
  },
  {
    id: "orvix-browser",
    name: "Orvix Browser",
    category: "Browser",
    repo: null,
    publicRepo: false,
    accent: "linear-gradient(135deg, #f97316 0%, #e11d48 100%)",
    accentHex: "#f97316",
    glow: "rgba(249, 115, 22, 0.36)",
    glow2: "rgba(225, 29, 72, 0.18)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    description:
      "Fast, ad-free, privacy-first Android browser designed for clean, distraction-free mobile browsing.",
    features: ["Ad-Free", "Privacy First", "Fast Engine"],
    screenshots: [],
    fallbackRelease: null,
  },
];

// Theme (safe against restricted storage)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
function readStorage(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function writeStorage(key, val) {
  try { localStorage.setItem(key, val); } catch { /* ignore */ }
}
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  writeStorage("orvi_apps_theme", theme);
  if (themeIcon) themeIcon.textContent = theme === "light" ? "☾" : "☀";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6fa" : "#040509");
}
applyTheme(readStorage("orvi_apps_theme", "dark"));
themeToggle?.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// Toast
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

// State
const releaseCache = new Map();
APPS.forEach((app) => {
  if (app.fallbackRelease) releaseCache.set(app.id, app.fallbackRelease);
});

let slideIndex = 0;
let slideTimer = null;
let overlayPaused = false;
let currentFilter = "all";
let currentQuery = "";
let activeReleaseUrl = "";

// Elements
const showcaseEl = document.getElementById("showcase");
const slidesViewport = document.getElementById("slidesViewport");
const sliderDots = document.getElementById("sliderDots");
const sliderGlow = document.getElementById("sliderGlow");
const slideCounter = document.getElementById("slideCounter");

const lineupDrawer = document.getElementById("lineupDrawer");
const menuToggle = document.getElementById("menuToggle");
const drawerList = document.getElementById("drawerList");
const drawerSearch = document.getElementById("drawerSearch");

const downloadModal = document.getElementById("downloadModal");
const installModal = document.getElementById("installModal");
const lbModal = document.getElementById("lightboxModal");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function iconMarkup(app, sizeClass = "") {
  if (app.iconUrl) {
    return `<div class="app-icon ${sizeClass}" style="background:${app.accent}"><img src="${app.iconUrl}" alt="${escapeHtml(app.name)} icon" loading="lazy" /></div>`;
  }
  return `<div class="app-icon ${sizeClass}" style="background:${app.accent}">${app.iconSvg}</div>`;
}

function detectAbi(filename) {
  const f = filename.toLowerCase();
  if (f.includes("arm64-v8a")) return { label: "arm64-v8a", note: "Recommended — Modern 64-bit phones (2018+)", rank: 1, recommended: true };
  if (f.includes("universal")) return { label: "universal", note: "Works on all Android phones & tablets", rank: 2, recommended: false };
  if (f.includes("armeabi-v7a")) return { label: "armeabi-v7a", note: "Older 32-bit Android phones", rank: 3, recommended: false };
  if (f.includes("x86_64")) return { label: "x86_64", note: "Emulators & ChromeOS (64-bit)", rank: 4, recommended: false };
  if (f.includes("x86")) return { label: "x86", note: "32-bit x86 emulators & tablets", rank: 5, recommended: false };
  return { label: filename, note: "Android APK", rank: 9, recommended: false };
}

function totalDownloadsFor(rel) {
  if (!rel?.assets) return 0;
  return rel.assets.reduce((acc, a) => acc + (a.downloads || 0), 0);
}

function updateCounts() {
  const liveCount = APPS.filter((a) => releaseCache.has(a.id)).length;
  const elAll = document.getElementById("countAll");
  const elLive = document.getElementById("countLive");
  const elSoon = document.getElementById("countSoon");
  if (elAll) elAll.textContent = String(APPS.length);
  if (elLive) elLive.textContent = String(liveCount);
  if (elSoon) elSoon.textContent = String(APPS.length - liveCount);
}

function applyAccent(idx) {
  const app = APPS[idx];
  if (!app) return;
  root.style.setProperty("--slide-accent", app.accentHex);
  if (sliderGlow) {
    sliderGlow.style.setProperty("--slide-glow", app.glow);
    sliderGlow.style.setProperty("--slide-glow-2", app.glow2);
  }
  if (slideCounter) {
    slideCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(APPS.length).padStart(2, "0")}`;
  }
}

function renderSlides() {
  if (!slidesViewport || !sliderDots) return;
  slidesViewport.innerHTML = APPS.map((app, i) => {
    const rel = releaseCache.get(app.id);
    const isLive = Boolean(rel && rel.assets.length > 0);
    const best = isLive
      ? [...rel.assets].sort((a, b) => detectAbi(a.name).rank - detectAbi(b.name).rank)[0]
      : null;
    const dlCount = totalDownloadsFor(rel);
    const shot = app.screenshots[0];

    return `
      <article class="app-slide ${i === slideIndex ? "active" : ""}" style="--slide-accent:${app.accentHex};--slide-glow:${app.glow}" data-slide-idx="${i}">
        <div class="slide-copy">
          <div class="slide-badges">
            ${isLive ? `<span class="badge badge-live"><span class="pulse-dot"></span> LIVE</span>` : `<span class="badge badge-soon">COMING SOON</span>`}
            ${isLive ? `<span class="badge badge-version">${escapeHtml(rel.version)}</span>` : ""}
          </div>
          <div class="slide-brand-row">
            ${iconMarkup(app)}
            <span class="slide-cat">${escapeHtml(app.category)}</span>
          </div>
          <h1 class="slide-title">${escapeHtml(app.name)}</h1>
          <p class="slide-desc">${escapeHtml(app.description)}</p>
          <div class="slide-features">
            ${app.features.map((f) => `<span class="slide-chip">${escapeHtml(f)}</span>`).join("")}
          </div>
          <div class="slide-actions">
            ${
              isLive
                ? `<a class="btn btn-primary btn-lg" style="background:${app.accent}" href="${best.url}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
                    <span>Download arm64 APK</span>
                  </a>
                  <button class="btn btn-glass btn-lg" type="button" data-open-download="${app.id}">All APKs</button>`
                : `<button class="btn btn-glass btn-lg" type="button" disabled style="opacity:0.62;cursor:not-allowed">Coming Soon</button>`
            }
            ${
              app.publicRepo && app.repo
                ? `<a class="btn btn-ghost btn-lg" href="https://github.com/${OWNER}/${app.repo}" target="_blank" rel="noopener">GitHub &nearr;</a>`
                : ""
            }
          </div>
          <div class="slide-meta-line">
            ${isLive ? `arm64-v8a &bull; ${best.sizeMB.toFixed(1)} MB &bull; ${rel.date} &bull; ${dlCount} downloads` : app.publicRepo ? "Open source &bull; Release pending" : "In active development"}
          </div>
        </div>

        <div class="slide-visual">
          <div class="visual-halo"></div>
          ${
            shot
              ? `<button type="button" class="slide-phone" data-lightbox-app="${app.id}" data-lightbox-index="0" aria-label="Preview ${escapeHtml(app.name)} screenshots">
                  <div class="phone-notch"></div>
                  <img src="${shot.url}" alt="${escapeHtml(shot.label)}" loading="${i < 2 ? "eager" : "lazy"}" />
                  <span class="tap-preview-pill">Tap to preview (${app.screenshots.length})</span>
                </button>`
              : `<div class="slide-showcase-card">
                  <div class="slide-showcase-icon" style="background:${app.accent}">${app.iconSvg}</div>
                  <strong>${escapeHtml(app.name)}</strong>
                  <span>${app.publicRepo ? "OPEN SOURCE • COMING SOON" : "PRIVATE BUILD • COMING SOON"}</span>
                </div>`
          }
        </div>
      </article>
    `;
  }).join("");

  sliderDots.innerHTML = APPS.map(
    (app, i) =>
      `<button type="button" class="slide-dot ${i === slideIndex ? "active" : ""}" style="--slide-accent:${app.accentHex};--slide-duration:${SLIDE_DURATION}ms" data-go-slide="${i}" role="tab" aria-label="Show ${escapeHtml(app.name)}" aria-selected="${i === slideIndex}"><span class="dot-fill"></span></button>`
  ).join("");

  sliderDots.querySelectorAll("[data-go-slide]").forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.goSlide)));
  });
  slidesViewport.querySelectorAll("[data-open-download]").forEach((btn) => {
    btn.addEventListener("click", () => openDownloadModal(btn.dataset.openDownload));
  });
  slidesViewport.querySelectorAll("[data-lightbox-app]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.lightboxApp, Number(btn.dataset.lightboxIndex || 0)));
  });

  applyAccent(slideIndex);
  syncProgressUI();
}

function renderDrawerList() {
  if (!drawerList) return;
  const q = currentQuery.trim().toLowerCase();
  const filtered = APPS.map((app, idx) => ({ app, idx })).filter(({ app }) => {
    const isLive = releaseCache.has(app.id);
    if (currentFilter === "available" && !isLive) return false;
    if (currentFilter === "soon" && isLive) return false;
    if (!q) return true;
    const hay = `${app.name} ${app.category} ${app.description} ${app.features.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    drawerList.innerHTML = `<p class="modal-desc" style="text-align:center;margin:16px 0">No matching apps found.</p>`;
    return;
  }

  drawerList.innerHTML = filtered
    .map(({ app, idx }) => {
      const rel = releaseCache.get(app.id);
      const isLive = Boolean(rel && rel.assets.length > 0);
      return `
        <div class="drawer-item ${idx === slideIndex ? "active" : ""}" style="--item-accent:${app.accentHex}" data-drawer-go="${idx}">
          ${iconMarkup(app, "xs")}
          <div class="drawer-item-body">
            <strong>${escapeHtml(app.name)}</strong>
            <span>${isLive ? `${escapeHtml(rel.version)} • ${totalDownloadsFor(rel)} DL` : "Coming Soon"}</span>
          </div>
          ${
            isLive
              ? `<button type="button" class="drawer-item-action dl" data-drawer-dl="${app.id}">APK</button>`
              : `<span class="drawer-item-action">Soon</span>`
          }
        </div>
      `;
    })
    .join("");

  drawerList.querySelectorAll("[data-drawer-go]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-drawer-dl]")) return;
      goToSlide(Number(row.dataset.drawerGo));
      closeDrawer();
    });
  });
  drawerList.querySelectorAll("[data-drawer-dl]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeDrawer();
      openDownloadModal(btn.dataset.drawerDl);
    });
  });
}

function isAutoplayRunning() {
  return !overlayPaused && !document.hidden;
}

function syncProgressUI() {
  const dots = sliderDots?.querySelectorAll(".slide-dot") || [];
  dots.forEach((dot, i) => {
    dot.classList.remove("running", "paused");
    if (i === slideIndex) {
      void dot.offsetWidth;
      dot.classList.add(isAutoplayRunning() ? "running" : "paused");
    }
  });
}

function restartTimer() {
  clearTimeout(slideTimer);
  syncProgressUI();
  if (!isAutoplayRunning()) return;
  slideTimer = setTimeout(() => {
    goToSlide((slideIndex + 1) % APPS.length);
  }, SLIDE_DURATION);
}

function goToSlide(nextIdx) {
  const prevIdx = slideIndex;
  slideIndex = (nextIdx + APPS.length) % APPS.length;

  const slides = slidesViewport?.querySelectorAll(".app-slide") || [];
  slides.forEach((el, i) => {
    el.classList.remove("active", "prev-exit");
    if (i === prevIdx && prevIdx !== slideIndex) el.classList.add("prev-exit");
    if (i === slideIndex) el.classList.add("active");
  });

  const dots = sliderDots?.querySelectorAll(".slide-dot") || [];
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === slideIndex);
    dot.setAttribute("aria-selected", String(i === slideIndex));
  });

  drawerList?.querySelectorAll(".drawer-item").forEach((item) => {
    item.classList.toggle("active", Number(item.dataset.drawerGo) === slideIndex);
  });

  applyAccent(slideIndex);
  restartTimer();
}

function syncOverlayState() {
  overlayPaused =
    !lineupDrawer.classList.contains("hidden") ||
    !downloadModal.classList.contains("hidden") ||
    !installModal.classList.contains("hidden") ||
    !lbModal.classList.contains("hidden");
  document.body.style.overflow = overlayPaused ? "hidden" : "";
  restartTimer();
}

// Drawer
function openDrawer() {
  renderDrawerList();
  lineupDrawer.classList.remove("hidden");
  lineupDrawer.setAttribute("aria-hidden", "false");
  menuToggle?.setAttribute("aria-expanded", "true");
  syncOverlayState();
}

function closeDrawer() {
  lineupDrawer.classList.add("hidden");
  lineupDrawer.setAttribute("aria-hidden", "true");
  menuToggle?.setAttribute("aria-expanded", "false");
  syncOverlayState();
}

menuToggle?.addEventListener("click", openDrawer);
lineupDrawer.querySelectorAll("[data-close-drawer]").forEach((el) => el.addEventListener("click", closeDrawer));
drawerSearch?.addEventListener("input", (e) => {
  currentQuery = e.target.value;
  renderDrawerList();
});
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentFilter = btn.dataset.filter;
    renderDrawerList();
  });
});

// Install Modal
document.getElementById("openInstallBtn")?.addEventListener("click", () => {
  closeDrawer();
  installModal.classList.remove("hidden");
  syncOverlayState();
});
installModal.querySelectorAll("[data-close-install]").forEach((el) => {
  el.addEventListener("click", () => {
    installModal.classList.add("hidden");
    syncOverlayState();
  });
});

// Download Modal
const modalVersion = document.getElementById("modalVersion");
const modalTitle = document.getElementById("modalTitle");
const abiList = document.getElementById("abiList");
const modalReleaseLink = document.getElementById("modalReleaseLink");
const copyReleaseBtn = document.getElementById("copyReleaseBtn");

function openDownloadModal(appId) {
  const app = APPS.find((a) => a.id === appId);
  const rel = releaseCache.get(appId);
  if (!app || !rel) return;

  activeReleaseUrl = rel.releaseUrl;
  modalVersion.textContent = `${rel.version} • ${rel.date}`;
  modalTitle.textContent = `Download ${app.name}`;
  modalReleaseLink.href = rel.releaseUrl;

  const sorted = [...rel.assets].sort((a, b) => detectAbi(a.name).rank - detectAbi(b.name).rank);
  abiList.innerHTML = sorted
    .map((asset) => {
      const abi = detectAbi(asset.name);
      return `
        <a class="abi-row ${abi.recommended ? "recommended" : ""}" href="${asset.url}">
          <div class="abi-main">
            <strong>${escapeHtml(abi.label)}${abi.recommended ? " ★" : ""}</strong>
            <span>${escapeHtml(abi.note)}</span>
          </div>
          <div class="abi-meta">
            ${asset.sizeMB.toFixed(1)} MB
            <small>${asset.downloads ?? 0} downloads</small>
          </div>
        </a>
      `;
    })
    .join("");

  downloadModal.classList.remove("hidden");
  syncOverlayState();
}

downloadModal.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    downloadModal.classList.add("hidden");
    syncOverlayState();
  });
});

copyReleaseBtn?.addEventListener("click", async () => {
  if (!activeReleaseUrl) return;
  try {
    await navigator.clipboard.writeText(activeReleaseUrl);
    showToast("Release link copied!");
  } catch {
    showToast("Could not copy link");
  }
});

// Lightbox
const lbImg = document.getElementById("lightboxImg");
const lbCaption = document.getElementById("lightboxCaption");
const lbDots = document.getElementById("lightboxDots");
let lbSlides = [];
let lbIndex = 0;

function openLightbox(appId, idx = 0) {
  const app = APPS.find((a) => a.id === appId);
  if (!app || !app.screenshots.length) return;
  lbSlides = app.screenshots;
  lbIndex = (idx + lbSlides.length) % lbSlides.length;
  renderLightbox();
  lbModal.classList.remove("hidden");
  syncOverlayState();
}

function renderLightbox() {
  const s = lbSlides[lbIndex];
  if (!s) return;
  lbImg.src = s.url;
  lbImg.alt = s.label;
  lbCaption.textContent = `${s.label} (${lbIndex + 1}/${lbSlides.length})`;
  lbDots.innerHTML = lbSlides
    .map((_, i) => `<button type="button" class="lb-dot ${i === lbIndex ? "active" : ""}" data-lb-idx="${i}" aria-label="Slide ${i + 1}"></button>`)
    .join("");
  lbDots.querySelectorAll("[data-lb-idx]").forEach((d) => {
    d.addEventListener("click", () => {
      lbIndex = Number(d.dataset.lbIdx);
      renderLightbox();
    });
  });
}

document.getElementById("lbPrev")?.addEventListener("click", () => {
  lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length;
  renderLightbox();
});
document.getElementById("lbNext")?.addEventListener("click", () => {
  lbIndex = (lbIndex + 1) % lbSlides.length;
  renderLightbox();
});
lbModal.querySelectorAll("[data-close-lightbox]").forEach((el) => {
  el.addEventListener("click", () => {
    lbModal.classList.add("hidden");
    syncOverlayState();
  });
});

// Arrows, Keyboard & Swipe
document.getElementById("slidePrev")?.addEventListener("click", () => goToSlide(slideIndex - 1));
document.getElementById("slideNext")?.addEventListener("click", () => goToSlide(slideIndex + 1));
document.addEventListener("visibilitychange", () => restartTimer());

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lbModal.classList.contains("hidden")) lbModal.classList.add("hidden");
    else if (!downloadModal.classList.contains("hidden")) downloadModal.classList.add("hidden");
    else if (!installModal.classList.contains("hidden")) installModal.classList.add("hidden");
    else if (!lineupDrawer.classList.contains("hidden")) closeDrawer();
    syncOverlayState();
    return;
  }
  if (!lbModal.classList.contains("hidden")) {
    if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length; renderLightbox(); }
    if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbSlides.length; renderLightbox(); }
  } else if (!overlayPaused) {
    if (e.key === "ArrowLeft") goToSlide(slideIndex - 1);
    if (e.key === "ArrowRight") goToSlide(slideIndex + 1);
  }
});

let touchStartX = 0;
let touchStartY = 0;
showcaseEl?.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });
showcaseEl?.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1);
  }
}, { passive: true });

// Hydrate Live Releases
async function hydrateLiveReleases() {
  let changed = false;
  const publicApps = APPS.filter((a) => a.publicRepo && a.repo);
  await Promise.allSettled(
    publicApps.map(async (app) => {
      const resp = await fetch(`https://api.github.com/repos/${OWNER}/${app.repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!resp.ok) return;
      const data = await resp.json();
      const apks = (data.assets || [])
        .filter((a) => a.name.toLowerCase().endsWith(".apk"))
        .map((a) => ({
          name: a.name,
          sizeMB: a.size / (1024 * 1024),
          downloads: a.download_count || 0,
          url: a.browser_download_url,
        }));
      if (apks.length === 0) return;
      const prev = releaseCache.get(app.id);
      const next = {
        version: data.tag_name,
        date: (data.published_at || "").slice(0, 10),
        releaseUrl: data.html_url,
        assets: apks,
      };
      if (!prev || prev.version !== next.version || totalDownloadsFor(prev) !== totalDownloadsFor(next)) {
        changed = true;
      }
      releaseCache.set(app.id, next);
    })
  );
  if (changed) {
    updateCounts();
    renderSlides();
    renderDrawerList();
    restartTimer();
  }
}

updateCounts();
renderSlides();
renderDrawerList();
restartTimer();
hydrateLiveReleases();
