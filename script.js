// TYPING EFFECT
const words = ["Full Stack Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingLoop() {
    const currentWord = words[wordIndex];
    const display = document.getElementById("typing-text");

    if (!isDeleting) {
        display.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    } else {
        display.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    }

    let speed = isDeleting ? 80 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1000;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typingLoop, speed);
}


typingLoop();

// 🎵 MUSIC CONTROL
const music = document.getElementById("bgMusic");
const toggle = document.querySelector("input[type='checkbox']");