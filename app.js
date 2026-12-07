const FALLBACK_REPOS = [
  {
    name: "sitrep-osint",
    description: "Dasbor pemantauan informasi waktu nyata: berita global, media sosial (X & Threads), visualisasi geospasial, cuaca, bencana, pasar, dan umpan TV/CCTV.",
    language: "JavaScript",
    updatedAt: "2026-11-19",
    url: "https://github.com/rohmats/sitrep-osint"
  },
  {
    name: "screener-ma-kuncup",
    description: "Skrip penyaring saham berbasis Python untuk mendeteksi pola moving average kuncup.",
    language: "Python",
    updatedAt: "2026-11-12",
    url: "https://github.com/rohmats/screener-ma-kuncup"
  },
  {
    name: "moto-garmin-releases",
    description: "Catatan dan pelacakan rilis perangkat Garmin.",
    language: "Lainnya",
    updatedAt: "2026-11-16",
    url: "https://github.com/rohmats/moto-garmin-releases"
  },
  {
    name: "antam-gold-price",
    description: "Aplikasi Streamlit dan Vercel untuk menampilkan harga jual, beli, dan spread emas ANTAM dalam satu tempat.",
    language: "TypeScript",
    updatedAt: "2026-10-23",
    url: "https://github.com/rohmats/antam-gold-price"
  },
  {
    name: "hargaemas",
    description: "Backup repositori logam mulia berbasis JavaScript.",
    language: "JavaScript",
    updatedAt: "2025-12-25",
    url: "https://github.com/rohmats/hargaemas"
  },
  {
    name: "sqlmesh-lhkpn",
    description: "Eksperimen SQLMesh untuk membangun gudang data lokal dari data LHKPN.",
    language: "Lainnya",
    updatedAt: "2025-09-13",
    url: "https://github.com/rohmats/sqlmesh-lhkpn"
  },
  {
    name: "gemini-answer",
    description: "Skrip Python untuk menangkap cuplikan layar dan mengirimkannya ke Gemini guna memperoleh jawaban secara cepat.",
    language: "Python",
    updatedAt: "2025-09-03",
    url: "https://github.com/rohmats/gemini-answer"
  },
  {
    name: "Portfolio-Optimization-Challenges",
    description: "Latihan dan tantangan praktis dari lokakarya optimasi portofolio.",
    language: "Jupyter Notebook",
    updatedAt: "2024-11-27",
    url: "https://github.com/rohmats/Portfolio-Optimization-Challenges"
  },
  {
    name: "mlops-project-customer-churn",
    description: "Proyek MLOps end-to-end untuk prediksi customer churn.",
    language: "HTML",
    updatedAt: "2024-09-15",
    url: "https://github.com/rohmats/mlops-project-customer-churn"
  },
  {
    name: "python-dagshub",
    description: "Eksperimen integrasi Python dan DagsHub.",
    language: "Makefile",
    updatedAt: "2024-07-28",
    url: "https://github.com/rohmats/python-dagshub"
  },
  {
    name: "mlops-zoomcamp",
    description: "Catatan dan latihan dari kelas MLOps Zoomcamp.",
    language: "Jupyter Notebook",
    updatedAt: "2024-07-07",
    url: "https://github.com/rohmats/mlops-zoomcamp"
  }
];

const state = {
  repos: [...FALLBACK_REPOS],
  lang: "all",
  query: "",
  loading: false
};

const htmlEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const searchInput = document.getElementById("repo-search");
const refreshBtn = document.getElementById("refresh-repos");
const retryBtn = document.getElementById("retry-repos");
const resetBtn = document.getElementById("reset-filters");

const repoListEl = document.getElementById("repo-list");
const repoStatusEl = document.getElementById("repo-status");
const repoEmptyEl = document.getElementById("repo-empty");
const repoErrorEl = document.getElementById("repo-error");
const repoErrorDetailEl = document.getElementById("repo-error-detail");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  if (themeToggle && themeLabel) {
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeLabel.textContent = isLight ? "Mode Gelap" : "Mode Terang";
  }
  try {
    localStorage.setItem("rohmats-theme", theme);
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi browser.
  }
}

function initTheme() {
  let saved = "dark";
  try {
    const stored = localStorage.getItem("rohmats-theme");
    if (stored === "light" || stored === "dark") {
      saved = stored;
    }
  } catch {
    saved = "dark";
  }
  applyTheme(saved);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function setMobileMenu(open) {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      setMobileMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMobileMenu(false);
      menuToggle.focus();
    }
  });
}

