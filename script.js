const categories = [
  // Fanlar (12)
  { id: "geography", name: "Geografiya", group: "science", topic: "Davlatlar, poytaxtlar, xarita va tabiiy mo‘jizalar" },
  { id: "literature", name: "Ona tili va adabiyot", group: "science", topic: "Imlo qoidalari, so‘z boyligi, shoir va yozuvchilar" },
  { id: "history", name: "Tarix", group: "science", topic: "Muhim voqealar, sivilizatsiyalar va buyuk shaxslar" },
  { id: "math", name: "Matematika", group: "science", topic: "Hisob-kitob, sonlar va mantiqiy masalalar" },
  { id: "physics", name: "Fizika", group: "science", topic: "Kuch, harakat, energiya va tabiat qonunlari" },
  { id: "chemistry", name: "Kimyo", group: "science", topic: "Kimyoviy elementlar, reaksiyalar va moddalar" },
  { id: "biology", name: "Biologiya", group: "science", topic: "Tirik organizmlar, hujayra va inson tanasi" },
  { id: "zoology", name: "Zoologiya", group: "science", topic: "Hayvonot dunyosi, turlar va yashash muhiti" },
  { id: "informatics", name: "Informatika", group: "science", topic: "Algoritmlar, sanoq sistemalari va kompyuter asoslari" },
  { id: "astronomy", name: "Astronomiya", group: "science", topic: "Sayyoralar, yulduzlar, galaktikalar va koinot" },
  { id: "art", name: "San’at va madaniyat", group: "science", topic: "Rangtasvir, haykaltaroshlik, me’morchilik va madaniyat" },
  { id: "languages", name: "Chet tillari (Ingliz tili)", group: "science", topic: "So‘z boyligi, grammatika, iboralar va tarjima" },

  // Qiziqarli va Zukkolik (12)
  { id: "brands", name: "Brendlar", group: "fun", topic: "Mashhur brendlar, mahsulotlar va kompaniyalar" },
  { id: "flags", name: "Bayroqlar", group: "fun", topic: "Davlat bayroqlari, ranglar va ramziy belgilar" },
  { id: "logos", name: "Logolar", group: "fun", topic: "Mashhur timsollar, belgilar va uslublar" },
  { id: "cartoons", name: "Multfilmlar", group: "fun", topic: "Sevimli multfilmlar va unutilmas qahramonlar" },
  { id: "anime", name: "Animelar", group: "fun", topic: "Mashhur anime seriallar, olamlar va obrazlar" },
  { id: "movies", name: "Kinolar", group: "fun", topic: "Jahon kinosi, rejissyorlar va mashhur sahnalar" },
  { id: "sports", name: "Sport", group: "fun", topic: "Futbol, olimpiada, chempionatlar va sportchilar" },
  { id: "games", name: "O‘yinlar (Games)", group: "fun", topic: "Videoo‘yinlar, qahramonlar va o‘yin olamlari" },
  { id: "music", name: "Musiqa", group: "fun", topic: "Mashhur qo‘shiqlar, bastakorlar va janrlar" },
  { id: "books_comics", name: "Kitoblar va komikslar", group: "fun", topic: "Mashhur asarlar, mualliflar va komiks olami" },
  { id: "tech_it", name: "Texnologiya va IT", group: "fun", topic: "Gadjetlar, sun’iy intellekt, dasturlash va internet" },
  { id: "general_smart", name: "Umumiy bilim va Zukkolik", group: "fun", topic: "Mantiqiy savollar, rekordlar, ixtirolar va qiziqarli faktlar" }
];

const spawnGlyphs = ["?", "🧭", "📘", "💡", "🏆", "⭐", "🚀", "🌍", "🎮", "✦"];

const homeScreen = document.getElementById("homeScreen");
const categoryScreen = document.getElementById("categoryScreen");
const vipStickers = document.getElementById("vipStickers");
const startBtn = document.getElementById("startBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const categoryGrid = document.getElementById("categoryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const mixBtn = document.getElementById("mixBtn");

const langBtn = document.getElementById("langBtn");
const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");
const soundPopover = document.getElementById("soundPopover");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const muteToggleBtn = document.getElementById("muteToggleBtn");

let activeGroup = "all";
let selectedStatus = null;
let isLaunching = false;

let isMuted = false;
let lastVolume = Number(volumeSlider.value) || 80;

function triggerPulse(el) {
  el.classList.remove("chip-pulse");
  void el.offsetWidth;
  el.classList.add("chip-pulse");
}

function syncSoundUI() {
  const currentVol = isMuted ? 0 : Number(volumeSlider.value);
  volumeValue.textContent = `${currentVol}%`;

  if (isMuted || currentVol === 0) {
    soundIcon.textContent = "🔇";
    muteToggleBtn.textContent = "Yoqish";
    muteToggleBtn.classList.add("muted");
  } else {
    soundIcon.textContent = currentVol < 45 ? "🔉" : "🔊";
    muteToggleBtn.textContent = "O‘chirish";
    muteToggleBtn.classList.remove("muted");
  }
}

langBtn.addEventListener("click", () => {
  triggerPulse(langBtn);
});

soundBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  triggerPulse(soundBtn);
  const willOpen = soundPopover.classList.contains("hidden");
  soundPopover.classList.toggle("hidden", !willOpen);
  soundBtn.setAttribute("aria-expanded", String(willOpen));
});

