// Development Finance Data Points - Presentation Controller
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
        // Activity 1: Data Point Classification (Slide 10)
        this.setupDataClassificationActivity();
        
        // Note: SME and ESG exercises removed as slides were deleted
    }

    setupDataClassificationActivity() {
        let draggedElement = null;
        let correctAnswers = 0;
        let totalItems = 10;
        
        // Get all draggable items and drop zones
        const dragItems = document.querySelectorAll('.drag-item');
        const dropZones = document.querySelectorAll('.drop-zone');
        const checkButton = document.getElementById('check-answers');
        const resetButton = document.getElementById('reset-activity');
        const feedback = document.getElementById('activity-feedback');
        
        if (!dragItems.length) return; // Exit if not on slide 10
        
        // Setup drag functionality for items
        dragItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                draggedElement = e.target;
                e.target.style.opacity = '0.5';
            });
            
            item.addEventListener('dragend', (e) => {
                e.target.style.opacity = '1';
                draggedElement = null;
            });
        });
        
        // Setup drop functionality for zones
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.style.backgroundColor = '#e6f4ea';
            });
            
            zone.addEventListener('dragleave', (e) => {
                zone.style.backgroundColor = '#f0f7f4';
            });
            
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.style.backgroundColor = '#f0f7f4';
                
                if (draggedElement) {
                    // Remove any existing items in this zone
                    const existingItems = zone.querySelectorAll('.drag-item');
                    existingItems.forEach(item => {
                        // Move back to original container
                        document.querySelector('.draggable-items').appendChild(item);
                        // Reset styles when moving back
                        item.style.position = '';
                        item.style.top = '';
                        item.style.left = '';
                        item.style.transform = '';
                        item.style.width = '';
                        item.style.fontSize = '';
                        item.style.padding = '';
                        item.style.margin = '';
                        item.style.lineHeight = '';
                        item.style.whiteSpace = '';
                        item.style.overflow = '';
                        item.style.textOverflow = '';
                    });
                    
                    // Add the dragged item to this zone
                    zone.appendChild(draggedElement);
                    // The CSS will handle the styling for items in drop zones
                }
            });
        });
        
        // Check answers functionality
        if (checkButton) {
            checkButton.addEventListener('click', () => {
                correctAnswers = 0;
                
                dropZones.forEach(zone => {
                    const item = zone.querySelector('.drag-item');
                    if (item) {
                        const correctCategory = item.dataset.correct;
                        const zoneCategory = zone.dataset.category;
                        
                        if (correctCategory === zoneCategory) {
                            correctAnswers++;
                            zone.style.backgroundColor = '#d4edda';
                            zone.style.borderColor = '#28a745';
                        } else {
                            zone.style.backgroundColor = '#f8d7da';
                            zone.style.borderColor = '#dc3545';
                        }
                    }
                });
                
                const percentage = Math.round((correctAnswers / totalItems) * 100);
                feedback.style.display = 'block';
                
                if (percentage >= 80) {
                    feedback.style.backgroundColor = '#d4edda';
                    feedback.style.color = '#155724';
                    feedback.innerHTML = `<strong>Excellent!</strong> You got ${correctAnswers}/${totalItems} correct (${percentage}%). You have a strong understanding of development finance data points.`;
                } else if (percentage >= 60) {
                    feedback.style.backgroundColor = '#fff3cd';
                    feedback.style.color = '#856404';
                    feedback.innerHTML = `<strong>Good effort!</strong> You got ${correctAnswers}/${totalItems} correct (${percentage}%). Review the data categories to improve your understanding.`;
                } else {
                    feedback.style.backgroundColor = '#f8d7da';
                    feedback.style.color = '#721c24';
                    feedback.innerHTML = `<strong>Keep practicing!</strong> You got ${correctAnswers}/${totalItems} correct (${percentage}%). Review the presentation materials and try again.`;
                }
            });
        }
        
        // Reset functionality
        if (resetButton) {
            resetButton.addEventListener('click', () => {
                // Move all items back to original container
                const originalContainer = document.querySelector('.draggable-items');
                dragItems.forEach(item => {
                    originalContainer.appendChild(item);
                    // Reset all inline styles
                    item.style.position = '';
                    item.style.top = '';
                    item.style.left = '';
                    item.style.transform = '';
                    item.style.width = '';
                    item.style.fontSize = '';
                    item.style.padding = '';
                    item.style.margin = '';
                    item.style.lineHeight = '';
                    item.style.whiteSpace = '';
                    item.style.overflow = '';
                    item.style.textOverflow = '';
                });
                
                // Reset zone styles
                dropZones.forEach(zone => {
                    zone.style.backgroundColor = '#f0f7f4';
                    zone.style.borderColor = '#1a472a';
                });
                
                // Hide feedback
                if (feedback) {
                    feedback.style.display = 'none';
                }
                correctAnswers = 0;
            });
        }
    }

    // SME Exercise removed - slide no longer exists

    // ESG Exercise removed - slide no longer exists

    showDataModal(type) {
        let modalContent = '';
        
        if (type === 'infrastructure') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Infrastructure Investment vs Economic Growth Data</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 20px; text-align: center; font-size: 14px;">
                            <div style="font-weight: bold; background: #1a472a; color: white; padding: 8px; border-radius: 3px;">Year</div>
                            <div style="font-weight: bold; background: #1a472a; color: white; padding: 8px; border-radius: 3px;">Infrastructure Investment (%GDP)</div>
                            <div style="font-weight: bold; background: #1a472a; color: white; padding: 8px; border-radius: 3px;">GDP Growth (%)</div>
                            <div style="padding: 5px;">2018</div><div style="padding: 5px;">3.2%</div><div style="padding: 5px;">4.1%</div>
                            <div style="padding: 5px;">2019</div><div style="padding: 5px;">3.8%</div><div style="padding: 5px;">4.7%</div>
                            <div style="padding: 5px;">2020</div><div style="padding: 5px;">4.2%</div><div style="padding: 5px;">5.2%</div>
                            <div style="padding: 5px;">2021</div><div style="padding: 5px;">4.9%</div><div style="padding: 5px;">5.8%</div>
                            <div style="padding: 5px;">2022</div><div style="padding: 5px;">5.4%</div><div style="padding: 5px;">6.3%</div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation Coefficient: r = +0.78</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Strong positive correlation between infrastructure investment and economic growth.</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (type === 'sme') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Digital Financial Inclusion vs SME Growth</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                            <div>
                                <h4 style="text-align: center; margin-bottom: 10px; color: #1a472a;">Digital Inclusion Index</h4>
                                <div style="display: flex; flex-direction: column; gap: 5px;">
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q1</span>
                                        <div style="width: 60px; height: 15px; background: #1a472a; border-radius: 2px;"></div>
                                        <span>65</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q2</span>
                                        <div style="width: 70px; height: 15px; background: #1a472a; border-radius: 2px;"></div>
                                        <span>72</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q3</span>
                                        <div style="width: 78px; height: 15px; background: #1a472a; border-radius: 2px;"></div>
                                        <span>81</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q4</span>
                                        <div style="width: 85px; height: 15px; background: #1a472a; border-radius: 2px;"></div>
                                        <span>88</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h4 style="text-align: center; margin-bottom: 10px; color: #28a745;">SME Growth Rate (%)</h4>
                                <div style="display: flex; flex-direction: column; gap: 5px;">
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q1</span>
                                        <div style="width: 52px; height: 15px; background: #28a745; border-radius: 2px;"></div>
                                        <span>12.5</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q2</span>
                                        <div style="width: 64px; height: 15px; background: #28a745; border-radius: 2px;"></div>
                                        <span>15.8</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q3</span>
                                        <div style="width: 72px; height: 15px; background: #28a745; border-radius: 2px;"></div>
                                        <span>18.2</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px;">
                                        <span style="width: 40px;">Q4</span>
                                        <div style="width: 82px; height: 15px; background: #28a745; border-radius: 2px;"></div>
                                        <span>21.3</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation: r = +0.85</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Strong correlation between digital financial inclusion and SME growth rates.</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (type === 'esg') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>ESG Scores vs Portfolio Performance</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px;">
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2020</div>
                                <div style="color: #1a472a; font-size: 12px; margin: 5px 0;">ESG Score</div>
                                <div style="font-size: 12px;">72</div>
                                <div style="color: #28a745; font-size: 12px; margin: 5px 0;">Return (%)</div>
                                <div style="font-size: 12px;">8.2</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2021</div>
                                <div style="color: #1a472a; font-size: 12px; margin: 5px 0;">ESG Score</div>
                                <div style="font-size: 12px;">78</div>
                                <div style="color: #28a745; font-size: 12px; margin: 5px 0;">Return (%)</div>
                                <div style="font-size: 12px;">9.1</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2022</div>
                                <div style="color: #1a472a; font-size: 12px; margin: 5px 0;">ESG Score</div>
                                <div style="font-size: 12px;">84</div>
                                <div style="color: #28a745; font-size: 12px; margin: 5px 0;">Return (%)</div>
                                <div style="font-size: 12px;">10.5</div>
                            </div>
                            <div style="text-align: center; padding: 10px; background: #f8f9fa; border-radius: 4px;">
                                <div style="font-weight: bold;">2023</div>
                                <div style="color: #1a472a; font-size: 12px; margin: 5px 0;">ESG Score</div>
                                <div style="font-size: 12px;">89</div>
                                <div style="color: #28a745; font-size: 12px; margin: 5px 0;">Return (%)</div>
                                <div style="font-size: 12px;">11.8</div>
                            </div>
                        </div>
                        <div style="text-align: center; margin: 15px 0;">
                            <strong>Correlation: r = +0.72</strong><br>
                            <p style="margin-top: 10px; font-size: 14px;">Consistent relationship between ESG scores and portfolio returns over time.</p>
                        </div>
                    </div>
                </div>
            `;
        }
        
        this.createModal(modalContent);
    }

    showAnalysisModal(type) {
        let modalContent = '';
        
        if (type === 'direct-impact') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Direct Impact Analysis</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="background: #d4edda; padding: 20px; border-radius: 6px; margin-bottom: 15px;">
                            <h4 style="color: #155724;">Correct Approach!</h4>
                            <p>Direct impact analysis examines the causal mechanisms by which infrastructure investment drives economic growth.</p>
                            <p style="margin-top: 15px;"><strong>Key factors to investigate:</strong></p>
                        </div>
                        <h4>Why this approach works:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>Examines productivity improvements from better infrastructure</li>
                            <li>Considers multiplier effects through supply chains</li>
                            <li>Analyzes complementary factors like institutions and skills</li>
                            <li>Evaluates both direct and indirect economic benefits</li>
                        </ul>
                    </div>
                </div>
            `;
        } else if (type === 'correlation-only') {
            modalContent = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Correlation-Based Conclusion</h3>
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div style="background: #f8d7da; padding: 20px; border-radius: 6px; margin-bottom: 15px;">
                            <h4 style="color: #721c24;">Incomplete Analysis</h4>
                            <p>Relying solely on correlation without understanding mechanisms can lead to ineffective investments.</p>
                            <p style="margin-top: 15px;"><strong>Missing elements in correlation-only approach:</strong></p>
                        </div>
                        <h4>Why this approach falls short:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>Doesn't identify which types of infrastructure matter most</li>
                            <li>Ignores the importance of implementation quality</li>
                            <li>Overlooks complementary investments needed</li>
                            <li>May lead to misallocated resources and poor outcomes</li>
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
        if (this.currentSlide === 12) { // Results slide
            const scoreContainer = document.getElementById('final-score');
            const feedbackContainer = document.getElementById('feedback-message');
            const reviewContainer = document.getElementById('review-answers');

            // Calculate a score based on interactions (simplified)
            const score = 85; // Placeholder score
            
            if (scoreContainer) {
                scoreContainer.textContent = score;
            }

            if (feedbackContainer) {
                let feedback = '';
                if (score >= 90) {
                    feedback = '🎉 Excellent! You demonstrate strong analytical thinking in development finance.';
                } else if (score >= 80) {
                    feedback = '✅ Great job! You show good understanding of data analysis principles.';
                } else if (score >= 70) {
                    feedback = '👍 Good work! Continue developing your analytical skills.';
                } else {
                    feedback = '📚 Review the concepts and practice more analytical thinking.';
                }
                feedbackContainer.innerHTML = `<p>${feedback}</p>`;
            }
        }
    }

    hideSettings() {
        const panel = document.getElementById('settings-panel');
        if (panel) {
            panel.classList.add('hidden');
        }
    }

    hideQuiz() {
        const modal = document.getElementById('quiz-modal');
        if (modal) {
            modal.classList.add('hidden');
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
            if (index === 12) { // Results slide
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
        const finalScore = 85; // Placeholder
        window.scorm.setScore(finalScore);
        window.scorm.setStatus(finalScore >= 80 ? 'completed' : 'incomplete');
        window.scorm.terminate();
    }
});
