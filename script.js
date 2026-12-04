// ===== GANTI DATA KAMU DI SINI =====
const profile = {
  name: "Nama Kamu",
  roles: ["Web Developer", "UI Designer", "Content Creator"],
  bio: "Suka membuat website yang simpel, cepat, dan enak dipakai.",
  photo: "", // contoh: "foto.jpg" (kosongkan untuk pakai inisial)
  email: "nama@example.com",
  phone: "+62 800 0000 0000",
  location: "Indonesia",
  socials: [
    { label: "GitHub", url: "https://github.com/username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/username" },
    { label: "Instagram", url: "https://instagram.com/username" }
  ]
};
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
$("phone").href = `tel:${profile.phone.replace(/\s/g, "")}`;

if (profile.photo) {
  const img = document.createElement("img");
  img.src = profile.photo;
  img.alt = profile.name;
  $("avatar").append(img);
} else {
  $("avatar").textContent = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

profile.socials.forEach(({ label, url }) => {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  $("socials").append(a);
});

// Efek mengetik
let role = 0, char = 0, deleting = false;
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
$("scene").addEventListener("pointerleave", () => ($("tilt").style.transform = ""));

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

$("copyBtn").addEventListener("click", () => copy(profile.email, "Email disalin"));

// Unduh kontak (.vcf)
$("saveBtn").addEventListener("click", () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${profile.name};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.roles[0]}`,
    `EMAIL:${profile.email}`,
    `TEL:${profile.phone}`,
    "END:VCARD"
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
  $("themeBtn").textContent = light ? "Mode gelap" : "Mode terang";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved === "light");
$("themeBtn").addEventListener("click", () => {
  const light = !document.documentElement.classList.contains("light");
  setTheme(light);
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
});
