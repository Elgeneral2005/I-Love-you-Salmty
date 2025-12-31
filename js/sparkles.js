// Sparkle Effects Controller
class SparkleEffects {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupHoverSparkles();
        this.setupClickSparkles();
    }
    
    setupHoverSparkles() {
    // Add sparkles to special elements on hover
    const sparkleElements = document.querySelectorAll(
        '.memory-card, .letter-paper, .signature-box, .unlock-button, .next-button'
    );


        sparkleElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.createHoverSparkles(e.target);
            });
        });
    }
    
    setupClickSparkles() {
    // Create sparkles on specific clicks (not on rose or envelope)
    document.addEventListener('click', (e) => {
        // Don't add sparkles if clicking on rose or envelope
        if (e.target.closest('.rose-container') || 
            e.target.closest('.envelope-container')) {
            return;
        }
        this.createClickSparkle(e.clientX, e.clientY);
    });
}

    
    createHoverSparkles(element) {
        const rect = element.getBoundingClientRect();
        const sparkleCount = 5;
        
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                const x = rect.left + Math.random() * rect.width;
                const y = rect.top + Math.random() * rect.height;
                this.createSparkle(x, y, 'hover');
            }, i * 100);
        }
    }
    
    createClickSparkle(x, y) {
        this.createSparkle(x, y, 'click');
        
        // Create multiple sparkles radiating outward
        const count = 8;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const distance = 30;
            const sparkleX = x + Math.cos(angle) * distance;
            const sparkleY = y + Math.sin(angle) * distance;
            
            setTimeout(() => {
                this.createSparkle(sparkleX, sparkleY, 'click');
            }, i * 50);
        }
    }
    
    createSparkle(x, y, type) {
        const sparkle = document.createElement('div');
        sparkle.className = `sparkle sparkle-${type}`;
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        
        // Random sparkle character
        const sparkles = ['✨', '⭐', '💫', '🌟', '✦'];
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        
        document.body.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

// Initialize sparkles
window.addEventListener('load', () => {
    window.sparkleEffects = new SparkleEffects();
});
