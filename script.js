// ==========================================================================
// 1. PUSAT DATA PORTOFOLIO (Cukup ubah bagian ini untuk mengedit isi web)
// ==========================================================================

const roles = [
  "Web Developer",
  "Machine Learning"
];

const skillsData = [
  { name: "PHP (Laravel) & Web Backend", level: 85, category: "backend" },
  { name: "MySQL Database", level: 85, category: "backend" },
  { name: "Python & Web Framework (Flask / Django)", level: 85, category: "backend" },
  { name: "Python (NLP & Machine Learning)", level: 80, category: "Machine Learning" },
  { name: "IndoBERT / Hugging Face Transformers", level: 75, category: "Machine Learning" },
  { name: "XGBoost & Scikit-learn", level: 75, category: "Machine Learning" },
  { name: "HTML5 & CSS3", level: 85, category: "web" },
  { name: "JavaScript (ES6+)", level: 80, category: "web" },
  { name: "Tailwind CSS / Bootstrap", level: 80, category: "web" },
  { name: "Git & GitHub", level: 75, category: "tools" },
];

const projectsData = [
  {
    title: "Cafe Quality Control",
    tag: "Web Application",
    description: "Aplikasi demo awal pengelolaan dan pemantauan standar kualitas operasional kafe berbasis web dengan dashboard modern.",
    tech: ["Python", "Django", "Django-unfold", "SQLite"],
    link: "https://github.com/dep1220?tab=repositories"
  },
  {
    title: "Sistem Deteksi Indikasi Stres Multimodal Berbasis Web",
    tag: "AI & Web Application",
    description: "Aplikasi web untuk mendeteksi indikasi stres secara otomatis dengan menggabungkan analisis ekspresi wajah dan analisis teks menggunakan model IndoBERT serta klasifikasi XGBoost.",
    tech: ["Python", "IndoBERT", "XGBoost", "HTML5/CSS3", "JavaScript"],
    link: "https://github.com/dep1220?tab=repositories"
  },
  {
    title: "Sistem Informasi BKPSDM Kabupaten Katingan",
    tag: "Web Application",
    description: "Pengembangan aplikasi web untuk mendukung layanan dan pengelolaan data kepegawaian pada Badan Kepegawaian dan Pengembangan Sumber Daya Manusia (BKPSDM) Kabupaten Katingan.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    link: "https://bkpsdm.katingankab.go.id"
  },
  {
    title: "Sistem Informasi BPBD Kabupaten Katingan",
    tag: "Web Application",
    description: "Aplikasi berbasis web untuk mendukung pencatatan, informasi, dan pelaporan operasional pada Badan Penanggulangan Bencana Daerah (BPBD) Kabupaten Katingan.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    link: "https://github.com/dep1220/BPBD-Katingan"
  }
];


// ==========================================================================
// 2. EFEK MENGETIK OTOMATIS (Typing Effect)
// ==========================================================================
const typingElement = document.getElementById("typingText");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typingElement.textContent = current.substring(0, charIndex);

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800; // Jeda saat kata selesai diketik
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }
  setTimeout(typeEffect, speed);
}


// ==========================================================================
// 3. RENDER SKILL & FILTER KATEGORI (Menggunakan Class Tailwind)
// ==========================================================================
const skillsContainer = document.getElementById("skillsContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderSkills(category = "all") {
  const filtered = skillsData.filter(
    (s) => category === "all" || s.category === category
  );

  skillsContainer.innerHTML = filtered
    .map(
      (skill) => `
      <div class="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div class="flex justify-between text-sm font-bold mb-2">
          <span>${skill.name}</span>
          <span class="text-blue-600 dark:text-blue-400">${skill.level}%</span>
        </div>
        <div class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div class="h-full bg-blue-600 rounded-full" style="width: ${skill.level}%"></div>
        </div>
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Reset warna semua tombol filter
    filterButtons.forEach((b) => {
      b.className = "filter-btn px-4 py-1.5 rounded-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-600 transition";
    });
    // Beri warna biru pada tombol yang aktif
    btn.className = "filter-btn px-4 py-1.5 rounded-full text-xs font-bold bg-blue-600 text-white transition";

    renderSkills(btn.dataset.category);
  });
});


// ==========================================================================
// 4. MEMUAT & RENDER PROYEK DARI FILE PROJECTS.JSON
// ==========================================================================
const projectsContainer = document.getElementById("projectsContainer");
const projectsCount = document.getElementById("projectsCount");

function renderProjectCards(list) {
  if (!projectsContainer) return;

  const limitAttr = projectsContainer.dataset.limit;
  const displayedList = limitAttr === "3" ? list.slice(0, 3) : list;

  projectsContainer.innerHTML = displayedList
    .map((p) => {
      const techList = Array.isArray(p.tech)
        ? p.tech
        : typeof p.tech === "string"
        ? p.tech.split(",").map((s) => s.trim()).filter(Boolean)
        : [];

      return `
      <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 mb-3">
            ${p.tag || "Project"}
          </span>
          <h3 class="text-lg font-bold mb-2">${p.title}</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">${p.description}</p>
        </div>
        <div>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${techList.map((t) => `<span class="px-2 py-0.5 text-xs font-semibold rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${t}</span>`).join("")}
          </div>
          <a href="${p.link || "#"}" target="_blank" rel="noopener noreferrer" class="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
            Lihat Detail &rarr;
          </a>
        </div>
      </div>
    `;
    })
    .join("");
}

async function loadProjects() {
  if (!projectsContainer) return;

  try {
    const res = await fetch("./projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const finalData = Array.isArray(data) && data.length > 0 ? data : projectsData;

    renderProjectCards(finalData);
    if (projectsCount) {
      projectsCount.textContent = `Menampilkan seluruh proyek (${finalData.length} proyek).`;
    }
  } catch (err) {
    renderProjectCards(projectsData);
    if (projectsCount) {
      projectsCount.textContent = `Menampilkan seluruh proyek (${projectsData.length} proyek).`;
    }
  }
}


// ==========================================================================
// 5. FITUR DARK MODE (TERSIMPAN ANTAR HALAMAN) & MENU HP
// ==========================================================================
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "☀️";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}


// ==========================================================================
// 6. FORM KONTAK KE WHATSAPP (AKTIF DI INDEX.HTML)
// ==========================================================================
const NOMOR_WA_KAMU = "6281351239506";
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const msg = document.getElementById("senderMessage").value.trim();
    const url = `https://wa.me/${NOMOR_WA_KAMU}?text=Halo Depro, saya *${name}*.%0A%0A${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  });
}


// ==========================================================================
// 7. INISIALISASI SAAT HALAMAN DIMUAT
// ==========================================================================
const yearEl = document.getElementById("currentYear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
if (typingElement) typeEffect();
if (skillsContainer) renderSkills();
loadProjects();