function matchesLang(repoLang, filterLang) {
  if (filterLang === "all") return true;
  if (filterLang === "other") {
    return !["Python", "TypeScript", "JavaScript"].includes(repoLang);
  }
  return repoLang === filterLang;
}

function renderRepos() {
  if (!repoListEl || !repoStatusEl || !repoEmptyEl) return;

  if (state.loading) {
    repoStatusEl.textContent = "Memuat daftar repositori dari GitHub...";
    repoListEl.innerHTML = "";
    repoEmptyEl.hidden = true;
    return;
  }

  const q = state.query.trim().toLowerCase();
  const filtered = state.repos.filter((repo) => {
    const langOk = matchesLang(repo.language, state.lang);
    const textOk =
      !q ||
      repo.name.toLowerCase().includes(q) ||
      (repo.description && repo.description.toLowerCase().includes(q));
    return langOk && textOk;
  });

  repoStatusEl.textContent = `Menampilkan ${filtered.length} dari ${state.repos.length} repositori.`;
  repoListEl.innerHTML = "";

  if (filtered.length === 0) {
    repoEmptyEl.hidden = false;
    return;
  }

  repoEmptyEl.hidden = true;

  const fragment = document.createDocumentFragment();
  filtered.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "repo-card";

    const top = document.createElement("div");
    top.className = "repo-card-top";

    const title = document.createElement("h3");
    title.className = "repo-name";

    const link = document.createElement("a");
    link.href = repo.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    title.appendChild(link);

    const langTag = document.createElement("span");
    langTag.className = "tag-lang";
    langTag.textContent = repo.language || "Lainnya";

    top.appendChild(title);
    top.appendChild(langTag);

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description || "Tidak ada deskripsi tambahan pada repositori ini.";

    const foot = document.createElement("div");
    foot.className = "repo-foot";

    const dateSpan = document.createElement("span");
    dateSpan.textContent = `Pembaruan: ${repo.updatedAt}`;

    const openLink = document.createElement("a");
    openLink.href = repo.url;
    openLink.target = "_blank";
    openLink.rel = "noopener noreferrer";
    openLink.className = "inline-link";
    openLink.textContent = "Buka repo";

    foot.appendChild(dateSpan);
    foot.appendChild(openLink);

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(foot);
    fragment.appendChild(card);
  });

  repoListEl.appendChild(fragment);
}

function selectFilterTab(targetBtn, moveFocus = false) {
  filterButtons.forEach((item) => {
    const isSelected = item === targetBtn;
    item.classList.toggle("is-active", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
    item.setAttribute("tabindex", isSelected ? "0" : "-1");
  });
  state.lang = targetBtn.dataset.lang || "all";
  if (moveFocus) {
    targetBtn.focus();
  }
  renderRepos();
}

filterButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    selectFilterTab(btn);
  });

  btn.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % filterButtons.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + filterButtons.length) % filterButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = filterButtons.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      selectFilterTab(filterButtons[nextIndex], true);
    }
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderRepos();
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    state.query = "";
    if (searchInput) searchInput.value = "";
    const allBtn = filterButtons.find((item) => item.dataset.lang === "all");
    if (allBtn) {
      selectFilterTab(allBtn);
    } else {
      state.lang = "all";
      renderRepos();
    }
  });
}

async function fetchLatestRepos() {
  if (!refreshBtn || !repoErrorEl) return;
  state.loading = true;
  repoErrorEl.hidden = true;
  refreshBtn.disabled = true;
  renderRepos();

  try {
    const response = await fetch(
      "https://api.github.com/users/rohmats/repos?sort=updated&per_page=20",
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!response.ok) {
      throw new Error(`Status HTTP ${response.status}`);
    }
    const data = await response.json();
    const mapped = data
      .filter((item) => item.name !== "rohmats.github.io" && item.name !== "rohmats")
      .map((item) => ({
        name: item.name,
        description: item.description || "",
        language: item.language || "Lainnya",
        updatedAt: (item.updated_at || "").slice(0, 10),
        url: item.html_url
      }));

    if (mapped.length > 0) {
      state.repos = mapped;
    }
  } catch (err) {
    if (repoErrorDetailEl) {
      repoErrorDetailEl.textContent = `Gagal terhubung ke GitHub API (${err.message}). Menampilkan salinan daftar repositori yang tersimpan.`;
    }
    repoErrorEl.hidden = false;
  } finally {
    state.loading = false;
    refreshBtn.disabled = false;
    renderRepos();
  }
}

if (refreshBtn) {
  refreshBtn.addEventListener("click", fetchLatestRepos);
}

if (retryBtn) {
  retryBtn.addEventListener("click", fetchLatestRepos);
}

initTheme();
renderRepos();
