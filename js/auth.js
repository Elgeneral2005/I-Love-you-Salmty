// Password validation configuration
const CORRECT_PASSWORD = '25/10/2005';
const CORRECT_NAME = ['salmty', 'Salmty'];

// DOM Elements
const passwordInput = document.getElementById('passwordInput');
const nameInput = document.getElementById('nameInput');
const unlockButton = document.getElementById('unlockButton');
const feedbackMessage = document.getElementById('feedbackMessage');
const heartsContainer = document.getElementById('heartsContainer');

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Generate hearts continuously
setInterval(createHeart, 2000);

// Initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 400);
}

// Validation function
function validateEntry() {
    const password = passwordInput.value.trim();
    const name = nameInput.value.trim();
    
    // Check if both fields are filled
    if (!password || !name) {
        showFeedback('Please fill in both fields, my love');
        return;
    }
    
    // Check password
    if (password !== CORRECT_PASSWORD) {
        showFeedback('That\'s not the special date... try again ❤️');
        passwordInput.value = '';
        return;
    }
    
    // Check name
    if (!CORRECT_NAME.includes(name)) {
        showFeedback('That\'s not quite right... think of your special name');
        nameInput.value = '';
        return;
    }
    
    // Success! Redirect to next page
    showFeedback('Welcome, my beautiful Salma... ❤️');
    setTimeout(() => {
        window.location.href = 'reveal.html';
    }, 1500);
}

// Show feedback message
function showFeedback(message) {
    feedbackMessage.textContent = message;
    feedbackMessage.classList.add('show');
    
    setTimeout(() => {
        feedbackMessage.classList.remove('show');
    }, 3000);
}

// Event listeners
unlockButton.addEventListener('click', validateEntry);

// Allow Enter key to submit
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') validateEntry();
});

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') validateEntry();
});
