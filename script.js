const sparkleField = document.getElementById("sparkleField");
for (let i = 0; i < 46; i++) {
  const star = document.createElement("span");
  star.className = "sparkle";
  star.textContent = Math.random() > .55 ? "✧" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${8 + Math.random() * 12}px`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  sparkleField.appendChild(star);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("chapter").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("againBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const wishBtn = document.getElementById("wishBtn");
const flame = document.getElementById("flame");
const wishResult = document.getElementById("wishResult");
let wished = false;
wishBtn.addEventListener("click", () => {
  wished = !wished;
  flame.style.display = wished ? "none" : "block";
  wishBtn.innerHTML = wished
    ? 'Light the candle again <span>✧</span>'
    : 'Make a wish & blow the candle <span>✧</span>';
  wishResult.textContent = wished
    ? "Wish made. May something beautiful find its way to you. ♡"
    : "Take a breath, make a wish, and let it go. ♡";
  if (wished) launchConfetti();
});

function launchConfetti() {
  const symbols = ["✧", "♡", "✿", "·"];
  for (let i = 0; i < 38; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.cssText = `position:fixed;z-index:20;left:${40 + Math.random()*20}%;top:48%;font-size:${12+Math.random()*16}px;color:${["#d5a8d2","#bba9e2","#efc5df","#d6b87d"][i%4]};pointer-events:none;transition:transform 1.8s ease-out,opacity 1.8s ease-out;`;
    document.body.appendChild(bit);
    requestAnimationFrame(() => {
      bit.style.transform = `translate(${(Math.random()-.5)*520}px,${180+Math.random()*360}px) rotate(${Math.random()*300}deg)`;
      bit.style.opacity = "0";
    });
    setTimeout(() => bit.remove(), 1900);
  }
}


/* ============================================
   MAISHA — BACKGROUND MUSIC PLAYER
   Song: Be My Baby
============================================ */

// 01. MUSIC SETTINGS
const MUSIC_VOLUME = 0.35;
const MUSIC_LOOP = true;

// 02. AUDIO PLAYER
const music = new Audio("assets/music/be-my-baby.mp3");

music.loop = MUSIC_LOOP;
music.volume = MUSIC_VOLUME;

// 03. SOUND BUTTON
const soundToggle = document.getElementById("soundToggle");

let soundOn = false;

// 04. BUTTON FUNCTIONALITY
soundToggle.addEventListener("click", async () => {

    if (!soundOn) {

        try {
            await music.play();
            soundOn = true;
        } catch (error) {
            console.error("Unable to play music:", error);
            return;
        }

    } else {

        music.pause();
        soundOn = false;

    }

    // Update button
    soundToggle.setAttribute(
        "aria-pressed",
        String(soundOn)
    );

    soundToggle.querySelector(".sound-label").textContent =
        soundOn ? "sound on" : "sound off";

});
