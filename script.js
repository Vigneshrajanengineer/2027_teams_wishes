// New Year countdown (India Standard Time is used by the visitor's device clock).
const targetDate = new Date("2027-01-01T00:00:00");
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateCountdown() {
  const remaining = Math.max(0, targetDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  fields.days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
  fields.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  fields.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  fields.seconds.textContent = String(totalSeconds % 60).padStart(2, "0");
  if (remaining === 0) document.querySelector(".countdown-section h2").textContent = "The celebration has begun!";
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Lightweight confetti animation, triggered by either celebration button.
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animationId = null;
function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function celebrate() {
  const colors = ["#f5c66a", "#ff9dba", "#b9a2ff", "#fff8ed", "#8ed8c6"];
  pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * .5,
    size: 4 + Math.random() * 6,
    speed: 2 + Math.random() * 4,
    drift: (Math.random() - .5) * 2.5,
    rotation: Math.random() * 6,
    spin: (Math.random() - .5) * .12,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  if (animationId) cancelAnimationFrame(animationId);
  animateConfetti();
}
function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces.forEach(p => {
    p.x += p.drift; p.y += p.speed; p.rotation += p.spin;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
    ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .65);
    ctx.restore();
  });
  pieces = pieces.filter(p => p.y < window.innerHeight + 20);
  if (pieces.length) animationId = requestAnimationFrame(animateConfetti);
  else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); animationId = null; }
}

document.getElementById("celebrateBtn").addEventListener("click", celebrate);
document.getElementById("wishBtn").addEventListener("click", () => {
  document.getElementById("wishMessage").textContent = "Sending you a year full of joy, growth and wonderful surprises! ✨";
  celebrate();
});


// Floating celebration assistant. These are local scripted replies (not a live AI model).
const aiPanel = document.getElementById("aiPanel");
const aiLauncher = document.getElementById("aiLauncher");
const aiClose = document.getElementById("aiClose");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");

function openAssistant() {
  aiPanel.hidden = false;
  aiLauncher.setAttribute("aria-expanded", "true");
  aiInput.focus();
}
function closeAssistant() {
  aiPanel.hidden = true;
  aiLauncher.setAttribute("aria-expanded", "false");
  aiLauncher.focus();
}
aiLauncher.addEventListener("click", () => aiPanel.hidden ? openAssistant() : closeAssistant());
aiClose.addEventListener("click", closeAssistant);

function addChatMessage(text, who) {
  const bubble = document.createElement("div");
  bubble.className = "ai-message " + (who === "user" ? "user-message" : "assistant-message");
  bubble.textContent = text;
  aiMessages.appendChild(bubble);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function getAssistantReply(message) {
  const q = message.toLowerCase();
  if (/hello|hi\\b|hey|vanakkam/.test(q)) {
    return "Hello! 😊 Wishing you a wonderful New Year filled with happiness, good health, and success.";
  }
  if (/wish|greeting|message/.test(q)) {
    return "Vignesh's wishes: May 2027 bring you and your family good health, happiness, new opportunities, and success. Thank you for being a wonderful colleague!";
  }
  if (/count|timer|time|when/.test(q)) {
    const target = new Date("2027-01-01T00:00:00");
    const remaining = Math.max(0, target - Date.now());
    if (remaining === 0) return "The New Year celebration has begun! 🎉 Happy 2027!";
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    return `The countdown is running! ${days} days, ${hours} hours and ${mins} minutes remain (based on your device's local time).`;
  }
  if (/celebrat|confetti|firework|party/.test(q)) {
    if (typeof celebrate === "function") celebrate();
    return "Let's celebrate! 🎊 Tap the Celebrate button too, and share the good vibes with your colleagues!";
  }
  if (/team|colleague|friend/.test(q)) {
    return "A great team is built on support, respect, and shared success. Thank you to every colleague for being part of the journey!";
  }
  if (/thank/.test(q)) {
    return "You're very welcome! Here's to a positive year and many shared achievements. ✨";
  }
  if (/name|who are you|assistant/.test(q)) {
    return "I'm the New Year celebration helper on Vignesh's wishes website. I can help with the greeting, countdown, and celebration!";
  }
  return "Thanks for your message! I can help with New Year wishes, the countdown, team greetings, or starting a celebration. Try one of the suggestion buttons below. 😊";
}

function sendAssistantMessage(message) {
  const clean = message.trim();
  if (!clean) return;
  addChatMessage(clean, "user");
  aiInput.value = "";
  window.setTimeout(() => addChatMessage(getAssistantReply(clean), "assistant"), 250);
}
aiForm.addEventListener("submit", event => {
  event.preventDefault();
  sendAssistantMessage(aiInput.value);
});
document.querySelectorAll(".ai-suggestions button").forEach(button => {
  button.addEventListener("click", () => sendAssistantMessage(button.dataset.question || button.textContent));
});
