// ===== GANTI DATA KAMU DI SINI =====
const profile = {
  name: "Dhafin Riansyah",
  roles: ["Web Developer", "Gamer", "Student"],
  bio: "Main game wkwkkwkwkw.",
  photo: "", // contoh: "foto.jpg" (kosongkan untuk pakai inisial)
  email: "dhafinriansyah@gmail.com",
  phone: "ask from email",
  location: "Indonesia",
  socials: [
    { label: "GitHub", url: "https://github.com/DhafinRiansyah" },
    { label: "LinkedIn", url: "-" },
    {
      label: "Instagram",
      url: "https://www.instagram.com/dhafinriansyah?evlk=aWltOTFzY2dpeDgx",
    },
  ],
};

// Daftar game. Kalau url kosong, tombolnya jadi "Salin username"
const games = [
  {
    title: "Steam",
    username: "dhafinriansyah",
    photo: "foto/steam_profile.png",
    url: "https://steamcommunity.com/id/dhafinriansyah/",
  },
  {
    title: "Roblox",
    username: "@Growganothdevil",
    photo: "foto/roblox_profile.png",
    url: "https://www.roblox.com/share?code=fadcc039d3e5684d98b76598c8cb8156&type=Profile&source=ProfileShare&stamp=1796351073037",
  },
  {
    title: "Mobile Legends",
    username: "Lazy_Corpse",
    photo: "foto/mobile_legendprofil.jpeg",
    url: "",
  },
  {
    title: "Delta Force",
    username: "Lazy_Corpse",
    photo: "foto/deltaforce_png.jpeg",
    url: "",
  },
  {
    title: "Discord",
    username: "dhafin7274",
    photo: "foto/profile_discord.png",
    url: "",
  },
];
// ===================================

const $ = (id) => document.getElementById(id);

// Isi kartu
document.title = `${profile.name} | Kartu Nama`;
$("name").textContent = profile.name;
$("bio").textContent = profile.bio;
$("location").textContent = profile.location;
$("email").textContent = profile.email;
$("email").href = `mailto:${profile.email}`;
$("phone").textContent = profile.phone;
// Link telepon hanya dipasang kalau isinya memang nomor
if (/\d/.test(profile.phone)) {
  $("phone").href = `tel:${profile.phone.replace(/\s/g, "")}`;
}

if (profile.photo) {
  const img = document.createElement("img");
  img.src = profile.photo;
  img.alt = profile.name;
  $("avatar").append(img);
} else {
  $("avatar").textContent = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

profile.socials.forEach(({ label, url }) => {
  if (!url.startsWith("http")) return; // link kosong atau "-" tidak ditampilkan
  const a = document.createElement("a");
  a.textContent = label;
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  $("socials").append(a);
});

// Efek mengetik
let role = 0,
  char = 0,
  deleting = false;
function type() {
  const text = profile.roles[role];
  char += deleting ? -1 : 1;
  $("typing").textContent = text.slice(0, char);
  let delay = deleting ? 50 : 100;
  if (!deleting && char === text.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && char === 0) {
    deleting = false;
    role = (role + 1) % profile.roles.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
type();

// Balik kartu
function flip() {
  const flipped = $("card").classList.toggle("flipped");
  $("front").inert = flipped;
  $("back").inert = !flipped;
}
$("scene").addEventListener("click", (e) => {
  // Link dan tombol aksi tidak ikut membalik kartu
  if (e.target.closest("a, button:not(.flip-btn)")) return;
  flip();
});

// Efek miring 3D mengikuti mouse
$("scene").addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const r = $("scene").getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  $("tilt").style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
});
$("scene").addEventListener(
  "pointerleave",
  () => ($("tilt").style.transform = ""),
);

// Notifikasi
let toastTimer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2000);
}

async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast("Gagal menyalin");
  }
}

$("copyBtn").addEventListener("click", () =>
  copy(profile.email, "Email disalin"),
);

