// ==================== DOM ELEMENTS ====================
const heartsContainer = document.getElementById('heartsContainer');
const currentDateElement = document.getElementById('currentDate');
const newYearSection = document.getElementById('newYearSection');
const auroraCanvas = document.getElementById('auroraCanvas');

// ==================== NORTHERN LIGHTS ====================
let auroraContext = null;

function initAurora() {
    if (!auroraCanvas) return;
    
    auroraCanvas.width = window.innerWidth;
    auroraCanvas.height = window.innerHeight;
    auroraContext = auroraCanvas.getContext('2d');
    
    setTimeout(() => {
        auroraCanvas.classList.add('active');
    }, 1500);
    
    animateAurora();
}

function animateAurora() {
    if (!auroraContext) return;
    
    const ctx = auroraContext;
    const width = auroraCanvas.width;
    const height = auroraCanvas.height;
    
    ctx.fillStyle = 'rgba(15, 12, 41, 0.08)';
    ctx.fillRect(0, 0, width, height);
    
    const time = Date.now() * 0.0004;
    
    drawAuroraLayer(ctx, width, height, time, '#ff6b9d', 0.12, 0);
    drawAuroraLayer(ctx, width, height, time * 0.8, '#ffd700', 0.10, 60);
    drawAuroraLayer(ctx, width, height, time * 1.2, '#a855f7', 0.08, 120);
    drawAuroraLayer(ctx, width, height, time * 0.6, '#4ecdc4', 0.06, 180);
    
    requestAnimationFrame(animateAurora);
}

function drawAuroraLayer(ctx, width, height, time, color, opacity, yOffset) {
    ctx.save();
    
    const gradient = ctx.createLinearGradient(0, 0, 0, height * 0.6);
    gradient.addColorStop(0, `${color}00`);
    gradient.addColorStop(0.5, `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`);
    gradient.addColorStop(1, `${color}00`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    for (let x = 0; x <= width; x += 5) {
        const wave1 = Math.sin((x * 0.004) + time) * 100;
        const wave2 = Math.sin((x * 0.002) + time * 1.5) * 80;
        const wave3 = Math.sin((x * 0.007) + time * 0.8) * 50;
        const y = (height * 0.25) + wave1 + wave2 + wave3 + yOffset;
        ctx.lineTo(x, y);
    }
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

window.addEventListener('resize', () => {
    if (auroraCanvas) {
        auroraCanvas.width = window.innerWidth;
        auroraCanvas.height = window.innerHeight;
    }
});

// ==================== FLOATING HEARTS ====================
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 6 + 10) + 's';
    heart.style.animationDelay = Math.random() * 4 + 's';
    heart.style.fontSize = (Math.random() * 12 + 18) + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 18000);
}

setInterval(createHeart, 2000);
for (let i = 0; i < 10; i++) {
    setTimeout(createHeart, i * 400);
}

// ==================== CURRENT DATE ====================
const now = new Date();
const options = { year: 'numeric', month: 'long', day: 'numeric' };
currentDateElement.textContent = now.toLocaleDateString('en-US', options);

// ==================== NEW YEAR MESSAGE ====================
function checkNewYearDisplay() {
    const now = new Date();
    const month = now.getMonth();
    const date = now.getDate();
    
    // Show from Dec 31 onwards into January
    if ((month === 11 && date === 31) || (month === 0 && date <= 7)) {
        if (newYearSection) {
            newYearSection.style.display = 'flex';
        }
    }
}

checkNewYearDisplay();

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-fade').forEach(element => {
    observer.observe(element);
});

// ==================== SCROLL INDICATOR ====================
function createScrollIndicator() {
    const indicator = document.createElement('div');
    indicator.classList.add('scroll-indicator');
    indicator.innerHTML = '↓ Scroll to continue ↓';
    document.body.appendChild(indicator);
    
    let hasScrolled = false;
    window.addEventListener('scroll', () => {
        if (!hasScrolled && window.pageYOffset > 150) {
            indicator.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            indicator.style.opacity = '0';
            indicator.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => indicator.remove(), 800);
            hasScrolled = true;
        }
    });
}

// ==================== PAGE LOAD ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 2s ease-in';
        document.body.style.opacity = '1';
    }, 100);
    
    initAurora();
    createScrollIndicator();
});
