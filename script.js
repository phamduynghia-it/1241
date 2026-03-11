/* ===============================
   TEXT TYPING EFFECT
================================ */

const text = `
Vung Tau, March 11, 2026
Rizwan -My love!
Today, I especially want to give you a gift.I want to thank you for being a part of my life.Thank you for seeing my wounds so clearly, and for still coming to kiss those ugly wounds.I am especially grateful to you for always giving me your love and care to compensate and heal me.Loving someone isn't difficult, but dedicating your entire life to loving just one person is very difficult.I will spend my whole life loving you.Thank you, even though you're 10,000km away, you always take care of me in your own way. There are thousands of "I love you" messages, thousands of "I miss you every day" messages, but all I need is your "I'm here" message.You have always been by my side, enduring, patient, and wholeheartedly devoted to me in every circumstance. Thank you more each day.You are my only one ! Love you
Ms Ái Bích
`;

const typingEl = document.getElementById("typing");

let index = 0;
const speed = 55; // tốc độ gõ (ms)

/* cursor */
const cursor = document.createElement("span");
cursor.className = "cursor";
cursor.style.background = "#f6a6b2";
typingEl.appendChild(cursor);

function typeText() {
    if (index < text.length) {
        cursor.before(text[index]);
        index++;
        setTimeout(typeText, speed);
    } else {
        onLetterFinished();
    }
}

typeText();

/* ===============================
   AFTER LETTER FINISHED
================================ */

function onLetterFinished() {
    setTimeout(() => {
        startTransitionToSlide();
    }, 3000); // dừng 3s đọc thư
}

/* ===============================
   TRANSITION TO SLIDE
================================ */

function startTransitionToSlide() {
    const card = document.getElementById("letterCard");
    const slide = document.getElementById("slideCard");

    card.style.transition = "all 0.8s ease";
    card.style.opacity = "0";
    card.style.transform = "translate(-50%, -55%) scale(0.95)";

    setTimeout(() => {
        card.classList.add("hidden");
        slide.classList.remove("hidden");

        slide.style.opacity = "0";
        slide.style.transform = "translate(-50%, -50%) scale(0.96)";
        slide.style.transition = "all 0.8s ease";

        requestAnimationFrame(() => {
            slide.style.opacity = "1";
            slide.style.transform = "translate(-50%, -50%) scale(1)";
        });

        startAutoSlide();
        startFloatingHearts();
    }, 800);
}

/* ===============================
   SLIDE IMAGE AUTO
================================ */

const totalImages = 8;

const images = Array.from(
    { length: totalImages },
    (_, i) => `images/a${i + 1}.jpg`,
);

let slideIndex = 0;
const slideImg = document.getElementById("slideImg");

function startAutoSlide() {
    slideImg.src = images[0];

    setInterval(() => {
        slideImg.style.opacity = "0";

        setTimeout(() => {
            slideIndex = (slideIndex + 1) % images.length;
            slideImg.src = images[slideIndex];
            slideImg.style.opacity = "1";
        }, 600);
    }, 2000);
}

/* ===============================
   FLOATING WHITE HEARTS BACKGROUND
================================ */

/* ================= WHITE FLOATING HEARTS ================= */

const heartCanvas = document.getElementById("hearts");
const hctx = heartCanvas.getContext("2d");

function resizeHearts() {
    heartCanvas.width = innerWidth;
    heartCanvas.height = innerHeight;
}
resizeHearts();
window.addEventListener("resize", resizeHearts);

const whiteHearts = [];

function createWhiteHeart() {
    whiteHearts.push({
        x: Math.random() * heartCanvas.width,
        y: heartCanvas.height + 20,
        size: Math.random() * 10 + 6, // nhỏ – rất nhỏ
        speed: Math.random() * 1.2 + 1.5, // bay chậm
        rotate: Math.random() * Math.PI,
        rotateSpeed: (Math.random() - 0.5) * 0.01,
        alpha: Math.random() * 0.35 + 0.15, // mờ
    });
}

