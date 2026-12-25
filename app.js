const OWNER = "guru-mandal";
const SLIDE_DURATION = 5000;

const APPS = [
  {
    id: "orvitube-pro",
    name: "OrviTube Pro",
    category: "Video & Music",
    repo: "OrviTube-Pro",
    publicRepo: true,
    featured: true,
    accent: "linear-gradient(135deg, #ff2d3b 0%, #b91c1c 100%)",
    accentHex: "#ff2d3b",
    glow: "rgba(255, 45, 59, 0.32)",
    glow2: "rgba(185, 28, 28, 0.16)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6L19 12 8 5.2z"/></svg>`,
    description:
      "Ad-free Android video & music client with OrviTune, synced lyrics, karaoke, spatial audio, Shorts, downloads, background/PiP playback, Android Auto & casting.",
    features: ["OrviTune", "Synced Lyrics", "Background / PiP", "Downloads", "Android Auto"],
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
    featured: true,
    accent: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
    accentHex: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.32)",
    glow2: "rgba(79, 70, 229, 0.16)",
    iconUrl: "https://raw.githubusercontent.com/guru-mandal/Orvi-Player-Pro/master/website/public/icon-192.png",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/></svg>`,
    description:
      "Modern ad-free Android video, music & IPTV player powered by libmpv — 4K HDR playback, dynamic album themes, 10-band EQ & Xtream/M3U Live TV.",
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
    featured: false,
    accent: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
    accentHex: "#10b981",
    glow: "rgba(16, 185, 129, 0.28)",
    glow2: "rgba(13, 148, 136, 0.15)",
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
    featured: false,
    accent: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
    accentHex: "#a855f7",
    glow: "rgba(168, 85, 247, 0.3)",
    glow2: "rgba(236, 72, 153, 0.16)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    description:
      "Dot-matrix music & HD video reels player with 8D Audio Lab, 5-source synced lyrics, Song DNA & custom theme studio.",
    features: ["8D Audio Lab", "HD Video Reels", "Synced Lyrics", "Custom Themes"],
    screenshots: [],
    fallbackRelease: null,
  },
  {
    id: "orvix-browser",
    name: "Orvix Browser",
    category: "Browser",
    repo: null,
    publicRepo: false,
    featured: false,
    accent: "linear-gradient(135deg, #f97316 0%, #e11d48 100%)",
    accentHex: "#f97316",
    glow: "rgba(249, 115, 22, 0.3)",
    glow2: "rgba(225, 29, 72, 0.16)",
    iconUrl: null,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    description:
      "Fast, ad-free, privacy-first Android browser designed for clean, distraction-free mobile browsing.",
    features: ["Ad-Free", "Privacy First", "Fast Engine"],
    screenshots: [],
    fallbackRelease: null,
  },
];

// Theme
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("orvi_apps_theme", theme);
  if (themeIcon) themeIcon.textContent = theme === "light" ? "☾" : "☀";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f6f7fb" : "#05060a");
}
applyTheme(localStorage.getItem("orvi_apps_theme") || "dark");
themeToggle?.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// Toast helper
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
let currentFilter = "all";
let currentQuery = "";
let activeReleaseUrl = "";

const appsGrid = document.getElementById("appsGrid");
const showcaseEl = document.getElementById("showcase");
const slidesViewport = document.getElementById("slidesViewport");
const sliderDots = document.getElementById("sliderDots");
const sliderGlow = document.getElementById("sliderGlow");
const autoplayToggle = document.getElementById("autoplayToggle");
const autoplayIcon = document.getElementById("autoplayIcon");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");

let slideIndex = 0;
let slideTimer = null;
let userPaused = false;
let hoverPaused = false;
let modalPaused = false;

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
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

function updateStats() {
  const liveCount = APPS.filter((a) => releaseCache.has(a.id)).length;
  const soonCount = APPS.length - liveCount;
  const elAll = document.getElementById("countAll");
  const elLive = document.getElementById("countLive");
  const elSoon = document.getElementById("countSoon");
  if (elAll) elAll.textContent = String(APPS.length);
  if (elLive) elLive.textContent = String(liveCount);
  if (elSoon) elSoon.textContent = String(soonCount);
}

