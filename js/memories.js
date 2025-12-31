// ==================== MEMORIES PAGE FUNCTIONALITY ====================

// Relationship start date
const startDate = new Date('2024-02-04T00:00:00');

// DOM Elements - Timer
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

// DOM Elements - Music Player
const musicAudio = document.getElementById('musicAudio');
const playButton = document.getElementById('playButton');
const progressFill = document.getElementById('progressFill');
const progressBar = document.getElementById('progressBar');
const vinylDisc = document.getElementById('vinylDisc');
// ✅ ADDED: New elements for the time counter
const musicCurrentTime = document.getElementById('musicCurrentTime');
const musicDuration = document.getElementById('musicDuration');

// DOM Elements - Voice Player
const voiceAudio = document.getElementById('voiceAudio');
const voicePlayButton = document.getElementById('voicePlayButton');
const voiceProgressFill = document.getElementById('voiceProgressFill');
const voiceProgress = document.getElementById('voiceProgress');
const voiceDuration = document.getElementById('voiceDuration');
const waveform = document.getElementById('waveform');

// DOM Elements - Other
const nextButton = document.getElementById('nextButton');
const heartsContainer = document.getElementById('heartsContainer');

// Track previous timer values for animation
let previousValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };

// ==================== HELPER FUNCTIONS ====================
// ✅ ADDED: Helper to format time (e.g. 125s -> "2:05")
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ==================== FLOATING HEARTS ====================
function createHeart() {
    if (!heartsContainer) return;
    
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 12) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 20000);
}

// Generate hearts continuously
setInterval(createHeart, 1500);

// Initial hearts
for (let i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 300);
}

// ==================== TIMER FUNCTIONALITY ====================
function updateTimer() {
    const now = new Date();
    const difference = now - startDate;
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // Update with flip animation if value changed
    updateNumberWithAnimation(daysElement, days, previousValues.days);
    updateNumberWithAnimation(hoursElement, hours, previousValues.hours);
    updateNumberWithAnimation(minutesElement, minutes, previousValues.minutes);
    updateNumberWithAnimation(secondsElement, seconds, previousValues.seconds);
    
    // Store current values
    previousValues = { days, hours, minutes, seconds };
}

// Animated number update
function updateNumberWithAnimation(element, newValue, oldValue) {
    if (!element) return;
    
    const formattedValue = String(newValue).padStart(element.id === 'days' ? 3 : 2, '0');
    
    if (newValue !== oldValue) {
        element.classList.add('flip');
        setTimeout(() => {
            element.textContent = formattedValue;
            element.classList.remove('flip');
        }, 300);
    } else {
        element.textContent = formattedValue;
    }
    
    // Pulse effect every second
    if (element.id === 'seconds') {
        element.classList.add('pulse');
        setTimeout(() => {
            element.classList.remove('pulse');
        }, 300);
    }
}

// Start timer
updateTimer();
setInterval(updateTimer, 1000);

// ==================== MUSIC PLAYER ====================
let isMusicPlaying = false;

if (playButton && musicAudio) {
    playButton.addEventListener('click', () => {
        if (isMusicPlaying) {
            // Pause music
            musicAudio.pause();
            playButton.innerHTML = '<span class="play-icon">▶</span>';
            if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
            isMusicPlaying = false;
        } else {
            // Play music
            musicAudio.play().then(() => {
                playButton.innerHTML = '<span class="play-icon">⏸</span>';
                if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                isMusicPlaying = true;
            }).catch(error => {
                console.error('Audio play failed:', error);
                alert('Could not play audio. Make sure:\n1. File exists at: assets/audio/song.mp3\n2. File is a valid MP3\n3. File is not corrupted');
            });
        }
    });

    // Update progress bar AND COUNTER as music plays
    musicAudio.addEventListener('timeupdate', () => {
        const current = musicAudio.currentTime;
        const duration = musicAudio.duration;

        if (duration) {
            const progress = (current / duration) * 100;
            if (progressFill) {
                progressFill.style.width = progress + '%';
            }
            // ✅ ADDED: Update the text numbers
            if (musicCurrentTime) {
                musicCurrentTime.textContent = formatTime(current);
            }
        }
    });

    // ✅ ADDED: Set duration text when metadata loads
    musicAudio.addEventListener('loadedmetadata', () => {
        if (musicDuration) {
            musicDuration.textContent = formatTime(musicAudio.duration);
        }
        console.log('✅ Music loaded! Duration:', Math.floor(musicAudio.duration), 's');
    });

    // Click on progress bar to seek
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            musicAudio.currentTime = percent * musicAudio.duration;
        });
    }

    // When audio ends
    musicAudio.addEventListener('ended', () => {
        playButton.innerHTML = '<span class="play-icon">▶</span>';
        if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
        isMusicPlaying = false;
    });

    // Audio error
    musicAudio.addEventListener('error', (e) => {
        console.error('❌ Audio loading error:', e);
        // alert('Error loading music file! Check console for details.'); 
    });
}

// ==================== VOICE PLAYER ====================
let isVoicePlaying = false;

