// Page Transition Controller
class PageTransitions {
    constructor() {
        this.init();
    }
    
    init() {
        this.createTransitionOverlay();
        this.setupNavigationHandlers();
        this.fadeInCurrentPage();
    }
    
    createTransitionOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'page-transition';
        overlay.innerHTML = `
            <div class="transition-loader">
                <div class="loader-heart">💕</div>
                <p class="loader-text">Loading love...</p>
            </div>
        `;
        document.body.appendChild(overlay);
        this.overlay = overlay;
    }
    
    fadeInCurrentPage() {
        // Fade in current page on load
        setTimeout(() => {
            this.overlay.classList.remove('active');
        }, 500);
    }
    
    setupNavigationHandlers() {
        // Intercept all next button clicks for smooth transitions
        document.addEventListener('click', (e) => {
            const button = e.target.closest('.next-button, .unlock-button');
            if (button && !button.disabled) {
                e.preventDefault();
                const targetUrl = this.getTargetUrl(button);
                if (targetUrl) {
                    this.transitionToPage(targetUrl);
                }
            }
        });
    }
    
    getTargetUrl(button) {
        // Determine target page based on current page
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            return 'reveal.html';
        } else if (window.location.pathname.includes('reveal.html')) {
            return 'memories.html';
        } else if (window.location.pathname.includes('memories.html')) {
            return 'final.html';
        }
        return null;
    }
    
    transitionToPage(url) {
        // Show transition overlay
        this.overlay.classList.add('active');
        
        // Navigate after animation
        setTimeout(() => {
            window.location.href = url;
        }, 800);
    }
}

// Initialize transitions
window.addEventListener('load', () => {
    window.pageTransitions = new PageTransitions();
});
