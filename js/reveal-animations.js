// Advanced Reveal Animations
class RevealAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupRevealObserver();
        this.addStaggeredAnimations();
    }
    
    setupRevealObserver() {
        const options = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.revealElement(entry.target);
                }
            });
        }, options);
        
        // Observe all elements with reveal class
        // REMOVED .signature-box from here - that's the fix!
        const revealElements = document.querySelectorAll(
            '.memory-card, .letter-paper, .final-line, .polaroid-frame'
        );
        
        revealElements.forEach(el => {
            el.classList.add('reveal-element');
            observer.observe(el);
        });
    }
    
    revealElement(element) {
        // Add reveal class with delay based on position
        const delay = Math.random() * 200;
        setTimeout(() => {
            element.classList.add('revealed');
        }, delay);
    }
    
    addStaggeredAnimations() {
        // Stagger animations for child elements
        const cards = document.querySelectorAll('.memory-card');
        
        cards.forEach(card => {
            const children = card.querySelectorAll('.card-icon, .card-title, .card-subtitle');
            children.forEach((child, index) => {
                child.style.animationDelay = `${index * 0.1}s`;
                child.classList.add('stagger-item');
            });
        });
    }
}

// Initialize reveal animations
window.addEventListener('load', () => {
    window.revealAnimations = new RevealAnimations();
});
