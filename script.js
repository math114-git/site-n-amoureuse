
// Personnalise ce fichier avant de publier le site.
const CONFIG = {
  // Date : 6 décembre 2026 à 22 h 22.
  targetDate: "2026-12-06T22:22:00+01:00",

  // Ta lettre personnelle.
  letter: `Coucou mon pingouin,

On fête déjà nos 6 mois !

Et ce sont les 6 mois que j'ai préférés de toute ma vie. J'adore chaque moment avec toi. Tu es ma personne préférée, la personne à qui je pense tout le temps, genre vraiment tout le temps... et ça ne me dérange absolument pas.

Je te remercie énormément d'être ma copine, de m'accepter comme je suis et de m'aimer avec mes qualités comme mes défauts. Moi, j'adore être ton copain et j'espère pouvoir le rester encore très, très longtemps. Enfin, façon, je ne te laisse pas le choix mdrrr.

Je t'aime énormément, mon pingouin. Tu es merveilleuse, et je te trouve parfaite ❤️`,

  // Photos dans assets/photos.
  photos: [
    { file: "photo-01.jpeg", caption: "" },
    { file: "photo-02.jpeg", caption: "" },
    { file: "photo-03.jpeg", caption: "" },
    { file: "photo-04.jpeg", caption: "" },
    { file: "photo-05.jpeg", caption: "" },
    { file: "photo-06.jpeg", caption: "" },
    { file: "photo-07.jpeg", caption: "" },
    { file: "photo-08.jpeg", caption: "" },
    { file: "photo-09.jpeg", caption: "" },
    { file: "photo-10.jpeg", caption: "" },
    { file: "photo-11.jpeg", caption: "" },
    { file: "photo-12.jpeg", caption: "" },
    { file: "photo-13.jpeg", caption: "" },
    { file: "photo-14.jpeg", caption: "" },
  ]
};


const $ = (id) => document.getElementById(id);
const target = new Date(CONFIG.targetDate);
const start = new Date();
const total = target - start;
let unlocked = false;

function updateCountdown() {
  const remaining = Math.max(0, target - new Date());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
  const elapsed = Math.max(0, Math.min(1, (new Date() - start) / Math.max(total, 1)));
  $("progressFill").style.width = `${elapsed * 100}%`;

  if (remaining <= 0) {
    unlockSurprises();
    $("countdownCaption").textContent = "C'est le moment… joyeux six mois à nous deux !";
    $("countdown").innerHTML = '<div class="unlocked-time" style="grid-column:1/-1"><strong>22:22</strong><span>Le moment est arrivé ♥</span></div>';
  }
}

function unlockSurprises() {
  if (unlocked) return;
  unlocked = true;
  ["letterCard", "albumCard"].forEach(id => {
    const card = $(id);
    card.classList.remove("locked");
    const button = card.querySelector("button");
    button.textContent = id === "letterCard" ? "Ouvrir ma lettre ♥" : "Découvrir nos photos ♥";
    button.dataset.locked = "false";
  });
  document.querySelector("#letterCard button").addEventListener("click", () => openModal("letterModal"));
  document.querySelector("#albumCard button").addEventListener("click", () => openModal("albumModal"));
}

function openModal(id) {
  if (!unlocked) return;
  $(id).classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(modal) {
  modal.classList.remove("open");
  if (![...document.querySelectorAll(".modal")].some(m => m.classList.contains("open"))) {
    document.body.style.overflow = "";
  }
}

$("letterContent").textContent = CONFIG.letter;
const grid = $("photoGrid");
CONFIG.photos.forEach(photo => {
  const button = document.createElement("button");
  button.className = "photo-tile";
  button.type = "button";
  const img = document.createElement("img");
  img.src = `assets/photos/${photo.file}`;
  img.alt = photo.caption;
  img.loading = "lazy";
  img.onerror = () => { button.style.display = "none"; };
  const caption = document.createElement("span");
  caption.textContent = photo.caption;
  button.append(img, caption);
  button.addEventListener("click", () => {
    $("lightboxImage").src = img.src;
    $("lightboxImage").alt = photo.caption;
    $("lightboxCaption").textContent = photo.caption;
    $("lightbox").classList.add("open");
  });
  grid.append(button);
});

document.querySelectorAll(".close-modal").forEach(button => button.addEventListener("click", () => closeModal(button.closest(".modal"))));
document.querySelectorAll(".modal").forEach(modal => modal.addEventListener("click", e => { if (e.target === modal) closeModal(modal); }));
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox") || e.target.classList.contains("close-lightbox")) $("lightbox").classList.remove("open"); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.open").forEach(closeModal);
    $("lightbox").classList.remove("open");
  }
});

const audio = $("backgroundMusic");
$("musicToggle").addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      $("musicLabel").textContent = "Couper la musique";
      $("musicToggle").setAttribute("aria-pressed", "true");
    } catch {
      $("musicLabel").textContent = "Ajoute assets/musique.mp3";
    }
  } else {
    audio.pause();
    $("musicLabel").textContent = "Activer la musique";
    $("musicToggle").setAttribute("aria-pressed", "false");
  }
});

// Petites étoiles et cœurs décoratifs.
const sparkleLayer = document.querySelector(".sparkles");
for (let i = 0; i < 35; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = "✦";
  s.style.left = `${Math.random() * 100}%`;
  s.style.top = `${Math.random() * 100}%`;
  s.style.fontSize = `${7 + Math.random() * 10}px`;
  s.style.animationDelay = `${Math.random() * 4}s`;
  sparkleLayer.append(s);
}
function floatHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${10 + Math.random() * 16}px`;
  heart.style.animationDuration = `${8 + Math.random() * 7}s`;
  document.body.append(heart);
  setTimeout(() => heart.remove(), 16000);
}
setInterval(floatHeart, 1800);
updateCountdown();
setInterval(updateCountdown, 1000);