soundPopover.addEventListener("click", (event) => {
  event.stopPropagation();
});

volumeSlider.addEventListener("input", () => {
  const val = Number(volumeSlider.value);
  if (val > 0) {
    lastVolume = val;
    isMuted = false;
  } else {
    isMuted = true;
  }
  syncSoundUI();
});

muteToggleBtn.addEventListener("click", () => {
  if (isMuted) {
    isMuted = false;
    const restored = lastVolume > 0 ? lastVolume : 80;
    volumeSlider.value = String(restored);
  } else {
    if (Number(volumeSlider.value) > 0) {
      lastVolume = Number(volumeSlider.value);
    }
    isMuted = true;
    volumeSlider.value = "0";
  }
  syncSoundUI();
});

document.addEventListener("click", () => {
  if (!soundPopover.classList.contains("hidden")) {
    soundPopover.classList.add("hidden");
    soundBtn.setAttribute("aria-expanded", "false");
  }
});

syncSoundUI();

function ensureStatusElement() {
  if (selectedStatus) return selectedStatus;
  const el = document.createElement("p");
  el.className = "selected-status";
  el.style.color = "#67e8f9";
  el.style.fontSize = "0.9rem";
  el.style.fontWeight = "600";
  el.style.minHeight = "20px";
  categoryScreen.appendChild(el);
  selectedStatus = el;
  return el;
}

function showScreen(target) {
  [homeScreen, categoryScreen].forEach((sec) => sec.classList.add("hidden"));
  target.classList.remove("hidden");
}

function spawnMiniStickers(originX, originY, baseGlyph) {
  const isCompact = window.innerWidth <= 760;
  const step = isCompact ? 50 : 88;
  const diag = isCompact ? 38 : 68;

  const directions = [
    { dx: 0, dy: -step, rot: "-10deg" },
    { dx: 0, dy: step, rot: "10deg" },
    { dx: -step, dy: -10, rot: "-18deg" },
    { dx: step, dy: 10, rot: "18deg" },
    { dx: -diag, dy: diag, rot: "-14deg" },
    { dx: diag, dy: -diag, rot: "14deg" }
  ];

  const existing = document.querySelectorAll(".spawned-sticker");
  if (existing.length > 36) {
    for (let i = 0; i < existing.length - 36; i += 1) {
      existing[i].remove();
    }
  }

  directions.forEach((dir, idx) => {
    const mini = document.createElement("span");
    mini.className = "spawned-sticker";
    mini.textContent =
      idx % 2 === 0
        ? baseGlyph
        : spawnGlyphs[Math.floor(Math.random() * spawnGlyphs.length)];
    mini.style.left = `${originX}px`;
    mini.style.top = `${originY}px`;
    mini.style.setProperty("--dx", `${dir.dx}px`);
    mini.style.setProperty("--dy", `${dir.dy}px`);
    mini.style.setProperty("--rot", dir.rot);

    document.body.appendChild(mini);

    requestAnimationFrame(() => {
      mini.classList.add("active");
    });

    setTimeout(() => {
      mini.classList.add("fade-out");
    }, 900);

    setTimeout(() => {
      mini.remove();
    }, 1800);
  });
}

vipStickers.addEventListener("click", (event) => {
  const sticker = event.target.closest(".sticker");
  if (!sticker || isLaunching) return;

  sticker.classList.remove("pop-hit");
  void sticker.offsetWidth;
  sticker.classList.add("pop-hit");

  const rect = sticker.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const glyph = sticker.dataset.glyph || sticker.textContent.trim();

  spawnMiniStickers(centerX, centerY, glyph);
});

function renderCategories() {
  const filtered =
    activeGroup === "all"
      ? categories
      : categories.filter((item) => item.group === activeGroup);

  categoryGrid.innerHTML = filtered
    .map(
      (cat) => `
      <button type="button" class="cat-card" data-id="${cat.id}">
        <span class="cat-name">${cat.name}</span>
        <span class="cat-topic">${cat.topic}</span>
      </button>
    `
    )
    .join("");
}

startBtn.addEventListener("click", () => {
  if (isLaunching) return;
  isLaunching = true;
  document.body.classList.add("launching");

  setTimeout(() => {
    showScreen(categoryScreen);
    renderCategories();
    ensureStatusElement().textContent = "";
    document.body.classList.remove("launching");
    isLaunching = false;
  }, 440);
});

backHomeBtn.addEventListener("click", () => {
  showScreen(homeScreen);
  if (selectedStatus) selectedStatus.textContent = "";
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeGroup = btn.dataset.group;
    renderCategories();
  });
});

categoryGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".cat-card");
  if (!card) return;
  const chosen = categories.find((item) => item.id === card.dataset.id);
  if (!chosen) return;
  ensureStatusElement().textContent = `Tanlandi: ${chosen.name}`;
});

mixBtn.addEventListener("click", () => {
  ensureStatusElement().textContent = "Tanlandi: Aralash (Mix) rejim";
});