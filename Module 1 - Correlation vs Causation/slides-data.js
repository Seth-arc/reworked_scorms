// Slide content extracted from the original Storyline data
const slidesData = [
    {
        id: 1,
        title: "Correlation vs. Causation",
        content: `
            <div class="slide-content center">
                <img src="mobile/5Z0aWsAYAkF_DX752_DY752_CX591_CY591.png" alt="Advanced Statistical Concepts" style="width: 300px; height: 300px; margin-bottom: 30px;">
                <h1>Correlation vs. Causation</h1>
                <p class="subtitle">Understanding the difference between statistical relationships</p>
            </div>
        `,
        audio: "story_content/slide01-title.mp3",
        duration: 20000
    },
    {
        id: 2,
        title: "Introduction",
        content: `
            <div class="slide-content">
                <h2>Introduction</h2>
                <p>Correlation and causation are two distinct concepts that describe different types of relationships. Distinguishing between these concepts is crucial for accurate data interpretation and informed decision-making.</p>
                <div class="highlight">
                    <p><strong>Key Point:</strong> Understanding the difference between correlation and causation helps prevent misinterpretation of statistical data and leads to better research conclusions.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide02-introduction.mp3",
        duration: 25000
    },
    {
        id: 3,
        title: "Correlation Introduction",
        content: `
            <div class="slide-content">
                <h2>What is Correlation?</h2>
                <p>Correlation is a statistical measure that describes the extent to which two variables fluctuate together. When two variables are correlated, they tend to change in a predictable pattern relative to each other.</p>
                <ul>
                    <li><strong>Positive correlation:</strong> As one variable increases, the other tends to increase</li>
                    <li><strong>Negative correlation:</strong> As one variable increases, the other tends to decrease</li>
                    <li><strong>No correlation:</strong> No predictable relationship between the variables</li>
                </ul>
                <div class="highlight">
                    <p><strong>Important:</strong> Correlation does not imply causation - just because two variables move together doesn't mean one causes the other.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide03-what-is-correlation.mp3",
        duration: 30000
    },
    {
        id: 4,
        title: "Correlation Formula",
        content: `
            <div class="slide-content">
                <h2>Correlation Formula</h2>
                <p>The correlation coefficient (r) measures the strength and direction of a linear relationship between two variables. It ranges from -1 to +1.</p>
                <div class="formula">
                    r = Σ[(xi - x̄)(yi - ȳ)] / √[Σ(xi - x̄)² × Σ(yi - ȳ)²]
                </div>
                <ul>
                    <li><strong>r = +1:</strong> Perfect positive correlation</li>
                    <li><strong>r = 0:</strong> No linear correlation</li>
                    <li><strong>r = -1:</strong> Perfect negative correlation</li>
                </ul>
                <p>Values closer to +1 or -1 indicate stronger relationships, while values closer to 0 indicate weaker relationships.</p>
            </div>
        `,
        audio: "story_content/slide04-understanding-correlation.mp3",
        duration: 35000
    },
    {
        id: 5,
        title: "Correlation Formula (Detailed)",
        content: `
            <div class="slide-content">
                <h2>Understanding the Correlation Formula</h2>
                <div class="formula">
                    <p>Pearson Correlation Coefficient</p>
                    <p style="font-size: 24px; margin: 20px 0;">r = Σ[(xi - x̄)(yi - ȳ)] / √[Σ(xi - x̄)² × Σ(yi - ȳ)²]</p>
                </div>
                <p>Where:</p>
                <ul>
                    <li><strong>xi, yi:</strong> Individual data points</li>
                    <li><strong>x̄, ȳ:</strong> Means of variables x and y</li>
                    <li><strong>Σ:</strong> Sum of all values</li>
                </ul>
                <p>This formula calculates how much the variables vary together compared to how much they vary individually.</p>
            </div>
        `,
        audio: "story_content/slide05-correlation-formula.mp3",
        duration: 30000
    },
    {
        id: 6,
        title: "Correlation Animation (STATS for STEM)",
        content: `
            <div class="slide-content center">
                <h2>Correlation Visualization</h2>
                <img src="mobile/6bEnImb4Y0Z_P_19_49_680_417_DX1124_DY1124_CX680_CY418.gif" alt="Correlation animation showing different correlation strengths" style="width: 600px; height: 340px; margin: 20px auto; display: block;">
                <p>This animation demonstrates how correlation strength affects the scatter pattern of data points.</p>
                <p><em>Source: STATS for STEM</em></p>
            </div>
        `,
        audio: "story_content/slide06-correlation-animation.mp3",
        duration: 25000
    },
    {
        id: 7,
        title: "Correlation Considerations",
        content: `
            <div class="slide-content">
                <h2>Important Considerations for Correlation</h2>
                <ul>
                    <li><strong>Linearity:</strong> Correlation measures linear relationships - non-linear relationships might not be detected</li>
                    <li><strong>Outliers:</strong> Extreme values can significantly affect correlation coefficients</li>
                    <li><strong>Sample size:</strong> Larger samples generally provide more reliable correlation estimates</li>
                    <li><strong>Data quality:</strong> Measurement errors can weaken observed correlations</li>
                </ul>
                <div class="highlight">
                    <p><strong>Remember:</strong> A high correlation doesn't prove causation - there might be confounding variables or the relationship might be coincidental.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide07-correlation-considerations.mp3",
        duration: 35000
    },
    {
        id: 8,
        title: "Causation Introduction",
        content: `
            <div class="slide-content">
                <h2>What is Causation?</h2>
                <p>Causation refers to a relationship between two variables where a change in one variable directly causes a change in the other variable. Unlike correlation, causation implies a direct cause-and-effect mechanism.</p>
                <ul>
                    <li><strong>Temporal precedence:</strong> The cause must occur before the effect</li>
                    <li><strong>Covariation:</strong> The cause and effect must be correlated</li>
                    <li><strong>Non-spuriousness:</strong> The relationship cannot be explained by other variables</li>
                </ul>
                <div class="highlight">
                    <p><strong>Key Difference:</strong> While correlation shows that variables move together, causation explains why they move together.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide08-causation-introduction.mp3",
        duration: 30000
    },
    {
        id: 9,
        title: "Correlation ≠ Causation",
        content: `
            <div class="slide-content">
                <h2>Correlation Does Not Equal Causation</h2>
                <img src="mobile/6rGZH9JXzrr_DX918_DY918_CX459_CY185.jpg" alt="Examples of correlation vs causation" style="width: 400px; height: 160px; margin: 20px auto; display: block;">
                <p>This fundamental principle in statistics reminds us that:</p>
                <ul>
                    <li>Two variables can be strongly correlated without one causing the other</li>
                    <li>There might be a third variable causing both observed variables</li>
                    <li>The correlation might be purely coincidental</li>
                    <li>The relationship might be reverse causation</li>
                </ul>

            </div>
        `,
        audio: "story_content/slide09-correlation-not-causation.mp3",
        duration: 30000
    },
    {
        id: 10,
        title: "The Ice Cream Crime Wave",
        content: `
            <div class="slide-content">
                <h2>The Ice Cream Crime Wave</h2>
                <div class="compact-layout" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; height: 380px;">
                    <div class="data-section">
                        <div class="data-summary" style="background: #f8f9fa; padding: 15px; border-radius: 6px; text-align: center;">
                            <h3 style="font-size: 16px; margin-bottom: 10px;">Ice Cream vs Crime Data</h3>
                            <div style="font-size: 24px; color: #026447; font-weight: bold; margin: 10px 0;">r = +0.85</div>
                            <button id="view-data-btn" style="padding: 8px 15px; background: #026447; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">
                                View Full Data
                            </button>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">8 months of correlation data</div>
                        </div>
                        
                        <div class="explanation-cards" style="margin-top: 15px;">
                            <h4 style="font-size: 14px; margin-bottom: 8px;">Click for explanations:</h4>
                            <div class="explanation-card" data-explanation="temperature" style="background: #e8f4f0; padding: 10px; border-radius: 4px; cursor: pointer; border: 2px solid transparent; margin-bottom: 8px; font-size: 13px;">
                                Temperature Theory
                            </div>
                            <div class="explanation-card" data-explanation="causation" style="background: #fff2f2; padding: 10px; border-radius: 4px; cursor: pointer; border: 2px solid transparent; font-size: 13px;">
                                Direct Causation
                            </div>
                        </div>
                    </div>
                    
                    <div class="policy-section">
                        <div class="policy-simulator" style="background: #f0f7f4; padding: 15px; border-radius: 6px; height: 100%;">
                            <h3 style="font-size: 16px; margin-bottom: 10px;">Policy Decision</h3>
                            <p style="font-size: 13px; margin-bottom: 15px;">What policy would you recommend?</p>
                            <div class="policy-options" style="display: flex; flex-direction: column; gap: 8px;">
                                <button class="policy-btn" data-policy="ban-ice-cream" style="padding: 10px; background: #fff; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; font-size: 12px;">
                                    Ban Ice Cream Sales
                                </button>
                                <button class="policy-btn" data-policy="increase-patrols" style="padding: 10px; background: #fff; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; font-size: 12px;">
                                    Increase Summer Patrols
                                </button>
                            </div>
                            <div id="policy-result" style="margin-top: 10px; padding: 8px; border-radius: 4px; display: none; font-size: 11px; max-height: 80px; overflow-y: auto;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide10-ice-cream-exercise.mp3",
        duration: 35000
    },
    {
        id: 11,
        title: "Divorce Rate and Margarine",
        content: `
            <div class="slide-content">
                <h2>Divorce Rate and Margarine</h2>
                <div class="compact-layout" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; height: 380px;">
                    <div class="chart-section">
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; height: 100%;">
                            <div style="text-align: center; margin-bottom: 15px;">
                                <strong style="font-size: 14px;">Maine Divorce vs. US Margarine (2000-2009)</strong><br>
                                <span style="color: #026447; font-size: 20px; font-weight: bold;">r = +0.93</span>
                            </div>
                            <button id="view-chart-btn" style="padding: 8px 15px; background: #026447; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; margin-bottom: 15px;">
                                View Detailed Charts
                            </button>
                            
                            <div class="correlation-tester" style="border-top: 1px solid #ddd; padding-top: 15px;">
                                <h4 style="font-size: 14px; margin-bottom: 8px;">Test Correlation Strength</h4>
                                <div style="display: flex; align-items: center; gap: 10px; margin: 10px 0;">
                                    <span style="font-size: 12px;">r:</span>
                                    <input type="range" id="correlation-slider" min="0" max="100" value="93" style="flex: 1; height: 20px;">
                                    <span id="correlation-value" style="font-weight: bold; color: #026447; font-size: 14px;">0.93</span>
                                </div>
                                <div id="correlation-feedback" style="padding: 8px; border-radius: 4px; font-size: 11px; background: #026447; color: white; max-height: 60px; overflow-y: auto;">
                                    This extremely high correlation suggests a very strong relationship - but is it meaningful?
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mechanism-section">
                        <div class="causal-mechanism-quiz" style="background: #f0f7f4; padding: 15px; border-radius: 6px; height: 100%;">
                            <h3 style="font-size: 16px; margin-bottom: 10px;">Find the Mechanism</h3>
                            <p style="font-size: 12px; margin-bottom: 15px;">How could margarine affect Maine divorces?</p>
                            <div class="mechanism-options" style="display: flex; flex-direction: column; gap: 8px;">
                                <div class="mechanism-card" data-mechanism="chemical" style="padding: 8px; background: white; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; font-size: 11px;">
                                    Chemical Effect
                                </div>
                                <div class="mechanism-card" data-mechanism="economic" style="padding: 8px; background: white; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; font-size: 11px;">
                                    Economic Factor
                                </div>
                                <div class="mechanism-card" data-mechanism="spurious" style="padding: 8px; background: white; border: 2px solid #ddd; border-radius: 4px; cursor: pointer; font-size: 11px;">
                                    Spurious Correlation
                                </div>
                            </div>
                            <div id="mechanism-result" style="margin-top: 10px; padding: 8px; border-radius: 4px; display: none; font-size: 10px; max-height: 80px; overflow-y: auto;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide11-margarine-exercise.mp3",
        duration: 30000
    },
    {
        id: 12,
        title: "Movie Box Office vs. Swimming Pool Deaths",
        content: `
            <div class="slide-content">
                <h2>Nicolas Cage Movies and Pool Deaths</h2>
                <div class="compact-layout" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; height: 380px;">
                    <div class="timeline-section">
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; height: 100%;">
                            <div style="text-align: center; margin-bottom: 15px;">
                                <strong style="font-size: 14px;">Nicolas Cage Movies vs Pool Deaths</strong><br>
                                <span style="color: #026447; font-size: 20px; font-weight: bold;">r = +0.67</span>
                            </div>
                            <button id="view-timeline-btn" style="padding: 8px 15px; background: #026447; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px; margin-bottom: 15px;">
                                View Year-by-Year Data
                            </button>
                            
                            <div class="correlation-generator" style="border-top: 1px solid #ddd; padding-top: 15px;">
                                <h4 style="font-size: 14px; margin-bottom: 8px;">Random Correlations</h4>
                                <button id="generate-correlation" style="padding: 8px 12px; background: #026447; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px; width: 100%;">
                                    Generate Absurd Correlation
                                </button>
                                <div id="random-correlation" style="background: #f0f7f4; padding: 8px; border-radius: 4px; margin-top: 8px; display: none; font-size: 10px; max-height: 60px; overflow-y: auto;">
                                    <div id="correlation-text"></div>
                                </div>
                        </div>
                        </div>
                    </div>
                    
                    <div class="mechanism-section">
                        <div class="mechanism-builder" style="background: #f0f7f4; padding: 15px; border-radius: 6px; height: 100%;">
                            <h3 style="font-size: 16px; margin-bottom: 10px;">Build Causal Chain</h3>
                            <p style="font-size: 12px; margin-bottom: 15px;">Create a mechanism between movies and deaths:</p>
                            
                            <div class="causal-selectors" style="display: flex; flex-direction: column; gap: 8px;">
                                <div style="display: flex; align-items: center; gap: 8px; font-size: 11px;">
                                    <span style="background: #d93025; color: white; padding: 4px 8px; border-radius: 8px;">Movie</span>
                                    <span>→</span>
                                    <select id="mechanism-step1" style="padding: 4px; border: 1px solid #ddd; border-radius: 3px; font-size: 11px; flex: 1;">
                                        <option value="">Choose...</option>
                                        <option value="excitement">Excitement</option>
                                        <option value="depression">Depression</option>
                                        <option value="distraction">Distraction</option>
                                    </select>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px; font-size: 11px;">
                                    <span>Then</span>
                                    <span>→</span>
                                    <select id="mechanism-step2" style="padding: 4px; border: 1px solid #ddd; border-radius: 3px; font-size: 11px; flex: 1;">
                                        <option value="">Choose action...</option>
                                        <option value="swim-more">Swim more</option>
                                        <option value="swim-recklessly">Swim recklessly</option>
                                        <option value="ignore-safety">Ignore safety</option>
                                    </select>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px; font-size: 11px;">
                                    <span>Results in</span>
                                    <span>→</span>
                                    <span style="background: #026447; color: white; padding: 4px 8px; border-radius: 8px;">Deaths</span>
                                </div>
                            </div>
                            
                            <button id="test-mechanism" style="padding: 8px 12px; background: #026447; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px; margin-top: 15px; width: 100%;">
                                Test This Mechanism
                            </button>
                            <div id="mechanism-feedback" style="margin-top: 10px; padding: 8px; border-radius: 4px; font-size: 10px; display: none; max-height: 80px; overflow-y: auto;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide12-nicolas-cage-exercise.mp3",
        duration: 30000
    },
    {
        id: 13,
        title: "Results Slide",
        content: `
            <div class="slide-content center">
                <h2>Quiz Results</h2>
                <div id="results-container" style="background: #f8f9fa; padding: 40px; border-radius: 8px; margin: 40px 0;">
                    <div id="score-display" style="font-size: 24px; margin-bottom: 20px; font-weight: bold;">
                        Your Score: <span id="final-score">--</span>%
                    </div>
                    <div id="feedback-message" style="font-size: 16px; margin-bottom: 20px;">
                        <!-- Feedback will be inserted here -->
                    </div>
                    <div id="review-answers" style="margin-top: 20px;">
                        <!-- Answer review will be inserted here -->
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide13-results.mp3",
        duration: 25000
    },
    {
        id: 14,
        title: "Thank You",
        content: `
            <div class="slide-content center">
                <h1>Thank You!</h1>
                <p style="font-size: 20px; margin: 40px 0;">You have completed the "Correlation vs. Causation" presentation.</p>
                <div style="background: #f8f9fa; padding: 30px; border-radius: 8px; margin: 40px 0;">
                    <h3>Key Takeaways:</h3>
                    <ul style="text-align: left; max-width: 500px; margin: 20px auto;">
                        <li>Correlation measures how variables move together</li>
                        <li>Causation implies a direct cause-and-effect relationship</li>
                        <li>Correlation does not prove causation</li>
                        <li>Always consider alternative explanations for correlations</li>
                    </ul>
                </div>

            </div>
        `,
        audio: "story_content/slide14-thank-you.mp3",
        duration: 40000
    }
];

// Export for use in presentation.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = slidesData;
}
