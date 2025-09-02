// Presentation Controller for Media Integration in Data Journalism
class PresentationController {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = slidesData.length;
        this.audio = null;
        this.isAudioEnabled = true;
        this.autoAdvance = false; // Disabled by default for this presentation
        this.showCaptions = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.currentSlide = 0;
        
        // Load the first slide properly
        this.loadSlide(0);
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('prev-btn').addEventListener('click', () => this.previousSlide());
        document.getElementById('next-btn').addEventListener('click', () => this.nextSlide());

        // Volume control
        const volumeSlider = document.getElementById('volume-slider');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
            this.setVolume(volumeSlider.value);
        }

        // Play/Pause button
        const playPauseBtn = document.getElementById('play-pause-btn');
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => this.toggleAudio());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Audio events
        const audioElement = document.getElementById('slide-audio');
        if (audioElement) {
            audioElement.addEventListener('ended', () => this.onAudioEnded());
            audioElement.addEventListener('play', () => this.updatePlayPauseButton());
            audioElement.addEventListener('pause', () => this.updatePlayPauseButton());
            audioElement.addEventListener('loadstart', () => console.log('Audio loading started'));
            audioElement.addEventListener('canplay', () => console.log('Audio can start playing'));
            audioElement.addEventListener('error', (e) => {
                console.log('Audio error:', e);
            });
            audioElement.addEventListener('loadeddata', () => console.log('Audio data loaded successfully'));
        }

        // Settings panel
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.toggleSettings());
        }

        const closeSettingsBtn = document.getElementById('close-settings');
        if (closeSettingsBtn) {
            closeSettingsBtn.addEventListener('click', () => this.hideSettings());
        }

        // Auto-advance setting
        const autoAdvanceCheckbox = document.getElementById('auto-advance');
        if (autoAdvanceCheckbox) {
            autoAdvanceCheckbox.addEventListener('change', (e) => {
                this.autoAdvance = e.target.checked;
            });
        }

        // Show captions setting
        const showCaptionsCheckbox = document.getElementById('show-captions');
        if (showCaptionsCheckbox) {
            showCaptionsCheckbox.addEventListener('change', (e) => {
                this.showCaptions = e.target.checked;
            });
        }
    }

    loadSlide(index) {
        if (index < 0 || index >= this.totalSlides) return;

        const slide = slidesData[index];
        const slideContainer = document.getElementById('slide-container');

        // Always clear and reload slide content to prevent mixing
        slideContainer.innerHTML = '';

        // Create new slide element
        const slideElement = document.createElement('div');
        slideElement.className = 'slide active fade-in';
        slideElement.innerHTML = slide.content;

        slideContainer.appendChild(slideElement);

        // Update current slide
        this.currentSlide = index;

        // Handle audio if available
        this.loadAudio(slide);

        // Update UI
        this.updateProgress();
        this.updateNavigation();

        // Update slide counter
        document.getElementById('current-slide').textContent = index + 1;
        
        // Log slide change
        console.log(`Loaded slide ${index + 1}: ${slide.title}`);
    }

    loadAudio(slide) {
        const audioElement = document.getElementById('slide-audio');
        
        if (!audioElement) {
            console.log('Audio element not found');
            return;
        }
        
        if (slide.audio && slide.audio.trim() !== '') {
            console.log('🎵 Loading audio file:', slide.audio);
            
            // Clear previous audio state
            this.clearAudioSources(audioElement);
            
            // Set source directly
            audioElement.src = slide.audio;
            
            // Force load
            try {
                audioElement.load();
                console.log('🎵 Audio load initiated for:', slide.audio);
            } catch (e) {
                console.error('Failed to initiate audio load:', e);
            }
            
            this.updatePlayPauseButton();
        } else {
            this.clearAudioSources(audioElement);
            console.log('No audio for this slide');
        }
    }
    
    clearAudioSources(audioElement) {
        // Clear src attribute
        audioElement.src = '';
        
        // Clear source elements
        const sources = audioElement.querySelectorAll('source');
        sources.forEach(source => {
            source.src = '';
        });
    }

    toggleAudio() {
        const audioElement = document.getElementById('slide-audio');
        
        if (!audioElement) {
            console.log('Audio element not found');
            return;
        }
        
        if (audioElement.paused) {
            // Check if we have a valid audio source
            if (!audioElement.src || audioElement.src === '') {
                console.log('No audio source available');
                alert('No audio file is available for this slide.');
                return;
            }
            
            audioElement.play().catch(e => {
                console.error('Audio play failed:', e);
                alert('Audio playback failed: ' + e.message);
            });
        } else {
            audioElement.pause();
        }
        
        this.updatePlayPauseButton();
    }

    updatePlayPauseButton() {
        const audioElement = document.getElementById('slide-audio');
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (!playPauseBtn || !audioElement) {
            return;
        }
        
        // Check audio element state
        if (audioElement.paused) {
            playPauseBtn.textContent = '▶ Play';
        } else {
            playPauseBtn.textContent = '⏸ Pause';
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.loadSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.loadSlide(this.currentSlide - 1);
        }
    }

    updateProgress() {
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        const progressFill = document.getElementById('progress-fill');
        const totalSlidesElement = document.getElementById('total-slides');
        
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
        
        if (totalSlidesElement) {
            totalSlidesElement.textContent = this.totalSlides;
        }
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 0;
        }
        
        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        }
    }

    setVolume(value) {
        const audioElement = document.getElementById('slide-audio');
        if (audioElement) {
            audioElement.volume = value / 100;
        }
    }

    onAudioEnded() {
        console.log('Audio ended for slide', this.currentSlide + 1);
        
        if (this.autoAdvance && this.currentSlide < this.totalSlides - 1) {
            // Auto-advance to next slide after a short delay
            setTimeout(() => {
                this.nextSlide();
            }, 1000);
        }
    }

    toggleSettings() {
        const panel = document.getElementById('settings-panel');
        if (panel) {
            panel.classList.toggle('hidden');
        }
    }

    hideSettings() {
        const panel = document.getElementById('settings-panel');
        if (panel) {
            panel.classList.add('hidden');
        }
    }

    handleKeyboard(e) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextSlide();
                break;
            case ' ':
                e.preventDefault();
                this.toggleAudio();
                break;
            case 'Escape':
                this.hideSettings();
                break;
        }
    }

    // Method to go to a specific slide (useful for external control)
    goToSlide(index) {
        if (index >= 0 && index < this.totalSlides) {
            this.loadSlide(index);
        }
    }

    // Get current slide information
    getCurrentSlideInfo() {
        return {
            index: this.currentSlide,
            total: this.totalSlides,
            title: slidesData[this.currentSlide]?.title || 'Unknown',
            hasAudio: !!(slidesData[this.currentSlide]?.audio)
        };
    }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if slides data is loaded
    if (typeof slidesData !== 'undefined') {
        // Initialize presentation controller
        window.presentation = new PresentationController();
        
        console.log('Media Integration presentation initialized with', slidesData.length, 'slides');
        
        // Expose some methods globally for debugging
        window.goToSlide = (index) => window.presentation.goToSlide(index);
        window.getCurrentSlide = () => window.presentation.getCurrentSlideInfo();
        
    } else {
        console.error('Slides data not loaded - make sure slides-data.js is included before presentation.js');
    }
});

// Handle page visibility change (pause audio when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.presentation) {
        const audioElement = document.getElementById('slide-audio');
        if (audioElement && !audioElement.paused) {
            audioElement.pause();
            window.presentation.updatePlayPauseButton();
        }
    }
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    // Clean up any ongoing audio
    const audioElement = document.getElementById('slide-audio');
    if (audioElement && !audioElement.paused) {
        audioElement.pause();
    }
});
