
// TARGET DATE: November 30, 2026 - 10:00 AM IST
const targetDate = new Date("2026-11-30T22:10:00+05:30").getTime();

let countdown;

const giftSection = document.getElementById("giftSection");
const giftStatus = document.getElementById("giftStatus");
const timerStatus = document.getElementById("timerStatus");
const surpriseMessage = document.getElementById("surpriseMessage");

// COUNTDOWN FUNCTION
function updateCountdown() {

    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {

        clearInterval(countdown);

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        timerStatus.innerText = "It's Surprise Time, Ananya! 🥳❤️";
        giftStatus.innerText = "Your gift is ready! Tap to open it! 🎁❤️";

        giftSection.classList.add("unlocked");

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");
}

// START COUNTDOWN
countdown = setInterval(updateCountdown, 1000);
updateCountdown();


// OPEN GIFT
function openGift() {

    if (Date.now() < targetDate) {
        giftStatus.innerText =
            "Wait Ananya! Your gift unlocks at 10:00 AM! 🥹❤️";
        return;
    }

    giftSection.classList.add("hidden");
    surpriseMessage.classList.remove("hidden");

    createConfetti();

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// FLOATING HEARTS
const heartsContainer = document.getElementById("heartsContainer");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 4 + 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 500);


// NO BUTTON ESCAPE


const noBtn = document.getElementById("noBtn");
const buttons = document.querySelector(".buttons");

function moveButton() {
    const maxX = 250;
    const maxY = 100;

    const x = Math.random() * maxX - 70;
    const y = Math.random() * maxY - 70;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// Mouse button daggaraki vachinappudu move avvali
noBtn.addEventListener("mouseenter", moveButton);

// Mobile lo touch cheyagane move avvali
noBtn.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveButton();
}, { passive: false });

// Click attempt chesthe kuda move avvali
noBtn.addEventListener("click", function(event) {
    event.preventDefault();
    moveButton();
});


// YES BUTTON
function sayYes() {

    document.getElementById("answer").innerHTML = `
        I Love YOU ra Daddy! 🥹❤️<br><br>

        You just made my day! 💕<br><br>

        I don't need a perfect life.
        I just want more beautiful moments,
        silly fights, endless laughs,
        cute memories and lots of happiness with you.

        <br><br>

        YOU ARE MY FAVOURITE PERSON! ❤️🫂

        <br><br>

        Love You So Much! 💖
    `;

    document.getElementById("yesBtn").innerText = "Yes 💖";

    createConfetti();
}


// CONFETTI EFFECT
function createConfetti() {

    const symbols = ["❤️", "💕", "💖", "✨", "🎉", "🌸"];

    for (let i = 0; i < 70; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        piece.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 4500);
    }
}
