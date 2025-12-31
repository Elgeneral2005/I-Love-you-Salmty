// Random Encouragement Messages
class EncouragementMessages {
    constructor() {
        this.messages = [
            "You make my heart skip a beat 💓",
            "Every moment with you is precious ✨",
            "You're my favorite notification 💕",
            "My love for you grows stronger every day 🌹",
            "You're the reason I smile 😊",
            "Together is my favorite place to be 💑",
            "You're my sunshine on cloudy days ☀️",
            "Forever grateful for you 🙏",
            "You complete me 💖",
            "My heart belongs to you 💝"
        ];
        this.init();
    }
    
    init() {
        // Show random message every 30 seconds
        setInterval(() => {
            this.showMessage();
        }, 30000);
        
        // Show first message after 10 seconds
        setTimeout(() => {
            this.showMessage();
        }, 10000);
    }
    
    showMessage() {
        const message = this.messages[Math.floor(Math.random() * this.messages.length)];
        
        const toast = document.createElement('div');
        toast.className = 'encouragement-toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
}

// Initialize encouragement
window.addEventListener('load', () => {
    window.encouragement = new EncouragementMessages();
});
