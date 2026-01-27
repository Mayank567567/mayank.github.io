// Simple script for portfolio interactivity and animations
document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    // Observe elements with animate-fade-in-up
    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // For skill tags, add staggered animation
    const skillTags = document.querySelectorAll('.animate-scale-in');
    skillTags.forEach((tag, index) => {
        setTimeout(() => {
            tag.classList.add('animate-scale-in');
            tag.style.opacity = '1';
        }, index * 100);
    });

    // Hover effects for sections
    document.querySelectorAll('section').forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.transform = 'translateY(-5px)';
        });
        section.addEventListener('mouseleave', () => {
            section.style.transform = 'translateY(0)';
        });
    });

    // Mobile menu toggle (basic)
    const menuButton = document.querySelector('button[aria-label="Toggle menu"]');
    const navUl = document.querySelector('nav ul');
    if (menuButton && navUl) {
        menuButton.addEventListener('click', () => {
            navUl.classList.toggle('hidden');
        });
    }
});