function attachSpotlight(container) {
  container.querySelectorAll(".app-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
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
    const numLabel = `${String(i + 1).padStart(2, "0")} / ${String(APPS.length).padStart(2, "0")}`;

    return `
      <article class="app-slide ${i === slideIndex ? "active" : ""}" style="--slide-accent:${app.accentHex}" data-slide-idx="${i}">
        <div class="slide-copy">
          <div class="slide-index">
            <span class="slide-num">${numLabel}</span>
            ${isLive ? `<span class="badge badge-live">● LIVE</span>` : `<span class="badge badge-soon">COMING SOON</span>`}
            ${isLive ? `<span class="badge badge-version">${escapeHtml(rel.version)}</span>` : ""}
          </div>
          <div class="slide-brand-row">
            ${iconMarkup(app, "sm")}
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
                : `<button class="btn btn-glass btn-lg" type="button" disabled style="opacity:0.65;cursor:not-allowed">Coming Soon</button>`
            }
            ${
              app.publicRepo && app.repo
                ? `<a class="btn btn-ghost btn-lg" href="https://github.com/${OWNER}/${app.repo}" target="_blank" rel="noopener">GitHub &nearr;</a>`
                : ""
            }
          </div>
          <div class="slide-meta-line">
            ${isLive ? `arm64-v8a: ${best.sizeMB.toFixed(1)} MB &bull; ${rel.date} &bull; ${dlCount} downloads` : app.publicRepo ? "Public source &bull; Release pending" : "In active development"}
          </div>
        </div>

        <div class="slide-visual">
          ${
            shot
              ? `<button type="button" class="slide-phone" data-lightbox-app="${app.id}" data-lightbox-index="0" aria-label="Preview ${escapeHtml(app.name)} screenshots">
                  <div class="phone-notch"></div>
                  <img src="${shot.url}" alt="${escapeHtml(shot.label)}" loading="${i < 2 ? "eager" : "lazy"}" />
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
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.goSlide), true));
  });

  bindCardActions(slidesViewport);
  applySlideGlow(slideIndex);
  syncAutoplayUI();
}

function applySlideGlow(idx) {
  const app = APPS[idx];
  if (!sliderGlow || !app) return;
  sliderGlow.style.setProperty("--slide-glow", app.glow);
  sliderGlow.style.setProperty("--slide-glow-2", app.glow2);
}

function isAutoplayActive() {
  return !userPaused && !hoverPaused && !modalPaused && !document.hidden;
}

function syncAutoplayUI() {
  if (autoplayIcon) autoplayIcon.textContent = userPaused ? "▶" : "❚❚";
  if (autoplayToggle) autoplayToggle.setAttribute("aria-label", userPaused ? "Resume auto-slide" : "Pause auto-slide");
  const dots = sliderDots?.querySelectorAll(".slide-dot") || [];
  dots.forEach((dot, i) => {
    dot.classList.remove("running", "paused");
    if (i === slideIndex) {
      // Restart CSS progress bar cleanly
      void dot.offsetWidth;
      dot.classList.add(isAutoplayActive() ? "running" : "paused");
    }
  });
}

function restartTimer() {
  clearTimeout(slideTimer);
  syncAutoplayUI();
  if (!isAutoplayActive()) return;
  slideTimer = setTimeout(() => {
    goToSlide((slideIndex + 1) % APPS.length, false);
  }, SLIDE_DURATION);
}

function goToSlide(nextIdx, fromUser = false) {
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
  applySlideGlow(slideIndex);
  if (fromUser || isAutoplayActive()) restartTimer();
}

document.getElementById("slidePrev")?.addEventListener("click", () => goToSlide(slideIndex - 1, true));
document.getElementById("slideNext")?.addEventListener("click", () => goToSlide(slideIndex + 1, true));
autoplayToggle?.addEventListener("click", () => {
  userPaused = !userPaused;
  restartTimer();
});

showcaseEl?.addEventListener("mouseenter", () => { hoverPaused = true; restartTimer(); });
showcaseEl?.addEventListener("mouseleave", () => { hoverPaused = false; restartTimer(); });
document.addEventListener("visibilitychange", () => restartTimer());

// Touch swipe support on full-screen slider
let touchStartX = 0;
let touchStartY = 0;
showcaseEl?.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });
showcaseEl?.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
    goToSlide(dx < 0 ? slideIndex + 1 : slideIndex - 1, true);
  }
}, { passive: true });

