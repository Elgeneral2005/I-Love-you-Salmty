// Global Background Music Controller
class MusicController {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.musicButton = null;
        this.init();
    }
    
    init() {
        // Create floating music control button
        this.createMusicButton();
        
        // Initialize audio (optional - user adds their own music file)
        this.audio = new Audio('assets/background-music.mp3');
        this.audio.loop = true;
        this.audio.volume = 0.3;
    }
    
    createMusicButton() {
        const button = document.createElement('button');
        button.className = 'floating-music-button';
        button.innerHTML = '🎵';
        button.title = 'Toggle Background Music';
        button.addEventListener('click', () => this.toggle());
        document.body.appendChild(button);
        this.musicButton = button;
    }
    
    toggle() {
        if (!this.audio) {
            alert('Add your music file to assets/background-music.mp3 to enable background music! 💕');
            return;
        }
        
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        if (this.audio) {
            this.audio.play();
            this.isPlaying = true;
            this.musicButton.classList.add('playing');
            this.musicButton.innerHTML = '🔊';
        }
    }
    
    pause() {
        if (this.audio) {
            this.audio.pause();
            this.isPlaying = false;
            this.musicButton.classList.remove('playing');
            this.musicButton.innerHTML = '🔇';
        }
    }
}

// Initialize music controller when page loads
window.addEventListener('load', () => {
    window.musicController = new MusicController();
});
