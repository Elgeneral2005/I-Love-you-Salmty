// Screenshot Protection & Watermark
class Protection {
    constructor() {
        this.init();
    }
    
    init() {
        this.createWatermark();
        this.preventScreenshot();
        this.preventRightClick();
    }
    
    createWatermark() {
        const watermark = document.createElement('div');
        watermark.className = 'watermark';
        watermark.textContent = 'Made with ❤️ for Salma by Muhammad';
        document.body.appendChild(watermark);
    }
    
    preventScreenshot() {
        // Detect screenshot attempts (works on some browsers)
        document.addEventListener('keyup', (e) => {
            // PrintScreen key
            if (e.key === 'PrintScreen') {
                navigator.clipboard.writeText('');
                this.showProtectionMessage();
            }
        });
        
        // Detect browser screenshot tools
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'S' || e.key === 's')) {
                e.preventDefault();
                this.showProtectionMessage();
            }
        });
    }
    
    preventRightClick() {
        // Prevent right-click context menu
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.showProtectionMessage();
        });
    }
    
    showProtectionMessage() {
        const message = document.createElement('div');
        message.className = 'protection-toast';
        message.innerHTML = '💕 This is a private gift for Salma 💕';
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            message.classList.remove('show');
            setTimeout(() => message.remove(), 300);
        }, 2000);
    }
}

// Initialize protection
window.addEventListener('load', () => {
    window.protection = new Protection();
});
