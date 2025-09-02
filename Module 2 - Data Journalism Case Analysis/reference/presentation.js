// Presentation Controller for Identifying and Mitigating Bias in Data
class PresentationController {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = slidesData.length;
        this.audio = null;
        this.isAudioEnabled = true;
        this.autoAdvance = true;
        this.showCaptions = false;
        this.quizResults = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.currentSlide = 0;
        this.updateProgress();
        this.updateNavigation();
        
        // Load audio for slide 1 if it exists
        const slide = slidesData[0];
        this.loadAudio(slide);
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

        // If loading slide 0 and it's already pre-rendered, don't recreate it
        if (index === 0 && slideContainer.children.length > 0) {
            this.currentSlide = index;
        } else {
            // Clear previous slide
            slideContainer.innerHTML = '';

            // Create new slide element
            const slideElement = document.createElement('div');
            slideElement.className = 'slide active fade-in';
            slideElement.innerHTML = slide.content;

            slideContainer.appendChild(slideElement);

            // Update current slide
            this.currentSlide = index;
        }

        // Handle audio
        this.loadAudio(slide);

        // Handle quiz
        if (slide.hasQuiz) {
            this.setupQuiz(slide);
        }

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
        
        if (slide.audio) {
            console.log('Loading audio:', slide.audio);
            audioElement.src = slide.audio;
            audioElement.load();
            this.updatePlayPauseButton();
        } else {
            audioElement.src = '';
            console.log('No audio for this slide');
        }
    }

    toggleAudio() {
        const audioElement = document.getElementById('slide-audio');
        
        if (!audioElement) {
            console.log('Audio element not found');
            return;
        }
        
        if (audioElement.paused) {
            audioElement.play().catch(e => {
                console.log('Audio play failed:', e);
                alert('Audio playback failed. Please check that the audio file exists and your browser supports audio playback.');
            });
        } else {
            audioElement.pause();
        }
        
        this.updatePlayPauseButton();
    }

    updatePlayPauseButton() {
        const audioElement = document.getElementById('slide-audio');
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (!audioElement || !playPauseBtn) {
            return;
        }
        
        if (audioElement.paused) {
            playPauseBtn.textContent = '▶ Play';
        } else {
            playPauseBtn.textContent = '⏸ Pause';
        }
    }

    setupQuiz(slide) {
        if (slide.quizType === 'matching') {
            this.setupMatchingQuiz();
        }
    }

    setupMatchingQuiz() {
        const checkBtn = document.getElementById('check-matching');
        const resetBtn = document.getElementById('reset-matching');
        
        if (checkBtn) {
            checkBtn.addEventListener('click', () => this.checkMatchingAnswers());
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetMatchingQuiz());
        }

        // Setup drag and drop functionality
        this.setupMatchingDragDrop();
    }

    setupMatchingDragDrop() {
        const terms = document.querySelectorAll('[data-term]');
        const definitions = document.querySelectorAll('[data-definition]');
        
        let selectedTerm = null;
        let selectedDefinition = null;

        terms.forEach(term => {
            term.addEventListener('click', () => {
                // Remove previous selection
                terms.forEach(t => t.classList.remove('selected'));
                
                // Select current term
                term.classList.add('selected');
                selectedTerm = term;

                // Check if we can make a match
                if (selectedDefinition) {
                    this.makeMatch(selectedTerm, selectedDefinition);
                    selectedTerm = null;
                    selectedDefinition = null;
                }
            });
        });

        definitions.forEach(definition => {
            definition.addEventListener('click', () => {
                // Remove previous selection
                definitions.forEach(d => d.classList.remove('selected'));
                
                // Select current definition
                definition.classList.add('selected');
                selectedDefinition = definition;

                // Check if we can make a match
                if (selectedTerm) {
                    this.makeMatch(selectedTerm, selectedDefinition);
                    selectedTerm = null;
                    selectedDefinition = null;
                }
            });
        });
    }

    makeMatch(term, definition) {
        const termData = term.getAttribute('data-term');
        const definitionData = definition.getAttribute('data-definition');

        // Store the match
        if (!this.quizResults.matching) {
            this.quizResults.matching = {};
        }
        this.quizResults.matching[termData] = definitionData;

        // Visual feedback
        term.classList.remove('selected');
        definition.classList.remove('selected');
        term.classList.add('matched');
        definition.classList.add('matched');

        // Add connection line (simplified visual feedback)
        term.style.background = '#d4edda';
        definition.style.background = '#d4edda';
    }

    checkMatchingAnswers() {
        const correctAnswers = {
            'excluded-populations': 'excluded-populations',
            'donor-metrics': 'donor-metrics',
            'missing-voices': 'missing-voices'
        };

        let correct = 0;
        let total = Object.keys(correctAnswers).length;

        for (const [term, correctDefinition] of Object.entries(correctAnswers)) {
            if (this.quizResults.matching && this.quizResults.matching[term] === correctDefinition) {
                correct++;
                // Mark as correct
                const termElement = document.querySelector(`[data-term="${term}"]`);
                const defElement = document.querySelector(`[data-definition="${correctDefinition}"]`);
                if (termElement) termElement.classList.add('correct');
                if (defElement) defElement.classList.add('correct');
            } else {
                // Mark as incorrect
                const termElement = document.querySelector(`[data-term="${term}"]`);
                if (termElement) termElement.classList.add('incorrect');
            }
        }

        const score = Math.round((correct / total) * 100);
        this.quizResults.matchingScore = score;

        // Show feedback
        this.showQuizFeedback(score, correct, total);

        // Enable next button after quiz completion
        document.getElementById('next-btn').disabled = false;
    }

    showQuizFeedback(score, correct, total) {
        let message = '';
        if (score === 100) {
            message = '🎉 Excellent! You correctly identified all the appropriate investigative responses for development finance bias scenarios.';
        } else if (score >= 67) {
            message = `✅ Good work! You got ${correct} out of ${total} scenarios correct. You\'re developing strong bias detection skills.`;
        } else {
            message = `📚 You got ${correct} out of ${total} correct. Review the investigation techniques and try again.`;
        }

        // Create feedback element
        const feedback = document.createElement('div');
        feedback.className = 'quiz-feedback';
        feedback.style.cssText = `
            background: ${score >= 67 ? '#d4edda' : '#f8d7da'};
            border: 2px solid ${score >= 67 ? '#28a745' : '#dc3545'};
            color: ${score >= 67 ? '#155724' : '#721c24'};
            padding: 15px;
            border-radius: 8px;
            margin-top: 20px;
            text-align: center;
            font-weight: bold;
        `;
        feedback.textContent = message;

        const quizContainer = document.querySelector('.quiz-container');
        if (quizContainer) {
            quizContainer.appendChild(feedback);
        }
    }

    resetMatchingQuiz() {
        this.quizResults.matching = {};
        
        const items = document.querySelectorAll('.matching-item');
        items.forEach(item => {
            item.classList.remove('selected', 'matched', 'correct', 'incorrect');
            item.style.background = '';
        });

        // Remove feedback
        const feedback = document.querySelector('.quiz-feedback');
        if (feedback) {
            feedback.remove();
        }

        // Disable next button until quiz is completed
        document.getElementById('next-btn').disabled = true;
    }

    setupInteractiveElements() {
        // Setup bias detection exercise
        this.setupBiasDetectionExercise();
    }

    setupBiasDetectionExercise() {
        const analyzeBtn = document.getElementById('analyze-demographics');
        const checkRatesBtn = document.getElementById('check-approval-rates');
        const testFairnessBtn = document.getElementById('test-fairness');
        const resultsDiv = document.getElementById('analysis-results');

        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => {
                this.showAnalysisResults('demographics', resultsDiv);
            });
        }

        if (checkRatesBtn) {
            checkRatesBtn.addEventListener('click', () => {
                this.showAnalysisResults('approval-rates', resultsDiv);
            });
        }

        if (testFairnessBtn) {
            testFairnessBtn.addEventListener('click', () => {
                this.showAnalysisResults('fairness', resultsDiv);
            });
        }
    }

    showAnalysisResults(analysisType, resultsDiv) {
        if (!resultsDiv) return;

        let content = '';
        
        if (analysisType === 'demographics') {
            content = `
                <h4 style="color: #026447; margin-bottom: 10px;">Who Was Actually Studied?</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 10px 0;">
                    <div>
                        <strong>Geographic Coverage:</strong><br>
                        Urban: 75% | Rural: 25%<br>
                        <em>Note: 60% of target population is rural</em>
                    </div>
                    <div>
                        <strong>Participant Selection:</strong><br>
                        Self-selected volunteers: 80%<br>
                        Random sampling: 20%
                    </div>
                </div>
                <p style="color: #d93025; font-weight: bold;">🚨 Red Flag: Urban bias and self-selection bias likely inflating success rates</p>
            `;
        } else if (analysisType === 'approval-rates') {
            content = `
                <h4 style="color: #026447; margin-bottom: 10px;">How Was "Success" Defined?</h4>
                <div style="margin: 10px 0;">
                    <div style="margin: 5px 0;"><strong>Loan Repayment Rate:</strong> 85% (headline metric)</div>
                    <div style="margin: 5px 0;"><strong>But wait...</strong></div>
                    <div style="margin: 5px 0;">• Study only tracked 18 months (short-term)</div>
                    <div style="margin: 5px 0;">• 30% of borrowers took additional loans elsewhere</div>
                    <div style="margin: 5px 0;">• No data on household welfare improvements</div>
                    <div style="margin: 5px 0;">• Over-indebtedness indicators ignored</div>
                </div>
                <p style="color: #d93025; font-weight: bold;">🚨 Red Flag: Success metric favors lender interests, not borrower outcomes</p>
            `;
        } else if (analysisType === 'fairness') {
            content = `
                <h4 style="color: #026447; margin-bottom: 10px;">Whose Voices Are Missing?</h4>
                <div style="margin: 10px 0;">
                    <div style="margin: 5px 0;">• <strong>Loan defaulters:</strong> Not interviewed about reasons for default</div>
                    <div style="margin: 5px 0;">• <strong>Rejected applicants:</strong> No data on who was excluded initially</div>
                    <div style="margin: 5px 0;">• <strong>Community members:</strong> No assessment of broader social impacts</div>
                    <div style="margin: 5px 0;">• <strong>Women borrowers:</strong> Individual interviews, but husbands often present</div>
                </div>
                <div style="background: #fce8e6; padding: 10px; border-radius: 4px; margin-top: 10px;">
                    <strong>Journalist's Next Steps:</strong> Interview defaulters, rejected applicants, and conduct independent community surveys.
                </div>
            `;
        }

        resultsDiv.innerHTML = content;
        resultsDiv.style.display = 'block';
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

        // Special handling for quiz slides
        const currentSlideData = slidesData[this.currentSlide];
        if (currentSlideData.hasQuiz && !this.quizResults.matchingScore) {
            nextBtn.disabled = true;
        }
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
    // Load slides data
    const script = document.createElement('script');
    script.src = 'slides-data.js';
    script.onload = () => {
        // Initialize presentation controller
        window.presentation = new PresentationController();
        
        // Initialize SCORM controller
        window.scorm = new SCORMController();
        

    };
    document.head.appendChild(script);
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.scorm) {
        // Update final status and score
        const finalScore = window.presentation?.quizResults?.matchingScore || 0;
        window.scorm.setScore(finalScore);
        window.scorm.setStatus(finalScore >= 80 ? 'completed' : 'incomplete');
        window.scorm.terminate();
    }
});
