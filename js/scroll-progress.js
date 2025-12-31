// Scroll Progress Indicator (for Final Page)
class ScrollProgress {
    constructor() {
        // Only activate on final page
        if (!document.body.classList.contains('final-page')) {
            return;
        }
        this.init();
    }
    
    init() {
        this.createProgressBar();
        this.updateProgress();
        window.addEventListener('scroll', () => this.updateProgress());
    }
    
    createProgressBar() {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress-bar';
        document.body.appendChild(bar);
        this.bar = bar;
    }
    
    updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        
        if (this.bar) {
            this.bar.style.width = Math.min(scrollPercent, 100) + '%';
        }
    }
}

// Initialize scroll progress
window.addEventListener('load', () => {
    window.scrollProgress = new ScrollProgress();
});
