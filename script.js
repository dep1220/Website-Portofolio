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
    title: "Sistem Deteksi Indikasi Stres Multimodal Berbasis Web",
    tag: "AI & Web Application",
    description: "Aplikasi web untuk mendeteksi indikasi stres secara otomatis dengan menggabungkan analisis ekspresi wajah dan analisis teks menggunakan model IndoBERT serta klasifikasi XGBoost.",
    tech: ["Python", "IndoBERT", "XGBoost", "HTML5/CSS3", "JavaScript"], // Tambahkan framework web & library deteksi wajah yang dipakai
    link: "https://github.com/dep1220?tab=repositories"
  },
  {
    title: "Sistem Informasi BKPSDM Kabupaten Katingan",
    tag: "Web Application",
    description: "Pengembangan aplikasi web untuk mendukung layanan dan pengelolaan data kepegawaian pada Badan Kepegawaian dan Pengembangan Sumber Daya Manusia (BKPSDM) Kabupaten Katingan.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"], // Sesuaikan dengan tech stack asli di repo
    link: "https://bkpsdm.katingankab.go.id"
  },
  {
    title: "Sistem Informasi BPBD Kabupaten Katingan",
    tag: "Web Application",
    description: "Aplikasi berbasis web untuk mendukung pencatatan, informasi, dan pelaporan operasional pada Badan Penanggulangan Bencana Daerah (BPBD) Kabupaten Katingan.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"], // Sesuaikan dengan tech stack asli di repo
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
// 4. KONEKSI DATABASE SUPABASE & RENDER PROYEK ONLINE
// ==========================================================================
const SUPABASE_URL = "https://aganhndbucbzenyjalqi.supabase.co";
const SUPABASE_KEY = "sb_publishable_iYE3xUJMji2oTWHgf-Tccw_PKFFGrUu";
const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const projectsContainer = document.getElementById("projectsContainer");
const projectsCount = document.getElementById("projectsCount");

function renderProjectCards(list) {
  if (!projectsContainer) return;

  const limitAttr = projectsContainer.dataset.limit;
  const isAllPage = limitAttr === "all";
  const displayedList = limitAttr === "3" ? list.slice(0, 3) : list;

  projectsContainer.innerHTML = displayedList
    .map((p) => {
      const techList = Array.isArray(p.tech)
        ? p.tech
        : typeof p.tech === "string"
        ? p.tech.split(",").map((s) => s.trim()).filter(Boolean)
        : [];

      return `
      <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition relative group">
        <div>
          <div class="flex justify-between items-start gap-2 mb-3">
            <span class="inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              ${p.tag || "Project"}
            </span>
            ${
              isAllPage && p.id
                ? `<button onclick="deleteProject(${p.id})" title="Hapus Proyek (Admin)" class="opacity-0 group-hover:opacity-100 text-xs text-slate-400 hover:text-red-500 transition">🗑️</button>`
                : ""
            }
          </div>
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

// Mengambil daftar proyek dari Supabase (urutan terbaru di atas)
async function loadProjects() {
  if (!projectsContainer) return;

  try {
    if (!supabaseClient) throw new Error("SDK Supabase belum termuat");

    const { data, error } = await supabaseClient
      .from("projects")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw error;

    const finalData = data && data.length > 0 ? data : projectsData;
    renderProjectCards(finalData);

    if (projectsCount) {
      projectsCount.textContent = `Menampilkan seluruh proyek (${finalData.length} proyek).`;
    }
  } catch (err) {
    console.error("Gagal memuat dari Supabase, memakai data lokal:", err);
    renderProjectCards(projectsData);
    if (projectsCount) {
      projectsCount.textContent = `Mode offline/lokal (${projectsData.length} proyek) — ${err.message || "Cek koneksi"}`;
    }
  }
}

// ==========================================================================
// 4B. MODAL FORM TAMBAH & HAPUS PROYEK (AKTIF DI HALAMAN PROJECTS.HTML)
// ==========================================================================
const projectModal = document.getElementById("projectModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const addProjectForm = document.getElementById("addProjectForm");
const projStatus = document.getElementById("projStatus");

if (openModalBtn && projectModal && closeModalBtn && addProjectForm) {
  openModalBtn.addEventListener("click", () => {
    projectModal.classList.remove("hidden");
    projectModal.classList.add("flex");
  });

  closeModalBtn.addEventListener("click", () => {
    projectModal.classList.add("hidden");
    projectModal.classList.remove("flex");
    projStatus.classList.add("hidden");
  });

  addProjectForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById("saveProjBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Menyimpan...";
    projStatus.classList.remove("hidden");
    projStatus.className = "text-xs font-semibold text-center text-blue-600";
    projStatus.textContent = "Mengirim data ke Supabase...";

    const payload = {
      p_pin: document.getElementById("projPin").value,
      p_title: document.getElementById("projTitle").value.trim(),
      p_tag: document.getElementById("projTag").value.trim(),
      p_description: document.getElementById("projDesc").value.trim(),
      p_tech: document
        .getElementById("projTech")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      p_link: document.getElementById("projLink").value.trim()
    };

    try {
      const { error } = await supabaseClient.rpc("add_project_with_pin", payload);
      if (error) throw error;

      projStatus.className = "text-xs font-semibold text-center text-green-600";
      projStatus.textContent = "✅ Proyek berhasil ditambahkan!";
      addProjectForm.reset();
      await loadProjects();
      setTimeout(() => closeModalBtn.click(), 900);
    } catch (err) {
      projStatus.className = "text-xs font-semibold text-center text-red-500";
      projStatus.textContent = `❌ ${err.message || "PIN salah atau gagal menyimpan"}`;
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Simpan ke Database";
    }
  });
}

async function deleteProject(id) {
  const pin = prompt("Masukkan PIN Admin untuk menghapus proyek ini:");
  if (!pin || !supabaseClient) return;

  try {
    const { error } = await supabaseClient.rpc("delete_project_with_pin", {
      p_pin: pin,
      p_id: id
    });
    if (error) throw error;
    await loadProjects();
  } catch (err) {
    alert(`Gagal menghapus: ${err.message}`);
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
