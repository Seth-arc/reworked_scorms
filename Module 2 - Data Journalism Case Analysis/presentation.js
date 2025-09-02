// Presentation Controller for Case Study Analysis
class PresentationController {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = slidesData.length;
        this.audio = null;
        this.isAudioEnabled = true;
        this.autoAdvance = true;
        this.showCaptions = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.currentSlide = 0;
        
        // Test audio support
        this.testAudioSupport();
        
        // Load the first slide properly
        this.loadSlide(0);
    }
    
    testAudioSupport() {
        const audio = document.createElement('audio');
        console.log('Audio support test:');
        console.log('Can play MP3:', audio.canPlayType('audio/mpeg'));
        console.log('Can play OGG:', audio.canPlayType('audio/ogg'));
        console.log('Can play WAV:', audio.canPlayType('audio/wav'));
        
        // Test if we can create a simple audio element
        const testAudio = new Audio();
        testAudio.addEventListener('error', (e) => {
            console.error('Test audio error:', e);
        });
        testAudio.addEventListener('loadstart', () => {
            console.log('Test audio can load');
        });
        
        // Try to load a data URL to test basic functionality
        testAudio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAUDhNEsuDEeiAIKIrN7fGdbAsLSKzn1XdnGgU+ltryxnggBSuBzvLYiTYIGmS57OOpTwwLUKjh8bVjHAU2jdTy0HkqBSN1xe/eizELElyx5+eqUhQLRp7g8r9gFQ8SQ7zlyHgiCCaJy+zxnnALCkiq5dV4ZhQHOJHX8tABJ15bbY97vXtjbJxRf9xJD8AAAJRA&n';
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
        audioElement.addEventListener('ended', () => this.onAudioEnded());
        audioElement.addEventListener('play', () => this.updatePlayPauseButton());
        audioElement.addEventListener('pause', () => this.updatePlayPauseButton());
        audioElement.addEventListener('loadstart', () => console.log('Audio loading started'));
        audioElement.addEventListener('canplay', () => console.log('Audio can start playing'));
        audioElement.addEventListener('error', (e) => {
            console.log('Audio error details:', {
                error: e,
                networkState: audioElement.networkState,
                readyState: audioElement.readyState,
                src: audioElement.src
            });
        });
        audioElement.addEventListener('loadeddata', () => console.log('Audio data loaded successfully'));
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

        // Handle audio
        this.loadAudio(slide);

        // Handle interactive elements
        this.setupInteractiveElements();

        // Update UI
        this.updateProgress();
        this.updateNavigation();

        // Update slide counter
        document.getElementById('current-slide').textContent = index + 1;
    }

    loadAudio(slide) {
        const audioElement = document.getElementById('slide-audio');
        
        if (slide.audio && slide.audio.trim() !== '') {
            console.log('🎵 Loading audio file:', slide.audio);
            
            // Clear previous TTS script and audio state
            this.currentTTSScript = null;
            speechSynthesis.cancel(); // Stop any current TTS
            
            // Clear previous event listeners to avoid duplicates
            this.clearAudioEventListeners(audioElement);
            

            
            // Try to load audio with multiple format support
            this.loadAudioWithFallback(slide.audio, audioElement);
            
            this.updatePlayPauseButton();
        } else {
            this.clearAudioSources(audioElement);
            this.currentTTSScript = null;
            speechSynthesis.cancel();

            console.log('No audio for this slide');
        }
    }
    
    loadAudioWithFallback(audioPath, audioElement) {
        // Clear previous sources and reset element
        this.clearAudioSources(audioElement);
        audioElement.src = '';
        
        console.log('🔄 Loading audio:', audioPath);
        
        // Set up event listeners
        const onCanPlay = () => {
            console.log('✅ Audio ready to play:', audioPath);

            this.clearAudioEventListeners(audioElement);
        };
        
        const onLoadedData = () => {
            console.log('📦 Audio data loaded:', audioPath);

        };
        
        const onError = (e) => {
            console.error('❌ Audio load failed:', audioPath, e);
            const errorCode = audioElement.error ? audioElement.error.code : 'Unknown';
            const errorMessage = this.getAudioErrorMessage(errorCode);
            
            console.log('Trying TTS fallback due to audio error');
            
            // Clear the failed audio
            audioElement.src = '';
            this.clearAudioEventListeners(audioElement);
            
            // Only set up TTS if explicitly requested by user

            console.log('Audio file failed to load. User can manually choose TTS if needed.');
        };
        
        const onLoadStart = () => {
            console.log('⏳ Audio loading started:', audioPath);

        };
        
        // Add event listeners
        audioElement.addEventListener('loadstart', onLoadStart);
        audioElement.addEventListener('loadeddata', onLoadedData);
        audioElement.addEventListener('canplay', onCanPlay);
        audioElement.addEventListener('error', onError);
        
        // Store listeners for cleanup
        audioElement._slideListeners = [
            { event: 'loadstart', handler: onLoadStart },
            { event: 'loadeddata', handler: onLoadedData },
            { event: 'canplay', handler: onCanPlay },
            { event: 'error', handler: onError }
        ];
        
        // Set source directly - simplest and most reliable method
        audioElement.src = audioPath;
        
        // Force load
        try {
            audioElement.load();
            console.log('🎵 Audio load initiated for:', audioPath);
        } catch (e) {
            console.error('Failed to initiate audio load:', e);
            onError(e);
        }
    }
    
    tryMultipleSourceElements(basePath, formats, audioElement) {
        const sources = audioElement.querySelectorAll('source');
        let sourcesSet = 0;
        
        formats.forEach((format, index) => {
            if (sources[index]) {
                const audioFile = basePath + format.ext;
                sources[index].src = audioFile;
                sources[index].type = format.type;
                sourcesSet++;
                console.log(`Set source ${index}: ${audioFile} (${format.type})`);
            }
        });
        
        return sourcesSet > 0;
    }
    
    clearAudioSources(audioElement) {
        // Clear src attribute
        audioElement.src = '';
        
        // Clear source elements
        const sources = audioElement.querySelectorAll('source');
        sources.forEach(source => {
            source.src = '';
        });
        
        // Clear any existing listeners
        this.clearAudioEventListeners(audioElement);
    }
    
    canUseSpeechSynthesis() {
        return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    }
    
    setupTextToSpeechFallback(audioPath) {
        if (!this.canUseSpeechSynthesis()) {
            console.log('Speech synthesis not available');
            return false;
        }
        
        // Get the slide data to find the script
        const currentSlide = slidesData[this.currentSlide];
        const script = this.getAudioScriptForSlide(currentSlide);
        
        if (script) {
            this.currentTTSScript = script;
            console.log('TTS fallback ready for:', audioPath);

            return true;
        }
        
        console.log('No TTS script available for slide');
        return false;
    }
    
    getAudioScriptForSlide(slide) {
        // Map of slide IDs to their audio scripts
        const scripts = {
            1: "Welcome to our comprehensive exploration of Data Journalism in Action. I'm excited to guide you through four groundbreaking case studies that demonstrate how modern journalism is transforming through technology and data-driven storytelling.",
            2: "Before we dive in, let me give you a roadmap for what to look for in each story. Think of yourself as a detective examining evidence.",
            3: "Our first case study takes us to one of the most dangerous assignments in modern journalism. In 2016, photographer Daniel Berehulak spent 35 nights documenting President Duterte's war on drugs in the Philippines.",
            4: "Now you'll access the actual New York Times story, and I want you to experience it as both a reader and an analyst.",
            5: "From the Philippines, we travel to Lagos, Nigeria, where we encounter a completely different model of data journalism.",
            6: "As you explore The Guardian's coverage, contrast this approach with the New York Times piece.",
            7: "Our third case study shifts from street-level documentation to geopolitical analysis.",
            8: "The SCMP interactive demonstrates how data journalism can serve as a bridge between local and global perspectives.",
            9: "Our final case study represents the cutting edge of computational journalism.",
            10: "The Pudding's approach will feel different from our previous examples because it's algorithmically driven.",
            11: "Now let's synthesize what we've learned about the evolution of data journalism.",
            12: "These case studies reveal that data journalism isn't just about using spreadsheets and making charts."
        };
        
        return scripts[slide.id] || null;
    }
    
    clearAudioEventListeners(audioElement) {
        if (audioElement._slideListeners) {
            audioElement._slideListeners.forEach(listener => {
                audioElement.removeEventListener(listener.event, listener.handler);
            });
            audioElement._slideListeners = null;
        }
    }
    
    isPlaceholderFile(audioPath) {
        // This would need server-side verification in real scenario
        // For now, we'll assume files exist and are valid unless we detect errors
        return false;
    }
    
    getAudioErrorMessage(errorCode) {
        const errorMessages = {
            1: 'MEDIA_ERR_ABORTED - Playback aborted',
            2: 'MEDIA_ERR_NETWORK - Network error while loading',
            3: 'MEDIA_ERR_DECODE - Error decoding audio file',
            4: 'MEDIA_ERR_SRC_NOT_SUPPORTED - Audio format not supported'
        };
        return errorMessages[errorCode] || `Unknown error (${errorCode})`;
    }
    


    toggleAudio() {
        const audioElement = document.getElementById('slide-audio');
        
        if (!audioElement) {
            console.log('Audio element not found');
            return;
        }
        
        console.log('Toggle audio called. Current state:', {
            paused: audioElement.paused,
            src: audioElement.src,
            readyState: audioElement.readyState,
            networkState: audioElement.networkState,
            duration: audioElement.duration,
            hasTTSFallback: !!this.currentTTSScript
        });
        
        if (audioElement.paused) {
            // Check if we have a valid audio source
            if (!audioElement.src || audioElement.src === '') {
                console.log('No audio source available');
                alert('No audio file is available for this slide.');
                return;
            }
            
            audioElement.play().catch(e => {
                console.error('Audio play failed:', e);
                console.error('Audio element state:', {
                    error: audioElement.error,
                    networkState: audioElement.networkState,
                    readyState: audioElement.readyState,
                    src: audioElement.src
                });
                
                // Try TTS fallback if available
                if (this.currentTTSScript) {
                    console.log('Attempting TTS fallback after audio failure');
                    this.toggleTextToSpeech();
                } else {
                    alert('Audio playback failed. Error: ' + e.message + '. No audio fallback available.');
                }
            });
        } else {
            audioElement.pause();
        }
        
        this.updatePlayPauseButton();
    }
    
    hasValidAudioSources(audioElement) {
        const sources = audioElement.querySelectorAll('source');
        return Array.from(sources).some(source => source.src && source.src.trim() !== '');
    }
    
    toggleTextToSpeech() {
        if (!this.canUseSpeechSynthesis() || !this.currentTTSScript) {
            console.log('Text-to-speech not available');
            return;
        }
        
        // Stop any existing speech
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
            this.updatePlayPauseButton();
            return;
        }
        
        // Create and configure speech utterance
        const utterance = new SpeechSynthesisUtterance(this.currentTTSScript);
        utterance.rate = 0.9; // Slightly slower for better comprehension
        utterance.pitch = 1.0;
        utterance.volume = 0.8;
        
        // Set up event listeners
        utterance.onstart = () => {
            console.log('TTS started');

            this.updatePlayPauseButton();
        };
        
        utterance.onend = () => {
            console.log('TTS ended');

            this.updatePlayPauseButton();
            
            // Auto-advance if enabled
            if (this.autoAdvance && this.currentSlide < this.totalSlides - 1) {
                setTimeout(() => {
                    this.nextSlide();
                }, 1000);
            }
        };
        
        utterance.onerror = (e) => {
            console.error('TTS error:', e);

            this.updatePlayPauseButton();
        };
        
        // Start speaking
        speechSynthesis.speak(utterance);
        this.updatePlayPauseButton();
    }

    updatePlayPauseButton() {
        const audioElement = document.getElementById('slide-audio');
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (!playPauseBtn) {
            return;
        }
        
        // Check audio element state
        if (!audioElement || audioElement.paused) {
            playPauseBtn.textContent = '▶ Play';
        } else {
            playPauseBtn.textContent = '⏸ Pause';
        }
    }

    setupInteractiveElements() {
        // Setup iframe error handling
        this.setupIframeErrorHandling();
    }

    setupIframeErrorHandling() {
        const iframes = document.querySelectorAll('.story-iframe');
        iframes.forEach(iframe => {
            iframe.addEventListener('error', () => {
                console.log('Iframe failed to load:', iframe.src);
                const fallbackElement = iframe.parentElement.querySelector('.iframe-fallback');
                if (fallbackElement) {
                    fallbackElement.style.display = 'block';
                }
            });
            
            // Add load event to confirm successful loading
            iframe.addEventListener('load', () => {
                console.log('Iframe loaded successfully:', iframe.src);
                // Hide fallback if iframe loads successfully
                const fallbackElement = iframe.parentElement.querySelector('.iframe-fallback');
                if (fallbackElement) {
                    fallbackElement.style.display = 'none';
                }
            });
            
            // Show fallback after a timeout if iframe doesn't load
            setTimeout(() => {
                try {
                    // Check if iframe has loaded content or if there's an access error
                    if (iframe.src && (!iframe.contentDocument || iframe.contentDocument.location.href === 'about:blank')) {
                        const fallbackElement = iframe.parentElement.querySelector('.iframe-fallback');
                        if (fallbackElement && fallbackElement.style.display !== 'block') {
                            console.log('Iframe timeout or access denied, showing fallback for:', iframe.src);
                            fallbackElement.style.display = 'block';
                        }
                    }
                } catch (e) {
                    // Cross-origin access denied - show fallback
                    const fallbackElement = iframe.parentElement.querySelector('.iframe-fallback');
                    if (fallbackElement) {
                        console.log('Cross-origin access denied, showing fallback for:', iframe.src);
                        fallbackElement.style.display = 'block';
                    }
                }
            }, 8000); // 8 second timeout
        });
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
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('total-slides').textContent = this.totalSlides;
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        prevBtn.disabled = this.currentSlide === 0;
        nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
    }

    setVolume(value) {
        const audioElement = document.getElementById('slide-audio');
        audioElement.volume = value / 100;
    }

    onAudioEnded() {
        if (this.autoAdvance && this.currentSlide < this.totalSlides - 1) {
            // Auto-advance to next slide after a short delay
            setTimeout(() => {
                this.nextSlide();
            }, 1000);
        }
    }

    toggleSettings() {
        const panel = document.getElementById('settings-panel');
        panel.classList.toggle('hidden');
    }

    hideSettings() {
        document.getElementById('settings-panel').classList.add('hidden');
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
}

