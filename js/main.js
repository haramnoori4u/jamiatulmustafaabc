document.addEventListener('DOMContentLoaded', () => {

    window.addEventListener('scroll', () => {
        // Trigger Scroll Reveal Animations
        revealElements();
    });

    // Scroll Reveal Logic
    function revealElements() {
        const reveals = document.querySelectorAll('.reveal');

        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100; // when to trigger

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    // Initial trigger
    revealElements();

    // Optional: Parallax Effect for Hero Background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            let offset = window.scrollY;
            heroBg.style.transform = `translateY(${offset * 0.4}px)`;
        });
    }
});
