
// ==========================================
// HAPPY NEW YEAR 2027
// Voice Assistant + Countdown + Confetti
// ==========================================

const $ = (id) => document.getElementById(id);

let speechEnabled = true;

// ==========================================
// 1. TEXT TO SPEECH
// ==========================================

function speak(text) {
  if (!("speechSynthesis" in window) || !speechEnabled) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();

  const voice =
    voices.find(v => v.lang === "en-US") ||
    voices.find(v => v.lang.startsWith("en")) ||
    voices[0];

  if (voice) {
    utterance.voice = voice;
  }

  utterance.lang = "en-US";
  utterance.rate = 0.96;
  utterance.pitch = 1.05;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
}

// ==========================================
// 2. VOICE ON / OFF
// ==========================================

$("voiceToggle").addEventListener("click", () => {

  speechEnabled = !speechEnabled;

  $("voiceToggle").textContent =
    speechEnabled ? "🔊 Voice on" : "🔇 Voice off";

  $("voiceToggle").setAttribute(
    "aria-pressed",
    String(speechEnabled)
  );

  if (!speechEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

// ==========================================
// 3. CELEBRATION BUTTON
// ==========================================

$("celebrateBtn").addEventListener("click", () => {

  const greeting =
    "Happy New Year 2027! " +
    "Wishing everyone a wonderful year filled with " +
    "success, happiness, good health, and exciting opportunities. " +
    "Let's celebrate together!";

  speak(greeting);
  launchConfetti();

});

// ==========================================
// 4. SEND GOOD VIBES
// ==========================================

$("wishBtn").addEventListener("click", () => {

  const message =
    "Dear colleagues, may 2027 bring you success, happiness, " +
    "good health, and new opportunities. " +
    "Thank you for your teamwork and support. " +
    "Happy New Year from Vignesh R!";

  $("wishMessage").textContent =
    "Your New Year wishes are being spoken aloud!";

  speak(message);
  launchConfetti();

});

// ==========================================
// 5. COUNTDOWN
// ==========================================

function updateCountdown() {

  // Midnight on January 1, 2027, in visitor's local time.
  const target = new Date(2027, 0, 1, 0, 0, 0);
  const difference = target.getTime() - Date.now();

  if (difference <= 0) {

    ["days", "hours", "minutes", "seconds"].forEach(id => {
      $(id).textContent = "00";
    });

    $("countdownHeading").innerHTML =
      "Welcome to <em>2027!</em>";

    $("wishMessage").textContent =
      "Happy New Year 2027!";

    return;
  }

  const days = Math.floor(difference / 86400000);

  const hours = Math.floor(
    (difference / 3600000) % 24
  );

  const minutes = Math.floor(
    (difference / 60000) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  $("days").textContent =
    String(days).padStart(2, "0");

  $("hours").textContent =
    String(hours).padStart(2, "0");

  $("minutes").textContent =
    String(minutes).padStart(2, "0");

  $("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 6. AI ASSISTANT OPEN / CLOSE
// ==========================================

const aiPanel = $("aiPanel");
const aiLauncher = $("aiLauncher");
const aiMessages = $("aiMessages");
const aiInput = $("aiInput");

function openAssistant() {

  aiPanel.hidden = false;

  aiLauncher.setAttribute(
    "aria-expanded",
    "true"
  );

  aiInput.focus();
}

function closeAssistant() {

  aiPanel.hidden = true;

  aiLauncher.setAttribute(
    "aria-expanded",
    "false"
  );

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

aiLauncher.addEventListener("click", () => {

  if (aiPanel.hidden) {
    openAssistant();
  } else {
    closeAssistant();
  }

});

$("aiClose").addEventListener("click", closeAssistant);

// ==========================================
// 7. AI CHAT MESSAGES
// ==========================================

function addMessage(message, type) {

  const node = document.createElement("div");

  node.className = `ai-message ${type}-message`;

  node.textContent = message;

  aiMessages.appendChild(node);

  aiMessages.scrollTop = aiMessages.scrollHeight;
}

// ==========================================
// 8. AI RESPONSE SYSTEM
// ==========================================

function getAssistantReply(question) {

  const q = question.toLowerCase();

  if (q.includes("wish") || q.includes("new year")) {

    return "Happy New Year 2027! May your year be filled " +
      "with happiness, success, good health, and wonderful memories. " +
      "Best wishes from Vignesh R!";
  }

  if (q.includes("countdown") || q.includes("time")) {

    return "The countdown shows the time remaining until " +
      "January 1, 2027, based on your device's local time.";
  }

  if (q.includes("celebrate") || q.includes("fun")) {

    return "Let's celebrate! Share positive thoughts, " +
      "appreciate your colleagues, enjoy the fireworks, " +
      "and welcome 2027 with a big smile!";
  }

  if (q.includes("vignesh") || q.includes("who made")) {

    return "This New Year celebration website was created " +
      "by Vignesh R with warm wishes for colleagues and friends " +
      "around the world.";
  }

  if (q.includes("thank")) {

    return "You're most welcome! Wishing you an amazing 2027!";
  }

  if (q.includes("success")) {

    return "May your hard work bring you great achievements, " +
      "new opportunities, and professional growth in 2027!";
  }

  if (q.includes("health") || q.includes("family")) {

    return "Wishing you and your family good health, peace, " +
      "happiness, and beautiful moments throughout 2027!";
  }

  return "Thank you for joining our New Year celebration! " +
    "Wishing you a successful, healthy, and happy 2027. Keep smiling!";
}

// ==========================================
// 9. SEND AI MESSAGE
// ==========================================

function sendAssistantMessage(question) {

  const clean = question.trim();

  if (!clean) return;

  addMessage(clean, "user");

  const reply = getAssistantReply(clean);

  window.setTimeout(() => {

    addMessage(reply, "assistant");

    speak(reply);

  }, 350);
}

// Chat form
$("aiForm").addEventListener("submit", event => {

  event.preventDefault();

  sendAssistantMessage(aiInput.value);

  aiInput.value = "";

});

// Suggested questions
document.querySelectorAll("[data-question]").forEach(button => {

  button.addEventListener("click", () => {

    sendAssistantMessage(button.dataset.question);

  });

});

// ==========================================
// 10. CONFETTI ANIMATION
// ==========================================

const canvas = $("confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let animationRunning = false;

function resizeCanvas() {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

function launchConfetti() {

  for (let i = 0; i < 150; i++) {

    particles.push({

      x: Math.random() * canvas.width,

      y: -20 - Math.random() * 180,

      size: Math.random() * 7 + 3,

      speed: Math.random() * 4 + 2,

      drift: Math.random() * 3 - 1.5,

      rotation: Math.random() * 360,

      color: [
        "#ffd166",
        "#ff6b9a",
        "#8b7cff",
        "#67e8f9",
        "#ffffff"
      ][Math.floor(Math.random() * 5)]

    });

  }

  if (!animationRunning) {
    animateConfetti();
  }

}

function animateConfetti() {

  animationRunning = true;

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  particles.forEach(p => {

    ctx.save();

    ctx.translate(p.x, p.y);

    ctx.rotate(p.rotation * Math.PI / 180);

    ctx.fillStyle = p.color;

    ctx.fillRect(
      -p.size / 2,
      -p.size / 2,
      p.size,
      p.size
    );

    ctx.restore();

    p.y += p.speed;
    p.x += p.drift;
    p.rotation += 3;

  });

  particles = particles.filter(
    p => p.y < canvas.height + 20
  );

  if (particles.length > 0) {

    requestAnimationFrame(animateConfetti);

  } else {

    animationRunning = false;

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

  }

}

// ==========================================
// 11. LOAD BROWSER VOICES
// ==========================================

if ("speechSynthesis" in window) {

  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };

}
