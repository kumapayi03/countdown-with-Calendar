"use strict";
//confetti celebration file check name for html file all lower case so i can make it run smoothly

const confettiColors = ["#40916c", "#52b788", "#74c69d", "#95d5b2", "#b7e4c7", "#d8f3dc"];

let confettiCanvas, confettiCtx, confettiParticles = [], confettiAnimationId = null;

function setupConfettiCanvas() {
    confettiCanvas = document.getElementById("confetti-canvas");
    confettiCtx = confettiCanvas.getContext("2d");
    resizeConfettiCanvas();
    window.addEventListener("resize", resizeConfettiCanvas);
}

function resizeConfettiCanvas() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function createConfettiParticle() {
    return {
        x: Math.random() * confettiCanvas.width,
        y: -20,
        size: Math.random() * 8 + 4,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5,
    };
}

function celebrate() {
    if (!confettiCanvas) setupConfettiCanvas();

    // supposed to launch confetti particles for a few seconds
    for (let i = 0; i < 150; i++) {
        confettiParticles.push(createConfettiParticle());
    }

    if (!confettiAnimationId) {
        animateConfetti();
    }

    // stop spawning after a few seconds, let existing particles fall off screen
    setTimeout(() => {
        confettiParticles = confettiParticles.filter(p => p.y < confettiCanvas.height + 50);
    }, 3000);
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        confettiCtx.restore();
    });

    // removes the particles that have fallen off screen
    confettiParticles = confettiParticles.filter(p => p.y < confettiCanvas.height + 50);

    if (confettiParticles.length > 0) {
        confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
        confettiAnimationId = null;
    }
}

document.addEventListener("DOMContentLoaded", setupConfettiCanvas);