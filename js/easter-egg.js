// Secret Easter Egg Controller
class EasterEgg {
    constructor() {
        this.secretCode = ['s', 'a', 'l', 'm', 'a'];
        this.currentInput = [];
        this.isRevealed = false;
        this.init();
    }
    
    init() {
        this.setupKeyListener();
        this.createSecretMessage();
    }
    
    setupKeyListener() {
        document.addEventListener('keydown', (e) => {
            this.currentInput.push(e.key.toLowerCase());
            
            // Keep only last 5 keys
            if (this.currentInput.length > 5) {
                this.currentInput.shift();
            }
            
            // Check if secret code matches
            if (this.currentInput.join('') === this.secretCode.join('')) {
                this.revealSecret();
            }
        });
    }
    
    createSecretMessage() {
        const container = document.createElement('div');
        container.className = 'secret-message-container';
        container.innerHTML = `
            <div class="secret-message">
                <div class="secret-close" onclick="this.parentElement.parentElement.classList.remove('revealed')">×</div>
                <h2 class="secret-title">💕 You Found The Secret! 💕</h2>
                <p class="secret-text">
                    My dearest Salma,<br><br>
                    You're not just my girlfriend, you're my best friend, 
                    my inspiration, and the reason I smile every day.<br><br>
                    This website is just a small glimpse of the infinite love 
                    I have for you.<br><br>
                    Thank you for being you. ✨
                </p>
                <p class="secret-signature">Forever yours, Muhammad 💖</p>
            </div>
        `;
        document.body.appendChild(container);
        this.container = container;
    }
    
    revealSecret() {
        if (this.isRevealed) return;
        
        this.isRevealed = true;
        this.container.classList.add('revealed');
        
        // Create confetti effect
        this.createConfetti();
        
        // Reset after closing
        setTimeout(() => {
            this.isRevealed = false;
        }, 1000);
    }
    
    createConfetti() {
        const colors = ['#e94560', '#ff6b9d', '#ffd700', '#4ecdc4'];
        const count = 50;
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.3 + 's';
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }, i * 30);
        }
    }
}

// Initialize easter egg
window.addEventListener('load', () => {
    window.easterEgg = new EasterEgg();
});
