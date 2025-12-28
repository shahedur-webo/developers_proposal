const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const aiText = document.getElementById("aiText");
const fakeCursor = document.createElement("div");

fakeCursor.className = "fake-cursor";
document.body.appendChild(fakeCursor);

const hoverSound = document.getElementById("hoverSound");
const yesSound = document.getElementById("yesSound");

const aiReplies = [
  "Too slow 😄",
  "Nice try 😜",
  "Almost 😂",
  "You can’t catch me 😏",
  "Speed increased ⚡"
];

let escapeLevel = 1;

const isMobile = () => window.innerWidth <= 768;

/* ================= VIBRATION ================= */
function vibrate() {
  if (navigator.vibrate) {
    navigator.vibrate(30);
  }
}

/* ================= MOVE NO BUTTON ================= */
function moveNoButton(x, y) {
  let maxX, maxY;

  if (isMobile()) {
    maxX = window.innerWidth - noBtn.offsetWidth;
    maxY = window.innerHeight - noBtn.offsetHeight;
  } else {
    const card = document.querySelector(".card");
    maxX = card.clientWidth - noBtn.offsetWidth;
    maxY = card.clientHeight - noBtn.offsetHeight;
  }

  let newX, newY;
  const minDistance = 150 + escapeLevel * 20;

  do {
    newX = Math.random() * maxX;
    newY = Math.random() * maxY;
  } while (
    Math.abs(newX - x) < minDistance &&
    Math.abs(newY - y) < minDistance
  );

  noBtn.style.transition = `transform ${0.15 / escapeLevel}s linear`;
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;

  escapeLevel++; // ⚡ speed up

  aiText.innerText =
    aiReplies[Math.floor(Math.random() * aiReplies.length)];
}

/* ================= DESKTOP ================= */
noBtn.addEventListener("mouseenter", (e) => {
  if (isMobile()) return;
  hoverSound.currentTime = 0;
  hoverSound.play();
  moveNoButton(e.clientX, e.clientY);
});

/* ================= MOBILE ================= */
noBtn.addEventListener("touchstart", (e) => {
  if (!isMobile()) return;
  e.preventDefault();

  const touch = e.touches[0];
  hoverSound.currentTime = 0;
  hoverSound.play();
  vibrate();

  moveNoButton(touch.clientX, touch.clientY);
}, { passive: false });

document.addEventListener("touchmove", (e) => {
  if (!isMobile()) return;

  const touch = e.touches[0];

  // Fake cursor follows finger
  fakeCursor.style.left = `${touch.clientX}px`;
  fakeCursor.style.top = `${touch.clientY}px`;

  const rect = noBtn.getBoundingClientRect();
  const dx = Math.abs(touch.clientX - (rect.left + rect.width / 2));
  const dy = Math.abs(touch.clientY - (rect.top + rect.height / 2));

  if (dx < 90 && dy < 90) {
    vibrate();
    moveNoButton(touch.clientX, touch.clientY);
  }
}, { passive: false });

/* ================= YES BUTTON ================= */
yesBtn.addEventListener("click", () => {
  yesSound.play();
  aiText.innerText = "I knew it! 💖😍";

  startConfetti();

setTimeout(() => {
  const username = "self_destructed_0";
  const message = encodeURIComponent("I'm accepting your proposal now 💌");

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    // Open Instagram DM with prefilled message (mobile app)
    window.location.href = `https://ig.me/m/${username}?text=${message}`;
  } else {
    // Fallback for desktop
    window.location.href = `https://www.instagram.com/${username}/`;
  }
}, 1500);

});

/* ================= CONFETTI ================= */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let confetti = [];

function startConfetti() {
  confetti = [];
  for (let i = 0; i < 250; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 4 + 2,
      color: `hsl(${Math.random() * 360},100%,50%)`
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();

    c.y += c.d;
    if (c.y > canvas.height) {
      confetti[i].y = -10;
      confetti[i].x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateConfetti);
}
