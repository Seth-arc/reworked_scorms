// Presentation Controller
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
        // Don't load slide 0 since it's pre-rendered in HTML
        // Just initialize the state and UI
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
            // Set initial volume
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
        
        // Add a test audio button for debugging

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

        // Handle interactive exercises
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
            console.log('Loading audio:', slide.audio, 'Start time:', slide.startTime, 'Duration:', slide.duration);
            audioElement.src = slide.audio;
            audioElement.load();
            
            // Audio will play from beginning since each slide has its own file
            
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
            correlation: 'correlation',
            causation: 'causation'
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
            message = '🎉 Perfect! You correctly matched all terms.';
        } else if (score >= 50) {
            message = `✅ Good job! You got ${correct} out of ${total} correct.`;
        } else {
            message = `❌ You got ${correct} out of ${total} correct. Review the concepts and try again.`;
        }

        // Create feedback element
        const feedback = document.createElement('div');
        feedback.className = 'quiz-feedback';
        feedback.style.cssText = `
            background: ${score >= 50 ? '#d4edda' : '#f8d7da'};
            border: 2px solid ${score >= 50 ? '#28a745' : '#dc3545'};
            color: ${score >= 50 ? '#155724' : '#721c24'};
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

    showQuiz() {
        document.getElementById('quiz-modal').classList.remove('hidden');
    }

    hideQuiz() {
        document.getElementById('quiz-modal').classList.add('hidden');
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
                this.hideQuiz();
                break;
        }
    }

    setupInteractiveElements() {
        // Exercise 1: Ice Cream Crime Wave interactions
        this.setupIceCreamExercise();
        
        // Exercise 2: Margarine Divorce interactions  
        this.setupMargarineExercise();
        
        // Exercise 3: Nicolas Cage interactions
        this.setupNicolasCageExercise();
    }

    setupIceCreamExercise() {
        // Handle view data button
        const viewDataBtn = document.getElementById('view-data-btn');
        if (viewDataBtn) {
            viewDataBtn.addEventListener('click', () => {
                this.showDataModal('ice-cream');
            });
        }

        // Handle explanation card clicks
        const explanationCards = document.querySelectorAll('.explanation-card');
        explanationCards.forEach(card => {
            card.addEventListener('click', () => {
                const explanation = card.dataset.explanation;
                
                // Reset all cards
                explanationCards.forEach(c => c.style.borderColor = 'transparent');
                
                // Highlight selected card and show explanation popup
                card.style.borderColor = explanation === 'temperature' ? '#026447' : '#d93025';
                this.showExplanationModal(explanation);
            });
        });

        // Handle policy decisions
        const policyBtns = document.querySelectorAll('.policy-btn');
        const policyResult = document.getElementById('policy-result');
        
        policyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const policy = btn.dataset.policy;
                policyResult.style.display = 'block';
                
                                        if (policy === 'ban-ice-cream') {
                            policyResult.style.background = '#fce8e6';
                            policyResult.style.color = '#d93025';
                            policyResult.innerHTML = '<strong>Poor Decision:</strong> Banning ice cream won\'t reduce crime because ice cream doesn\'t cause violence. You\'d anger citizens and waste resources while the real issue (hot weather) remains unaddressed.';
                        } else {
                            policyResult.style.background = '#e6f4ea';
                            policyResult.style.color = '#026447';
                            policyResult.innerHTML = '<strong>Smart Decision:</strong> Increasing patrols during hot weather addresses the actual cause of increased crime. This policy targets the real confounding variable (temperature) rather than the correlated but harmless ice cream sales.';
                        }
                
                // Reset button styles
                policyBtns.forEach(b => b.style.background = '#fff');
                btn.style.background = policy === 'ban-ice-cream' ? '#fce8e6' : '#e6f4ea';
            });
        });
    }

    setupMargarineExercise() {
        // Handle view chart button
        const viewChartBtn = document.getElementById('view-chart-btn');
        if (viewChartBtn) {
            viewChartBtn.addEventListener('click', () => {
                this.showDataModal('margarine');
            });
        }

        // Handle correlation slider
        const slider = document.getElementById('correlation-slider');
        const valueDisplay = document.getElementById('correlation-value');
        const feedback = document.getElementById('correlation-feedback');
        
        if (slider) {
            slider.addEventListener('input', (e) => {
                const value = e.target.value / 100;
                valueDisplay.textContent = value.toFixed(2);
                
                let message = '';
                let color = '';
                
                if (value >= 0.9) {
                    message = 'This extremely high correlation suggests a very strong relationship - but is it meaningful?';
                    color = '#d93025';
                } else if (value >= 0.7) {
                    message = 'Strong correlation - but remember, correlation ≠ causation!';
                    color = '#f39c12';
                } else if (value >= 0.5) {
                    message = 'Moderate correlation - could be meaningful or coincidental.';
                    color = '#026447';
                } else {
                    message = 'Weak correlation - probably not a meaningful relationship.';
                    color = '#666';
                }
                
                feedback.textContent = message;
                feedback.style.background = color;
            });
        }

        // Handle mechanism quiz
        const mechanismCards = document.querySelectorAll('.mechanism-card');
        const mechanismResult = document.getElementById('mechanism-result');
        
        mechanismCards.forEach(card => {
            card.addEventListener('click', () => {
                const mechanism = card.dataset.mechanism;
                mechanismResult.style.display = 'block';
                
                // Reset all cards
                mechanismCards.forEach(c => c.style.borderColor = '#ddd');
                
                if (mechanism === 'spurious') {
                    card.style.borderColor = '#026447';
                    mechanismResult.style.background = '#e6f4ea';
                    mechanismResult.style.color = '#026447';
                    mechanismResult.innerHTML = '<strong>Correct!</strong> This is indeed a spurious correlation - a meaningless statistical relationship found through data mining. There\'s no plausible causal mechanism connecting margarine consumption to Maine divorce rates.';
                } else {
                    card.style.borderColor = '#d93025';
                    mechanismResult.style.background = '#fce8e6';
                    mechanismResult.style.color = '#d93025';
                    mechanismResult.innerHTML = '<strong>Unlikely:</strong> While creative, this explanation lacks scientific plausibility. The correlation is most likely coincidental - a result of cherry-picking from thousands of possible variable combinations.';
                }
            });
        });
    }

    setupNicolasCageExercise() {
        // Handle view timeline button
        const viewTimelineBtn = document.getElementById('view-timeline-btn');
        if (viewTimelineBtn) {
            viewTimelineBtn.addEventListener('click', () => {
                this.showDataModal('nicolas-cage');
            });
        }

        // Random correlation generator
        const generateBtn = document.getElementById('generate-correlation');
        const correlationStrength = document.getElementById('correlation-strength');
        const randomCorrelation = document.getElementById('random-correlation');
        const correlationText = document.getElementById('correlation-text');
        
        if (generateBtn) {
            const absurdCorrelations = [
                'Number of smartphones sold vs. Bee colony collapse incidents',
                'Hours of reality TV watched vs. Pizza delivery delays',
                'Social media posts about cats vs. Stock market fluctuations',
                'Weather app downloads vs. Break-up rates on social media',
                'Coffee shop openings vs. UFO sighting reports',
                'Yoga class attendance vs. Bicycle theft rates',
                'Podcast subscriptions vs. Home garden failures',
                'Online shopping cart abandonment vs. Bird migration patterns'
            ];
            
            generateBtn.addEventListener('click', () => {
                const randomIndex = Math.floor(Math.random() * absurdCorrelations.length);
                const randomR = (Math.random() * 0.8 + 0.2).toFixed(2); // Between 0.2 and 1.0
                
                correlationText.textContent = `"${absurdCorrelations[randomIndex]}" (r = ${randomR})`;
                correlationStrength.textContent = `Correlation strength: ${randomR}`;
                randomCorrelation.style.display = 'block';
            });
        }

        // Causal mechanism builder
        const step1 = document.getElementById('mechanism-step1');
        const step2 = document.getElementById('mechanism-step2');
        const testBtn = document.getElementById('test-mechanism');
        const mechanismFeedback = document.getElementById('mechanism-feedback');
        
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                const mechanism1 = step1?.value;
                const mechanism2 = step2?.value;
                
                if (!mechanism1 || !mechanism2) {
                    mechanismFeedback.style.display = 'block';
                    mechanismFeedback.style.background = '#fce8e6';
                    mechanismFeedback.style.color = '#d93025';
                    mechanismFeedback.textContent = 'Please select both steps to complete your causal chain!';
                    return;
                }
                
                mechanismFeedback.style.display = 'block';
                mechanismFeedback.style.background = '#fff2f2';
                mechanismFeedback.style.color = '#d93025';
                mechanismFeedback.innerHTML = `<strong>Analysis:</strong> While your causal chain "${mechanism1} → ${mechanism2}" is creative, it lacks scientific plausibility. There's no evidence that Nicolas Cage movies influence swimming behavior. This correlation is most likely pure coincidence - a great example of why we need to be skeptical of patterns found through data mining!`;
            });
        }
    }

    showDataModal(type) {
        let modalContent = '';
        
        if (type === 'ice-cream') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Ice Cream Sales vs Violent Crime Data</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 20px; text-align: center; font-size: 14px;">
                            <div style="font-weight: bold; background: #026447; color: white; padding: 8px; border-radius: 3px;">Month</div>
                            <div style="font-weight: bold; background: #026447; color: white; padding: 8px; border-radius: 3px;">Ice Cream Sales</div>
                            <div style="font-weight: bold; background: #026447; color: white; padding: 8px; border-radius: 3px;">Violent Crimes</div>
                            <div style="padding: 5px;">Jan</div><div style="padding: 5px;">$12,000</div><div style="padding: 5px;">15</div>
                            <div style="padding: 5px;">Feb</div><div style="padding: 5px;">$15,000</div><div style="padding: 5px;">18</div>
                            <div style="padding: 5px;">Mar</div><div style="padding: 5px;">$25,000</div><div style="padding: 5px;">22</div>
                            <div style="padding: 5px;">Apr</div><div style="padding: 5px;">$35,000</div><div style="padding: 5px;">28</div>
                            <div style="padding: 5px;">May</div><div style="padding: 5px;">$52,000</div><div style="padding: 5px;">35</div>
                            <div style="padding: 5px;">Jun</div><div style="padding: 5px;">$68,000</div><div style="padding: 5px;">42</div>
                            <div style="padding: 5px;">Jul</div><div style="padding: 5px;">$75,000</div><div style="padding: 5px;">48</div>
                            <div style="padding: 5px;">Aug</div><div style="padding: 5px;">$71,000</div><div style="padding: 5px;">46</div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation Coefficient: r = +0.85</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Notice how both variables increase together during summer months!</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (type === 'margarine') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Maine Divorce Rate vs US Margarine Consumption</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                            <div>
                                <h4 style="text-align: center; margin-bottom: 10px; color: #d93025;">Maine Divorce Rate (per 1000)</h4>
                                <div style="display: flex; flex-direction: column; gap: 5px;">
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2000</span>
                                        <div style="width: 80px; height: 15px; background: #d93025; border-radius: 2px;"></div>
                                        <span>5.0</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2001</span>
                                        <div style="width: 78px; height: 15px; background: #d93025; border-radius: 2px;"></div>
                                        <span>4.9</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2005</span>
                                        <div style="width: 72px; height: 15px; background: #d93025; border-radius: 2px;"></div>
                                        <span>4.5</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2009</span>
                                        <div style="width: 64px; height: 15px; background: #d93025; border-radius: 2px;"></div>
                                        <span>4.0</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h4 style="text-align: center; margin-bottom: 10px; color: #f39c12;">US Margarine Consumption (lbs per person)</h4>
                                <div style="display: flex; flex-direction: column; gap: 5px;">
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2000</span>
                                        <div style="width: 70px; height: 15px; background: #f39c12; border-radius: 2px;"></div>
                                        <span>8.2</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2001</span>
                                        <div style="width: 68px; height: 15px; background: #f39c12; border-radius: 2px;"></div>
                                        <span>8.0</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2005</span>
                                        <div style="width: 56px; height: 15px; background: #f39c12; border-radius: 2px;"></div>
                                        <span>6.5</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">2009</span>
                                        <div style="width: 44px; height: 15px; background: #f39c12; border-radius: 2px;"></div>
                                        <span>5.1</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation: r = +0.93 (99.26%)</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Both variables decrease over the same time period, creating a strong correlation!</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (type === 'nicolas-cage') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Nicolas Cage Movies vs Swimming Pool Deaths</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-bottom: 20px;">
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">1999</div>
                                <div style="color: #d93025; font-size: 12px; margin: 5px 0;">Movies</div>
                                <div style="font-size: 12px;">2</div>
                                <div style="color: #026447; font-size: 12px; margin: 5px 0;">Deaths</div>
                                <div style="font-size: 12px;">109</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2000</div>
                                <div style="color: #d93025; font-size: 12px; margin: 5px 0;">Movies</div>
                                <div style="font-size: 12px;">2</div>
                                <div style="color: #026447; font-size: 12px; margin: 5px 0;">Deaths</div>
                                <div style="font-size: 12px;">102</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2004</div>
                                <div style="color: #d93025; font-size: 12px; margin: 5px 0;">Movies</div>
                                <div style="font-size: 12px;">3</div>
                                <div style="color: #026447; font-size: 12px; margin: 5px 0;">Deaths</div>
                                <div style="font-size: 12px;">161</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2007</div>
                                <div style="color: #d93025; font-size: 12px; margin: 5px 0;">Movies</div>
                                <div style="font-size: 12px;">4</div>
                                <div style="color: #026447; font-size: 12px; margin: 5px 0;">Deaths</div>
                                <div style="font-size: 12px;">164</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2009</div>
                                <div style="color: #d93025; font-size: 12px; margin: 5px 0;">Movies</div>
                                <div style="font-size: 12px;">1</div>
                                <div style="color: #026447; font-size: 12px; margin: 5px 0;">Deaths</div>
                                <div style="font-size: 12px;">74</div>
                            </div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation: r = +0.67</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Notice the pattern: more Nicolas Cage movies tend to correlate with more pool deaths!</p>
                        </div>
                    </div>
                </div>
            `;
        }
        
        this.createModal(modalContent);
    }

    showExplanationModal(type) {
        let modalContent = '';
        
        if (type === 'temperature') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Temperature Theory</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="background: #e6f4ea; padding: 20px; border-radius: 6px; margin-bottom: 15px;">
                            <h4 style="color: #026447;">Correct Explanation!</h4>
                            <p>Higher temperatures in summer months increase both ice cream sales AND aggressive behavior, leading to more violent crimes.</p>
                            <p style="margin-top: 15px;"><strong>Temperature is the confounding variable!</strong></p>
                        </div>
                        <h4>Why this makes sense:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>Hot weather increases ice cream demand</li>
                            <li>Heat also increases aggressive behavior and tempers</li>
                            <li>More people are outside during warm weather</li>
                            <li>Temperature affects both variables independently</li>
                        </ul>
                    </div>
                </div>
            `;
        } else if (type === 'causation') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Direct Causation</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="background: #fce8e6; padding: 20px; border-radius: 6px; margin-bottom: 15px;">
                            <h4 style="color: #d93025;">Incorrect Explanation</h4>
                            <p>This would mean ice cream directly causes violence. There's no plausible biological or psychological mechanism.</p>
                            <p style="margin-top: 15px;"><strong>This is a classic correlation ≠ causation example!</strong></p>
                        </div>
                        <h4>Why this doesn't work:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>No scientific evidence linking ice cream to aggression</li>
                            <li>Ice cream contains no violence-inducing chemicals</li>
                            <li>The mechanism would be biologically implausible</li>
                            <li>This confuses correlation with causation</li>
                        </ul>
                    </div>
                </div>
            `;
        }
        
        this.createModal(modalContent);
    }

    createModal(content) {
        // Remove existing modal if any
        const existingModal = document.querySelector('.exercise-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.className = 'modal exercise-modal';
        modal.style.display = 'flex';
        modal.innerHTML = content;
        
        // Add click outside to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        document.body.appendChild(modal);
    }

    // Results calculation for final slide
    updateResultsSlide() {
        if (this.currentSlide === 13) { // Results slide
            const scoreContainer = document.getElementById('final-score');
            const feedbackContainer = document.getElementById('feedback-message');
            const reviewContainer = document.getElementById('review-answers');

            const score = this.quizResults.matchingScore || 0;
            
            if (scoreContainer) {
                scoreContainer.textContent = score;
            }

            if (feedbackContainer) {
                let feedback = '';
                if (score === 100) {
                    feedback = '🎉 Excellent! You have mastered the concepts of correlation and causation.';
                } else if (score >= 80) {
                    feedback = '✅ Great job! You have a good understanding of the key concepts.';
                } else if (score >= 60) {
                    feedback = '👍 Good work! Consider reviewing the material to strengthen your understanding.';
                } else {
                    feedback = '📚 Please review the material and retake the quiz to improve your understanding.';
                }
                feedbackContainer.innerHTML = `<p>${feedback}</p>`;
            }

            if (reviewContainer && this.quizResults.matching) {
                let reviewHTML = '<h4>Your Answers:</h4><ul>';
                for (const [term, definition] of Object.entries(this.quizResults.matching)) {
                    const isCorrect = term === definition;
                    reviewHTML += `<li style="color: ${isCorrect ? 'green' : 'red'}">
                        ${term.charAt(0).toUpperCase() + term.slice(1)}: ${isCorrect ? '✓' : '✗'}
                    </li>`;
                }
                reviewHTML += '</ul>';
                reviewContainer.innerHTML = reviewHTML;
            }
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
        
        // Update results slide when navigating to it
        const originalLoadSlide = window.presentation.loadSlide;
        window.presentation.loadSlide = function(index) {
            originalLoadSlide.call(this, index);
            if (index === 13) { // Results slide
                this.updateResultsSlide();
            }
        };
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
