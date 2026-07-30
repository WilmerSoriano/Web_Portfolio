/* Typing Effect */
const phrases = [
    "Welcome to my portfolio",
    "My name is Wilmer",
    "Computer Scientist",
    "Cybersecurity",
    "Technology Passionate"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function typeLoop() {
    const current = phrases[phraseIndex];
    
    if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    }

    let speed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === current.length) {
    speed = 1800; // pause at full word 
    isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400; // pause before typing next word
    }

    setTimeout(typeLoop, speed);
}
document.addEventListener('DOMContentLoaded', typeLoop);

/* About Box Accordion */
function toggleBox(box) {
    const wasExpanded = box.classList.contains('expanded');
    document.querySelectorAll('.about-box').forEach(b => b.classList.remove('expanded'));
    if (!wasExpanded) {
    box.classList.add('expanded');
    }
}

/* Timeline Reveal */
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        }
    });
    }, { threshold: 0.15, rootMargin: "0px" });

    document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));
});