function renderApps() {
  const q = currentQuery.trim().toLowerCase();
  const filtered = APPS.filter((app) => {
    const isLive = releaseCache.has(app.id);
    if (currentFilter === "available" && !isLive) return false;
    if (currentFilter === "soon" && isLive) return false;
    if (!q) return true;
    const hay = `${app.name} ${app.category} ${app.description} ${app.features.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  appsGrid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  for (const app of filtered) {
    const rel = releaseCache.get(app.id);
    const isLive = Boolean(rel && rel.assets.length > 0);
    const primaryAsset = isLive
      ? [...rel.assets].sort((a, b) => detectAbi(a.name).rank - detectAbi(b.name).rank)[0]
      : null;
    const dlCount = totalDownloadsFor(rel);

    const card = document.createElement("article");
    card.className = "app-card";
    card.innerHTML = `
      <div class="card-top">
        ${iconMarkup(app)}
        <div class="badges">
          ${isLive ? `<span class="badge badge-live">● LIVE</span>` : `<span class="badge badge-soon">COMING SOON</span>`}
          ${isLive ? `<span class="badge badge-version">${escapeHtml(rel.version)}</span>` : ""}
        </div>
      </div>
      <h3 class="app-title">${escapeHtml(app.name)}</h3>
      <div class="app-cat">${escapeHtml(app.category)}</div>
      <p class="app-desc">${escapeHtml(app.description)}</p>
      ${
        app.screenshots.length > 0
          ? `<div class="shot-strip">
              ${app.screenshots
                .map(
                  (s, idx) =>
                    `<button type="button" class="shot-thumb" data-lightbox-app="${app.id}" data-lightbox-index="${idx}" aria-label="View ${escapeHtml(s.label)}">
                      <img src="${s.url}" alt="${escapeHtml(s.label)}" loading="lazy" />
                    </button>`
                )
                .join("")}
            </div>`
          : ""
      }
      <div class="feature-list">
        ${app.features.map((f) => `<span class="feature-chip">${escapeHtml(f)}</span>`).join("")}
      </div>
      <div class="card-meta">
        <span>${isLive ? `arm64: ${primaryAsset.sizeMB.toFixed(1)} MB` : app.publicRepo ? "Source Public" : "In Development"}</span>
        <span>${isLive ? `${rel.date} • ${dlCount} DL` : "Release Pending"}</span>
      </div>
      <div class="card-actions">
        ${
          isLive
            ? `<button class="btn btn-primary flex-1" type="button" data-open-download="${app.id}">Download APK</button>`
            : `<button class="btn btn-disabled" type="button" disabled>Coming Soon</button>`
        }
        ${
          app.publicRepo && app.repo
            ? `<a class="btn btn-secondary" href="https://github.com/${OWNER}/${app.repo}" target="_blank" rel="noopener">GitHub</a>`
            : ""
        }
      </div>
    `;
    appsGrid.appendChild(card);
  }

  attachSpotlight(appsGrid);
  bindCardActions(appsGrid);
}

function bindCardActions(scope) {
  scope.querySelectorAll("[data-open-download]").forEach((btn) => {
    btn.addEventListener("click", () => openDownloadModal(btn.dataset.openDownload));
  });
  scope.querySelectorAll("[data-lightbox-app]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.lightboxApp, Number(btn.dataset.lightboxIndex || 0)));
  });
}

// Download Modal
const modal = document.getElementById("downloadModal");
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

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalPaused = true;
  restartTimer();
}

function closeDownloadModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  modalPaused = false;
  restartTimer();
}

modal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeDownloadModal));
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
const lbModal = document.getElementById("lightboxModal");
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
  document.body.style.overflow = "hidden";
  modalPaused = true;
  restartTimer();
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

function closeLightbox() {
  lbModal.classList.add("hidden");
  document.body.style.overflow = "";
  modalPaused = false;
  restartTimer();
}

document.getElementById("lbPrev")?.addEventListener("click", () => {
  lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length;
  renderLightbox();
});
document.getElementById("lbNext")?.addEventListener("click", () => {
  lbIndex = (lbIndex + 1) % lbSlides.length;
  renderLightbox();
});
lbModal.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.classList.contains("hidden")) closeDownloadModal();
    if (!lbModal.classList.contains("hidden")) closeLightbox();
  }
  if (!lbModal.classList.contains("hidden")) {
    if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length; renderLightbox(); }
    if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbSlides.length; renderLightbox(); }
  } else if (modal.classList.contains("hidden")) {
    if (e.key === "ArrowLeft") goToSlide(slideIndex - 1, true);
    if (e.key === "ArrowRight") goToSlide(slideIndex + 1, true);
  }
});

// Filters & Search
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentFilter = btn.dataset.filter;
    renderApps();
  });
});

searchInput.addEventListener("input", (e) => {
  currentQuery = e.target.value;
  renderApps();
});

// Scroll Reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Hydrate Live Releases
async function hydrateLiveReleases() {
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
      releaseCache.set(app.id, {
        version: data.tag_name,
        date: (data.published_at || "").slice(0, 10),
        releaseUrl: data.html_url,
        assets: apks,
      });
    })
  );
  updateStats();
  renderSlides();
  renderApps();
  restartTimer();
}

updateStats();
renderSlides();
renderApps();
restartTimer();
hydrateLiveReleases();
