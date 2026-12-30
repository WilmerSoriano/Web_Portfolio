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


/* ========================================
   NAVBAR: EDGE SCROLLING + ACTIVE SECTION
======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const navLinks = document.querySelector('.nav-links');

    if (!nav || !navLinks) return;


    // Desktop pointer-based horizontal scrolling
    const desktopPointer = window.matchMedia(
        '(hover: hover) and (pointer: fine) and (min-width: 601px)'
    );

    let pointerX = null;
    let animationFrame = null;

    function stopEdgeScroll() {
        pointerX = null;

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    function edgeScroll() {
        if (pointerX === null || !desktopPointer.matches) {
            stopEdgeScroll();
            return;
        }

        const bounds = navLinks.getBoundingClientRect();

        // Responsive trigger zone: 20% of the navbar width
        const edgeSize = Math.min(bounds.width * 0.80, 110);

        let speed = 0;

        // Scroll right
        if (pointerX > bounds.right - edgeSize) {
            const intensity =
                (pointerX - (bounds.right - edgeSize)) / edgeSize;

            speed = Math.pow(Math.min(intensity, 1), 1.5) * 30;
        }

        // Scroll left
        else if (pointerX < bounds.left + edgeSize) {
            const intensity =
                (bounds.left + edgeSize - pointerX) / edgeSize;

            speed = -Math.pow(Math.min(intensity, 1), 1.5) * 30;
        }

        navLinks.scrollLeft += speed;

        animationFrame = requestAnimationFrame(edgeScroll);
    }

    navLinks.addEventListener('pointermove', (event) => {
        if (!desktopPointer.matches) return;

        pointerX = event.clientX;

        if (animationFrame === null) {
            animationFrame = requestAnimationFrame(edgeScroll);
        }
    });

    navLinks.addEventListener('pointerleave', stopEdgeScroll);

    window.addEventListener('blur', stopEdgeScroll);

    window.addEventListener('resize', stopEdgeScroll);


    // Highlight the navbar link for the section currently being viewed
    const sections = document.querySelectorAll('section[id]');
    const links = navLinks.querySelectorAll('a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            links.forEach(link => {
                const isActive = link.getAttribute('href') === `#${currentId}`;

                link.classList.toggle('is-active', isActive);

                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0
    });

    sections.forEach(section => observer.observe(section));
});
