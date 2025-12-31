// Letter text content
const paragraph1Text = "Salma, from the very first moment I saw you, something inside me changed. Your smile has this quiet magic that makes everything feel lighter, and every time I look at you, I’m reminded how lucky I am that you’re mine.";

const paragraph2Text = "I love the way you care without even trying, the way you turn the simplest moments into memories, and how you understand me even when I don’t say a word. You’re not just my girlfriend — you’re my safe place, my best friend, and my favorite part of every day. I promise to always choose you, protect your heart, and stand by you no matter what.";

const letterText = `${paragraph1Text}\n\n${paragraph2Text}`;

// DOM Elements - Wait for DOM to be ready
let flowerSection, roseContainer, roseBud, envelopeSection, envelope, envelopeContainer;
let letterSection, nextButton, particlesContainer, paragraph1, paragraph2;

// Initialize after DOM loads
function initRevealPage() {
    flowerSection = document.getElementById('flowerSection');
    roseContainer = document.getElementById('roseContainer');
    roseBud = document.getElementById('roseBud');
    envelopeSection = document.getElementById('envelopeSection');
    envelope = document.getElementById('envelope');
    envelopeContainer = document.getElementById('envelopeContainer');
    letterSection = document.getElementById('letterSection');
    nextButton = document.getElementById('nextButton');
    particlesContainer = document.getElementById('particlesContainer');
    paragraph1 = document.getElementById('paragraph1');
    paragraph2 = document.getElementById('paragraph2');
    
    // Setup event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Rose click handler
    if (roseContainer) {
        roseContainer.addEventListener('click', handleRoseClick);
    }
    
    // Envelope click handler
    if (envelopeContainer) {
        envelopeContainer.addEventListener('click', handleEnvelopeClick);
    }
    
    // Next button handler
    if (nextButton) {
        nextButton.addEventListener('click', (e) => {
            // Let transitions.js handle this
            // Don't prevent default here
        });
    }
}

// Typewriter effect function
function typeWriter(element, text, speed = 30) {
    if (!element) return Promise.resolve();
    
    let i = 0;
    element.textContent = '';
    
    return new Promise((resolve) => {
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        type();
    });
}

// Create particles effect
function createParticles() {
    if (!roseBud || !particlesContainer) return;
    
    const rect = roseBud.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const angle = (Math.PI * 2 * i) / 30;
            const startX = centerX + Math.cos(angle) * 20;
            const startY = centerY + Math.sin(angle) * 20;
            
            particle.style.left = startX + 'px';
            particle.style.top = startY + 'px';
            particle.style.animationDelay = (i * 0.05) + 's';
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 3000);
        }, i * 50);
    }
}

// Create falling petals effect
function createFallingPetals() {
    const petals = ['🌸', '🌺', '🌷', '🌹'];
    const petalCount = 20;
    
    for (let i = 0; i < petalCount; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.classList.add('falling-petal');
            petal.textContent = petals[Math.floor(Math.random() * petals.length)];
            
            petal.style.left = Math.random() * 100 + '%';
            petal.style.top = '-50px';
            petal.style.animationDuration = (Math.random() * 2 + 3) + 's';
            petal.style.animationDelay = (i * 0.1) + 's';
            
            document.body.appendChild(petal);
            
            setTimeout(() => petal.remove(), 6000);
        }, i * 150);
    }
}

// Rose click handler
function handleRoseClick(e) {
    // Prevent event from bubbling to other handlers
    e.stopPropagation();
    
    console.log('Rose clicked!'); // Debug log
    
    if (!roseBud) return;
    
    // Bloom the rose
    roseBud.classList.add('bloomed');
    
    // Create particles
    setTimeout(() => {
        createParticles();
    }, 800);
    
    // Create falling petals
    setTimeout(() => {
        createFallingPetals();
    }, 1500);
    
    // Fade out flower section
    setTimeout(() => {
        if (flowerSection) {
            flowerSection.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            flowerSection.style.opacity = '0';
            flowerSection.style.transform = 'scale(0.9)';
        }
    }, 2500);
    
    // Show envelope
    setTimeout(() => {
        if (flowerSection) {
            flowerSection.style.display = 'none';
        }
        if (envelopeSection) {
            envelopeSection.style.display = 'block';
            setTimeout(() => {
                envelopeSection.style.opacity = '1';
            }, 100);
        }
    }, 3500);
}

// Envelope click handler
function handleEnvelopeClick(e) {
    // Prevent event from bubbling
    e.stopPropagation();
    
    console.log('Envelope clicked!'); // Debug log
    
    if (!envelope) return;
    
    // Open envelope
    envelope.classList.add('open');
    
    // After envelope opens, hide it and show letter
    setTimeout(() => {
        if (envelopeContainer) {
            envelopeContainer.classList.add('hidden');
        }
        if (letterSection) {
            letterSection.classList.add('active');
        }
        
        // Start typewriter effect
        setTimeout(() => {
            typeWriter(paragraph1, paragraph1Text, 25).then(() => {
                return typeWriter(paragraph2, paragraph2Text, 25);
            }).then(() => {
                // Animate signature
                const letterFrom = document.getElementById('letterFrom');
                if (letterFrom) {
                    setTimeout(() => {
                        letterFrom.classList.add('handwritten');
                    }, 500);
                }
                
                // Show next button
                setTimeout(() => {
                    if (nextButton) {
                        nextButton.classList.add('visible');
                    }
                }, 2500);
            });
        }, 500);
    }, 2000);
}

// Page load animation
window.addEventListener('load', () => {
    // Initialize the page
    initRevealPage();
    
    // Fade in animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});
