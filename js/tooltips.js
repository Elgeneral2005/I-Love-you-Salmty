// Interactive Tooltips System
class TooltipSystem {
    constructor() {
        this.tooltip = null;
        this.init();
    }
    
    init() {
        this.createTooltip();
        this.addTooltipTargets();
    }
    
    createTooltip() {
        this.tooltip = document.createElement('div');
        this.tooltip.className = 'custom-tooltip';
        document.body.appendChild(this.tooltip);
    }
    
    addTooltipTargets() {
        // Add data-tooltip attribute to elements
        const tooltipData = {
            '#playButton': 'Click to play our special song 🎵',
            '#voicePlayButton': 'Listen to my voice message 🎙️',
            '.rose-container': 'Click to watch our love bloom 🌹',
            '.envelope': 'Open to read my letter 💌',
            '.floating-music-button': 'Toggle background music 🎵',
            '.timer-number': 'Our time together keeps counting ⏰',
            '.moon-phase': 'The moon we fell in love under 🌙',
            '.polaroid-frame': 'Our precious memory 📸',
            '.signature-heart': 'Forever yours 💕'
        };
        
        Object.entries(tooltipData).forEach(([selector, text]) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.setAttribute('data-tooltip', text);
                
                element.addEventListener('mouseenter', (e) => {
                    this.showTooltip(e.target, text);
                });
                
                element.addEventListener('mouseleave', () => {
                    this.hideTooltip();
                });
                
                element.addEventListener('mousemove', (e) => {
                    this.updateTooltipPosition(e);
                });
            });
        });
    }
    
    showTooltip(target, text) {
        this.tooltip.textContent = text;
        this.tooltip.classList.add('visible');
    }
    
    hideTooltip() {
        this.tooltip.classList.remove('visible');
    }
    
    updateTooltipPosition(e) {
        const offset = 15;
        this.tooltip.style.left = e.clientX + offset + 'px';
        this.tooltip.style.top = e.clientY + offset + 'px';
    }
}

// Initialize tooltips
window.addEventListener('load', () => {
    window.tooltipSystem = new TooltipSystem();
});
