document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Select all elements with reveal classes
    const revealElements = document.querySelectorAll('.reveal, .reveal-right');
    revealElements.forEach(el => observer.observe(el));

    // Sticky Header Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.8rem 0';
            header.style.background = 'rgba(18, 18, 18, 0.95)';
        } else {
            header.style.padding = '1.5rem 0';
            header.style.background = 'rgba(18, 18, 18, 0.8)';
        }
    });
});


// Add these lines to your existing observer loop in script.js
const revealElements = document.querySelectorAll('.reveal, .reveal-right, .reveal-left');


// Form Submission Animation
const form = document.getElementById('quote-form');

if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        // Visual Feedback
        btn.innerText = "Sending...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            alert("Thank you! Your inquiry has been sent to Shree Gajanan Enterprises. We will contact you shortly.");
            btn.innerText = originalText;
            btn.style.opacity = "1";
            form.reset();
        }, 1500);
    });
}