// SCORM API Integration (basic implementation)
class SCORMController {
    constructor() {
        this.lmsConnected = false;
        this.init();
    }

    init() {
        // Try to connect to SCORM API
        this.lmsConnected = this.findAPI();
        
        if (this.lmsConnected) {
            this.initializeSession();
        }
    }

    findAPI() {
        // Basic SCORM API detection
        if (window.API_1484_11) {
            this.api = window.API_1484_11;
            return true;
        }
        
        if (window.API) {
            this.api = window.API;
            return true;
        }

        // Look in parent frames
        let findAttempts = 0;
        let currentWindow = window;
        
        while (currentWindow.parent && currentWindow.parent !== currentWindow && findAttempts < 7) {
            findAttempts++;
            currentWindow = currentWindow.parent;
            
            if (currentWindow.API_1484_11) {
                this.api = currentWindow.API_1484_11;
                return true;
            }
            
            if (currentWindow.API) {
                this.api = currentWindow.API;
                return true;
            }
        }
        
        return false;
    }

    initializeSession() {
        if (!this.lmsConnected) return;
        
        try {
            this.api.Initialize('');
            this.setStatus('incomplete');
            this.setScore(0);
        } catch (e) {
            console.error('SCORM initialization failed:', e);
        }
    }

    setStatus(status) {
        if (!this.lmsConnected) return;
        
        try {
            this.api.SetValue('cmi.completion_status', status);
            this.api.Commit('');
        } catch (e) {
            console.error('SCORM status update failed:', e);
        }
    }

    setScore(score) {
        if (!this.lmsConnected) return;
        
        try {
            this.api.SetValue('cmi.score.raw', score.toString());
            this.api.SetValue('cmi.score.min', '0');
            this.api.SetValue('cmi.score.max', '100');
            this.api.Commit('');
        } catch (e) {
            console.error('SCORM score update failed:', e);
        }
    }

    terminate() {
        if (!this.lmsConnected) return;
        
        try {
            this.api.Terminate('');
        } catch (e) {
            console.error('SCORM termination failed:', e);
        }
    }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if slides data is loaded
    if (typeof slidesData !== 'undefined') {
        // Initialize presentation controller
        window.presentation = new PresentationController();
        
        // Initialize SCORM controller
        window.scorm = new SCORMController();
    } else {
        console.error('Slides data not loaded');
    }
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.scorm) {
        // Update final status
        window.scorm.setStatus('completed');
        window.scorm.terminate();
    }
});