function drawHeart(x, y, size, rotation, alpha) {
    hctx.save();
    hctx.translate(x, y);
    hctx.rotate(rotation);
    hctx.scale(size / 20, size / 20);
    hctx.globalAlpha = alpha;
    hctx.fillStyle = "white";

    hctx.beginPath();
    hctx.moveTo(10, 30);
    hctx.bezierCurveTo(40, 0, 60, 40, 10, 80);
    hctx.bezierCurveTo(-40, 40, -20, 0, 10, 30);
    hctx.closePath();
    hctx.fill();

    hctx.restore();
}

function animateWhiteHearts() {
    hctx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);

    whiteHearts.forEach((h, i) => {
        h.y -= h.speed;
        h.rotate += h.rotateSpeed;
        drawHeart(h.x, h.y, h.size, h.rotate, h.alpha);

        if (h.y < -50) whiteHearts.splice(i, 1);
    });

    requestAnimationFrame(animateWhiteHearts);
}

setInterval(createWhiteHeart, 600); // mật độ tim
animateWhiteHearts();
/* ===============================
   HEART PARTICLES AT BUTTON
================================ */

const heartBtn = document.querySelector(".heart-btn");

const particleColors = [
    "#f6a6b2",
    "#ff5e78",
    "#ff8fab",
    "#ffc2d1",
    "#ffd6e0",
    "#ffb3c6",
];

heartBtn.addEventListener("click", () => {
    for (let i = 0; i < 16; i++) {
        createHeartParticle();
    }
});

function createHeartParticle() {
    const heart = document.createElement("div");
    heart.className = "heart-particle";
    heartBtn.appendChild(heart); // ⭐ gắn TRONG nút

    const size = 6 + Math.random() * 6;
    const angle = Math.random() * Math.PI * 2;
    const distance = 26 + Math.random() * 18;

    heart.style.width = size + "px";
    heart.style.height = size + "px";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.background =
        particleColors[Math.floor(Math.random() * particleColors.length)];

    heart.style.setProperty("--x", Math.cos(angle) * distance + "px");
    heart.style.setProperty("--y", Math.sin(angle) * distance + "px");

    setTimeout(() => heart.remove(), 900);
}
/* ===============================
   AUTO FLOAT HEART FROM CENTER BUTTON
================================ */

function startFloatingHearts() {
    const heartBtn = document.querySelector(
        "#slideCard .controls button:nth-child(2)",
    );

    if (!heartBtn) return;

    setInterval(() => {
        createFloatingHeart(heartBtn);
    }, 600); // tốc độ thả tim
}

function createFloatingHeart(btn) {
    const heart = document.createElement("div");
    heart.className = "float-heart";
    btn.appendChild(heart);

    const xOffset = (Math.random() - 0.5) * 30;

    heart.style.left = "50%";
    heart.style.bottom = "10px";
    heart.style.setProperty("--x", xOffset + "px");

    setTimeout(() => heart.remove(), 2200);
}
/* ===============================
   BACKGROUND MUSIC CONTROL
================================ */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

let musicStarted = false;
let musicMuted = false;

// 👉 Phát nhạc lần đầu khi user chạm màn hình
function startMusicOnce() {
    if (musicStarted) return;

    music
        .play()
        .then(() => {
            musicStarted = true;
            musicBtn.textContent = "🔊";
        })
        .catch(() => {
            // browser block → chờ click nút
        });
}

// Lắng nghe chạm / click lần đầu
document.addEventListener("click", startMusicOnce, { once: true });
document.addEventListener("touchstart", startMusicOnce, { once: true });

// 👉 Nút bật / tắt nhạc
musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    if (!musicStarted) {
        startMusicOnce();
        return;
    }

    if (musicMuted) {
        music.play();
        musicBtn.textContent = "🔊";
        musicBtn.classList.remove("muted");
    } else {
        music.pause();
        musicBtn.textContent = "🔇";
        musicBtn.classList.add("muted");
    }

    musicMuted = !musicMuted;
});
