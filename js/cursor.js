// Custom Cursor Trail Effect
let lastTrailTime = 0;
const trailDelay = 50; // milliseconds between trails

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    
    // Throttle trail creation
    if (now - lastTrailTime < trailDelay) return;
    lastTrailTime = now;
    
    const trail = document.createElement('div');
    trail.classList.add('cursor-trail');
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    
    document.body.appendChild(trail);
    
    // Remove after animation completes
    setTimeout(() => {
        trail.remove();
    }, 800);
});
