const text = [
    "CSM Student",
    "Python Learner",
    "Web Development Enthusiast",
    "Future Software Developer"
];

let index = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");
    const currentText = text[index];

    if (!deleting) {
        typing.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentText.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        typing.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            index = (index + 1) % text.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();