if (voicePlayButton && voiceAudio) {
    voicePlayButton.addEventListener('click', () => {
        if (isVoicePlaying) {
            // Pause voice
            voiceAudio.pause();
            voicePlayButton.innerHTML = '<span class="play-icon">▶</span>';
            if (waveform) waveform.classList.remove('playing');
            isVoicePlaying = false;
        } else {
            // Play voice
            voiceAudio.play().catch(error => {
                console.error('Voice audio play failed:', error);
                alert('Could not play voice message. Make sure:\n1. File exists at: assets/audio/voice.mp3\n2. File is a valid MP3\n3. File is not corrupted');
            });
            voicePlayButton.innerHTML = '<span class="play-icon">⏸</span>';
            if (waveform) waveform.classList.add('playing');
            isVoicePlaying = true;
        }
    });

    // Update progress and duration
    voiceAudio.addEventListener('timeupdate', () => {
        if (voiceAudio.duration) {
            const progress = (voiceAudio.currentTime / voiceAudio.duration) * 100;
            if (voiceProgressFill) {
                voiceProgressFill.style.width = progress + '%';
            }

            // Update duration display
            const currentMinutes = Math.floor(voiceAudio.currentTime / 60);
            const currentSeconds = Math.floor(voiceAudio.currentTime % 60);
            const totalMinutes = Math.floor(voiceAudio.duration / 60);
            const totalSeconds = Math.floor(voiceAudio.duration % 60);
            
            if (voiceDuration && !isNaN(voiceAudio.duration)) {
                voiceDuration.textContent = 
                    `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}`;
            }
        }
    });

    // Click on progress bar to seek
    if (voiceProgress) {
        voiceProgress.addEventListener('click', (e) => {
            const rect = voiceProgress.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            voiceAudio.currentTime = percent * voiceAudio.duration;
        });
    }

    // When voice ends
    voiceAudio.addEventListener('ended', () => {
        voicePlayButton.innerHTML = '<span class="play-icon">▶</span>';
        if (waveform) waveform.classList.remove('playing');
        isVoicePlaying = false;
    });

    // Voice loaded successfully
    voiceAudio.addEventListener('loadeddata', () => {
        console.log('✅ Voice loaded successfully! Duration:', Math.floor(voiceAudio.duration), 'seconds');
    });

    // Voice error
    voiceAudio.addEventListener('error', (e) => {
        console.error('❌ Voice loading error:', e);
        // alert('Error loading voice file!');
    });
}

// ==================== MOON PHASE ====================
function calculateMoonPhase(date) {
    const knownNewMoon = new Date('2000-01-06T18:14:00Z');
    const synodicMonth = 29.530588853; // days
    
    const diff = (date - knownNewMoon) / (1000 * 60 * 60 * 24);
    const phase = (diff % synodicMonth) / synodicMonth;
    
    return phase;
}

function getMoonPhaseName(phase) {
    if (phase < 0.03 || phase >= 0.97) return 'New Moon';
    if (phase < 0.22) return 'Waxing Crescent';
    if (phase < 0.28) return 'First Quarter';
    if (phase < 0.47) return 'Waxing Gibbous';
    if (phase < 0.53) return 'Full Moon';
    if (phase < 0.72) return 'Waning Gibbous';
    if (phase < 0.78) return 'Last Quarter';
    return 'Waning Crescent';
}

// Calculate moon phase for start date
const moonPhaseValue = calculateMoonPhase(startDate);
const moonPhaseName = getMoonPhaseName(moonPhaseValue);

const moonNameElement = document.getElementById('moonName');
const moonPhaseElement = document.getElementById('moonPhase');

if (moonNameElement) {
    moonNameElement.textContent = moonPhaseName;
}

if (moonPhaseElement) {
    const shadow = moonPhaseElement.querySelector('.moon-shadow');
    if (shadow) {
        const shadowWidth = Math.abs((moonPhaseValue - 0.5) * 2) * 100;
        shadow.style.width = shadowWidth + '%';
        
        if (moonPhaseValue < 0.5) {
            shadow.style.left = 'auto';
            shadow.style.right = '0';
        } else {
            shadow.style.left = '0';
            shadow.style.right = 'auto';
        }
    }
}

// ==================== PROGRESSIVE REVEAL ====================
const sections = document.querySelectorAll('.memory-section');
let currentSection = 0;

function revealNextSection() {
    if (currentSection < sections.length) {
        sections[currentSection].classList.add('visible');
        currentSection++;
        setTimeout(revealNextSection, 800);
    } else {
        // All sections revealed, show next button
        setTimeout(() => {
            if (nextButton) nextButton.classList.add('visible');
        }, 1000);
    }
}

// Start revealing sections after page load
window.addEventListener('load', () => {
    setTimeout(revealNextSection, 500);
});

// ==================== NEXT BUTTON ====================
if (nextButton) {
    nextButton.addEventListener('click', () => {
        window.location.href = 'final.html';
    });
}

// ==================== PAGE LOAD ANIMATION ====================
document.body.style.opacity = '0';
setTimeout(() => {
    document.body.style.transition = 'opacity 1s ease-in';
    document.body.style.opacity = '1';
}, 100);

// ==================== DEBUG INFO ====================
console.log('🎵 Memories Page Loaded');
console.log('📅 Start Date:', startDate);
console.log('🌙 Moon Phase:', moonPhaseName);
console.log('🎵 Music Audio Element:', musicAudio ? '✅ Found' : '❌ Missing');
console.log('🎤 Voice Audio Element:', voiceAudio ? '✅ Found' : '❌ Missing');
