// Performance Optimization Manager
class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    
    init() {
        this.lazyLoadImages();
        this.optimizeAnimations();
        this.deferNonCriticalCSS();
        this.preloadCriticalAssets();
    }
    
    lazyLoadImages() {
        // Lazy load images when they come into view
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    optimizeAnimations() {
        // Pause animations when page is hidden
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.style.animationPlayState = 'paused';
            } else {
                document.body.style.animationPlayState = 'running';
            }
        });
        
        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        }
    }
    
    deferNonCriticalCSS() {
        // Load non-critical CSS asynchronously
        const style = document.createElement('style');
        style.textContent = `
            /* Deferred animations */
            @keyframes deferredPulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.7; }
            }
        `;
        document.head.appendChild(style);
    }
    
    preloadCriticalAssets() {
        // Preload fonts
        const fonts = [
            'https://fonts.googleapis.com/css2?family=Satisfy&display=swap',
            'https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;600&display=swap'
        ];
        
        fonts.forEach(fontUrl => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = fontUrl;
            document.head.appendChild(link);
        });
    }
    
    // Monitor performance
    logPerformance() {
        if (window.performance) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`✨ Page loaded in ${pageLoadTime}ms`);
        }
    }
}

// Initialize performance optimizer
window.addEventListener('load', () => {
    const optimizer = new PerformanceOptimizer();
    optimizer.logPerformance();
});
