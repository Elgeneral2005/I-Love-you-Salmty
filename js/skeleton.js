// Skeleton Loading Screens
class SkeletonLoader {
    constructor() {
        this.init();
    }
    
    init() {
        // Show skeleton on page load
        this.showSkeleton();
        
        // Hide skeleton when content is ready
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hideSkeleton();
            }, 800);
        });
    }
    
    showSkeleton() {
        // Add skeleton styles if not already added
        if (!document.getElementById('skeleton-styles')) {
            this.addSkeletonStyles();
        }
    }
    
    hideSkeleton() {
        const skeletons = document.querySelectorAll('.skeleton-loader');
        skeletons.forEach(skeleton => {
            skeleton.style.transition = 'opacity 0.5s ease';
            skeleton.style.opacity = '0';
            setTimeout(() => {
                skeleton.remove();
            }, 500);
        });
    }
    
    addSkeletonStyles() {
        const style = document.createElement('style');
        style.id = 'skeleton-styles';
        style.textContent = `
            .skeleton-loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                gap: 30px;
            }
            
            .skeleton-pulse {
                width: 80%;
                max-width: 400px;
                height: 60px;
                background: linear-gradient(90deg,
                    rgba(255, 255, 255, 0.05) 25%,
                    rgba(255, 255, 255, 0.1) 50%,
                    rgba(255, 255, 255, 0.05) 75%
                );
                background-size: 200% 100%;
                animation: skeletonShimmer 1.5s infinite;
                border-radius: 12px;
            }
            
            @keyframes skeletonShimmer {
                0% {
                    background-position: -200% 0;
                }
                100% {
                    background-position: 200% 0;
                }
            }
            
            .skeleton-circle {
                width: 80px;
                height: 80px;
                border-radius: 50%;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize skeleton loader
new SkeletonLoader();