// Unduh kontak (.vcf)
$("saveBtn").addEventListener("click", () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${profile.name};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.roles[0]}`,
    `EMAIL:${profile.email}`,
    ...(/\d/.test(profile.phone) ? [`TEL:${profile.phone}`] : []),
    "END:VCARD",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "kontak.vcf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Kontak diunduh");
});

$("shareBtn").addEventListener("click", async () => {
  if (!navigator.share) return copy(location.href, "Link disalin");
  try {
    await navigator.share({ title: document.title, url: location.href });
  } catch {
    // pengguna membatalkan
  }
});

// Mode gelap / terang
function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  $("themeBtn").textContent = light ? "🌙" : "☀️";
  $("themeBtn").setAttribute(
    "aria-label",
    light ? "Mode gelap" : "Mode terang",
  );
}
let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {}
setTheme(saved === "light");
$("themeBtn").addEventListener("click", () => {
  const light = !document.documentElement.classList.contains("light");
  setTheme(light);
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {}
});

// ===== Slider Game I Play =====
const slider = $("slider");

function gameCard({ title, username, photo, url }) {
  const card = document.createElement("article");
  card.className = "game";
  const img = document.createElement("img");
  img.src = photo;
  img.alt = `Profil ${title}`;
  const h3 = document.createElement("h3");
  h3.textContent = title;
  const p = document.createElement("p");
  p.textContent = username;
  const action = document.createElement(url ? "a" : "button");
  action.className = "btn";
  action.draggable = false;
  if (url) {
    action.textContent = "Lihat profil";
    action.href = url;
    action.target = "_blank";
    action.rel = "noopener";
  } else {
    action.textContent = "Salin username";
    action.type = "button";
    action.addEventListener("click", () => copy(username, "Username disalin"));
  }
  card.append(img, h3, p, action);
  return card;
}

// Kartu digandakan supaya bisa berputar terus tanpa ujung
const originals = games.map(gameCard);
const clones = games.map(gameCard);
clones.forEach((c) => {
  c.setAttribute("aria-hidden", "true");
  c.querySelector(".btn").tabIndex = -1;
});
slider.append(...originals, ...clones);

const loopWidth = () => clones[0].offsetLeft - originals[0].offsetLeft;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPEED = 30; // piksel per detik
let position = 0,
  lastTime = 0,
  pausedUntil = 0,
  hovering = false,
  drag = null,
  dragged = false;

const pause = () => (pausedUntil = performance.now() + 2000);

function autoSlide(time) {
  const step = Math.min(time - lastTime, 50) / 1000;
  lastTime = time;
  const busy =
    hovering ||
    drag ||
    time < pausedUntil ||
    slider.contains(document.activeElement);
  if (busy || reduceMotion) {
    position = slider.scrollLeft;
  } else {
    position = (position + SPEED * step) % loopWidth();
    slider.scrollLeft = position;
  }
  requestAnimationFrame(autoSlide);
}
requestAnimationFrame(autoSlide);

slider.addEventListener(
  "pointerenter",
  (e) => e.pointerType === "mouse" && (hovering = true),
);
slider.addEventListener("pointerleave", () => (hovering = false));
["touchstart", "touchmove", "wheel", "scroll"].forEach((name) =>
  slider.addEventListener(
    name,
    () => {
      if (name !== "scroll") pause();
      else if (slider.scrollLeft >= loopWidth()) {
        slider.scrollLeft -= loopWidth();
        if (drag) drag.left -= loopWidth();
      }
    },
    { passive: true },
  ),
);

// Geser pakai mouse (di HP sudah otomatis bisa swipe)
slider.addEventListener("pointerdown", (e) => {
  dragged = false;
  if (slider.scrollLeft < 1) slider.scrollLeft += loopWidth();
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  drag = { x: e.clientX, left: slider.scrollLeft };
});
window.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const move = e.clientX - drag.x;
  if (Math.abs(move) > 5) {
    dragged = true;
    slider.classList.add("dragging");
  }
  let left = drag.left - move;
  if (left < 0) {
    drag.left += loopWidth();
    left += loopWidth();
  }
  slider.scrollLeft = left;
});
window.addEventListener("pointerup", () => {
  if (drag) pause();
  drag = null;
  slider.classList.remove("dragging");
});
// Setelah menggeser, jangan sampai tombol atau link ikut terklik
slider.addEventListener(
  "click",
  (e) => {
    if (!dragged) return;
    e.preventDefault();
    e.stopPropagation();
    dragged = false;
  },
  true,
);

// ===== Hiasan: ikon melayang di kiri dan kanan =====
const decor = $("decor");
// [ikon, posisi x (%), posisi y (%), ukuran (rem), durasi (detik)]
[
  ["🎮", 8, 14, 3.2, 4],
  ["👾", 18, 40, 2.4, 5],
  ["🕹️", 7, 66, 2.8, 4.5],
  ["⚔️", 20, 86, 2.2, 5.5],
  ["🏆", 82, 18, 2.6, 5],
  ["🎧", 91, 42, 3, 4.2],
  ["🎯", 80, 68, 2.4, 5.8],
  ["🔫", 90, 86, 2.6, 4.8],
].forEach(([icon, x, y, size, time]) => {
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = icon;
  el.style.cssText = `left:${x}%;top:${y}%;--size:${size}rem;--time:${time}s`;
  decor.append(el);
});

// Cahaya dan partikel mengikuti mouse
let lastSpark = 0;
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  decor.style.setProperty("--x", `${e.clientX}px`);
  decor.style.setProperty("--y", `${e.clientY}px`);
  if (reduceMotion || e.timeStamp - lastSpark < 50) return;
  lastSpark = e.timeStamp;
  const spark = document.createElement("i");
  spark.className = "spark";
  spark.style.left = `${e.clientX}px`;
  spark.style.top = `${e.clientY}px`;
  document.body.append(spark);
  setTimeout(() => spark.remove(), 700);
});

// ===== Musik =====
const music = $("music");
music.volume = 0.4;

function updateMusicButton() {
  const playing = !music.paused;
  $("player").classList.toggle("playing", playing);
  $("musicIcon").textContent = playing ? "❚❚" : "▶";
  $("musicBtn").setAttribute(
    "aria-label",
    playing ? "Jeda musik" : "Putar musik",
  );
}
music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);
$("musicBtn").addEventListener("click", async () => {
  if (!music.paused) return music.pause();
  try {
    await music.play();
  } catch {
    toast("Musik gagal diputar");
  }
});

// Bar progres: bergerak mengikuti lagu, bisa diklik atau digeser
function showProgress(percent) {
  $("progress").value = percent;
  $("progress").style.setProperty("--done", `${percent}%`);
}
music.addEventListener("timeupdate", () => {
  if (music.duration) showProgress((music.currentTime / music.duration) * 100);
});
music.addEventListener("loadedmetadata", () => {
  // Kalau bar sudah digeser sebelum lagu dimuat, mulai dari posisi itu
  music.currentTime = ($("progress").value / 100) * music.duration;
});
$("progress").addEventListener("input", () => {
  const percent = Number($("progress").value);
  showProgress(percent);
  if (music.duration) music.currentTime = (percent / 100) * music.duration;
});
