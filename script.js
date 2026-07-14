const themeToggle = document.getElementById("themeToggle");
const birthdayTitle = document.getElementById("birthdayTitle");
const confettiButton = document.getElementById("confettiButton");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const audio = document.getElementById("birthdayAudio");
const progressFill = document.getElementById("progressFill");
const timeLabel = document.getElementById("timeLabel");
const elapsedTime = document.getElementById("elapsedTime");
const confettiLayer = document.getElementById("confettiLayer");
const fireworksLayer = document.getElementById("fireworksLayer");
const photoInput = document.getElementById("photoInput");
const musicInput = document.getElementById("musicInput");
const personPhoto = document.getElementById("personPhoto");
const musicStatus = document.getElementById("musicStatus");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const galleryImages = Array.from(
  document.querySelectorAll(".gallery-card img, #personPhoto"),
);

const partyStartedAt = new Date();
let isPlaying = false;
let currentPhotoUrl = null;
let currentMusicUrl = null;

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.innerHTML =
    theme === "dark" ? "<span>☀️</span>" : "<span>🌙</span>";
}

function initTheme() {
  const savedTheme = localStorage.getItem("birthday-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
    .matches
    ? "dark"
    : "light";
  applyTheme(savedTheme || preferredTheme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("birthday-theme", nextTheme);
  applyTheme(nextTheme);
});

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateProgress() {
  if (!audio.duration || Number.isNaN(audio.duration)) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = `${percent}%`;
  timeLabel.textContent = formatTime(audio.currentTime);
}

function updateElapsedTime() {
  const diff = Math.floor((Date.now() - partyStartedAt.getTime()) / 1000);
  const hours = String(Math.floor(diff / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
  const seconds = String(diff % 60).padStart(2, "0");
  elapsedTime.textContent = `${hours}:${minutes}:${seconds}`;
}

function playSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.type = "triangle";
  oscillator.frequency.value = 660;
  gain.gain.value = 0.04;
  oscillator.start();
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + 0.25,
  );
  oscillator.stop(audioContext.currentTime + 0.25);
}

function setMusicButtonState(playing) {
  isPlaying = playing;
  musicLabel.textContent = playing ? "Pause" : "Jouer";
  musicToggle.querySelector(".icon").textContent = playing ? "⏸️" : "🎵";
}

function tryAutoplay() {
  if (audio.paused) {
    audio
      .play()
      .then(() => setMusicButtonState(true))
      .catch(() => {
        console.warn(
          "Autoplay bloqué : la lecture commencera au clic utilisateur.",
        );
      });
  }
}

function handlePhotoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (currentPhotoUrl) {
    URL.revokeObjectURL(currentPhotoUrl);
  }

  currentPhotoUrl = URL.createObjectURL(file);
  personPhoto.src = currentPhotoUrl;
  personPhoto.alt = `Photo sélectionnée : ${file.name}`;
}

function handleMusicUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (currentMusicUrl) {
    URL.revokeObjectURL(currentMusicUrl);
  }

  currentMusicUrl = URL.createObjectURL(file);
  audio.src = currentMusicUrl;
  audio.load();
  musicStatus.textContent = `Musique actuelle : ${file.name}`;
}

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

function createConfetti() {
  const colors = ["#ffe08a", "#fff", "#7ce8a3", "#ff8eb5", "#8edcff"];
  const pieces = 36;
  for (let i = 0; i < pieces; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--end-x", `${(Math.random() - 0.5) * 120}px`);
    piece.style.animationDuration = `${3 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function createFireworks(x, y) {
  const colors = ["#ffd36b", "#ffffff", "#7ce8a3", "#ffa2c7", "#b7f0ff"];
  for (let i = 0; i < 18; i += 1) {
    const dot = document.createElement("span");
    dot.className = "firework-dot";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    const angle = (i / 18) * Math.PI * 2;
    const distance = 70 + Math.random() * 70;
    dot.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    dot.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    fireworksLayer.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }
}

birthdayTitle.addEventListener("click", (event) => {
  createFireworks(event.clientX, event.clientY);
  playSound();
  tryAutoplay();
});

photoInput.addEventListener("change", handlePhotoUpload);
musicInput.addEventListener("change", handleMusicUpload);

galleryImages.forEach((image) => {
  image.addEventListener("click", () => openLightbox(image.src, image.alt));
});

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  tryAutoplay();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target === lightboxClose) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

confettiButton.addEventListener("click", () => {
  createConfetti();
  playSound();
  tryAutoplay();
});

musicToggle.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await audio.play();
      isPlaying = true;
      musicLabel.textContent = "Pause";
      musicToggle.querySelector(".icon").textContent = "⏸️";
    } else {
      audio.pause();
      isPlaying = false;
      musicLabel.textContent = "Jouer";
      musicToggle.querySelector(".icon").textContent = "🎵";
    }
  } catch (error) {
    console.warn("Lecture audio bloquée :", error);
    musicLabel.textContent = "Jouer";
    musicToggle.querySelector(".icon").textContent = "🎵";
  }
});

audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", () => {
  isPlaying = false;
  musicLabel.textContent = "Jouer";
  musicToggle.querySelector(".icon").textContent = "🎵";
});

window.addEventListener("beforeunload", () => {
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  if (currentMusicUrl) URL.revokeObjectURL(currentMusicUrl);
});

initTheme();
updateElapsedTime();
setInterval(updateElapsedTime, 1000);
createConfetti();
tryAutoplay();
