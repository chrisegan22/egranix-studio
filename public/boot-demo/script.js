/* =========================================
   EGRANIX BOOT SYSTEM V3
   CINEMATIC STARTUP CONTROLLER
========================================= */

const terminal = document.getElementById("terminal");
const bootMessages = document.getElementById("boot-messages");
const logoScreen = document.getElementById("logo-screen");
const readyScreen = document.getElementById("ready-screen");
const bootScreen = document.getElementById("boot-screen");
const energyRing = document.querySelector(".energy-ring");
const screenFlash = document.querySelector(".screen-flash");

const messages = [
    "EGRANIX BIOS v1.0",
    "INITIALISING SYSTEM...",
    "CHECKING MEMORY ........ OK",
    "LOADING CORE MODULES ... OK",
    "ESTABLISHING CONNECTION...",
    "VERIFYING SYSTEM INTEGRITY...",
    "ACCESS AUTHORISED",
    "WELCOME TO EGRANIX"
];

let messageIndex = 0;
let finished = false;

const timers = [];

/* =========================================
   TIMER MANAGEMENT
========================================= */

function schedule(callback, delay) {
    const timer = setTimeout(callback, delay);
    timers.push(timer);
}

/* =========================================
   TERMINAL STARTUP
========================================= */

function displayNextMessage() {
    if (finished || messageIndex >= messages.length) {
        return;
    }

    const line = document.createElement("div");

    line.textContent = "> " + messages[messageIndex];

    bootMessages.appendChild(line);

    playBootBeep();

    messageIndex++;

    schedule(displayNextMessage, 550);
}

/* =========================================
   CINEMATIC LOGO REVEAL
========================================= */

function showLogo() {
    if (finished) return;

    playEnergySurge();

    energyRing.classList.add("surge");
    bootScreen.classList.add("interference");

    schedule(() => {
        screenFlash.classList.add("active");
    }, 400);

    schedule(() => {
        terminal.style.display = "none";
        logoScreen.classList.add("active");
    }, 650);

    schedule(() => {
        bootScreen.classList.remove("interference");
        screenFlash.classList.remove("active");
        energyRing.classList.remove("surge");
    }, 1400);
}

/* =========================================
   SYSTEM READY
========================================= */

function showReady() {
    if (finished) return;

    playReadyTone();

    // Keep Egranix logo visible
    logoScreen.classList.add("active");

    // Update status message
    const status = document.querySelector(".system-status");

    if (status) {
        status.textContent = "SYSTEM READY";
        status.style.color = "#00f7ff";
    }
}
/* =========================================
   FINISH STARTUP
========================================= */

function finishBoot() {
    if (finished) return;

    finished = true;

    timers.forEach(clearTimeout);

    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
        if (window.parent !== window) {
            window.parent.postMessage(
                { type: "EGRANIX_BOOT_FINISHED" },
                window.location.origin
            );
        } else {
            window.location.replace("/#projects");
        }
    }, 500);
}

/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        finishBoot();
    }
});

/* =========================================
   START BOOT SEQUENCE
========================================= */

schedule(displayNextMessage, 500);

schedule(showLogo, 5000);

schedule(showReady, 10000);

schedule(finishBoot, 15000);

/*schedule(showLogo, 1000);*/

/* =========================================
   EGRANIX BOOT SYSTEM V4
   AUDIO ENGINE
========================================= */

let audioContext = null;

function initialiseAudio() {
    if (!audioContext) {
        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playTone(frequency, duration, type = "sine", volume = 0.04) {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

/* =========================================
   STARTUP SOUND EFFECTS
========================================= */

function playBootBeep() {
    playTone(440, 0.12, "square", 0.015);
}

function playEnergySurge() {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sawtooth";

    oscillator.frequency.setValueAtTime(
        120,
        audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        900,
        audioContext.currentTime + 0.7
    );

    gain.gain.setValueAtTime(0.025, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.7
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.7);
}

function playReadyTone() {
    playTone(660, 0.15, "sine", 0.035);

    setTimeout(() => {
        playTone(880, 0.25, "sine", 0.035);
    }, 180);
}

/* =========================================
   AUTOMATIC AUDIO INITIALISATION
========================================= */

initialiseAudio();