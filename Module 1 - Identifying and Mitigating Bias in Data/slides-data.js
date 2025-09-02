// Slide content for Identifying and Mitigating Bias in Data
const slidesData = [
    {
        id: 1,
        title: "Identifying and Mitigating Bias in Data",
        content: `
            <div class="slide-content center">
                <img src="mobile/intro.jpg" alt="Development Finance Data Analysis" style="width: 300px; height: 300px; margin-bottom: 30px;">
                <h1 style="line-height: 1.5; margin-bottom: 10px;">Identifying and Mitigating Bias in Data</h1>
                <p class="subtitle" style="line-height: 1.5;">A practical guide for data journalists and civil society advocates in development finance</p>
            </div>
        `,
        audio: "story_content/slide01-title.mp3",
        duration: 20000
    },
    {
        id: 2,
        title: "Why Data Bias Matters in Development Finance",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Why Data Bias Matters in Development Finance</h2>
                <p style="line-height: 1.5;">In development finance, biased data can perpetuate inequalities, misdirect resources, and harm vulnerable populations. As journalists and advocates, identifying bias is crucial for holding institutions accountable and ensuring equitable outcomes.</p>

                <div class="bias-types-grid" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; margin: 15px 0;">
                    <div class="bias-container" style="background: #f0f7f4; padding: 12px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 14px;">Resource Allocation Bias</h4>
                        <p style="font-size: 13px; line-height: 1.4; margin: 0;">Who gets funding and who doesn't</p>
                    </div>
                    <div class="bias-container" style="background: #e8f4f0; padding: 12px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 14px;">Measurement Bias</h4>
                        <p style="font-size: 13px; line-height: 1.4; margin: 0;">How poverty and progress are defined</p>
                    </div>
                    <div class="bias-container" style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 14px;">Reporting Bias</h4>
                        <p style="font-size: 13px; line-height: 1.4; margin: 0;">What projects get highlighted or hidden</p>
                    </div>
                    <div class="bias-container" style="background: #e6f4ea; padding: 12px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 14px;">Geographic Bias</h4>
                        <p style="font-size: 13px; line-height: 1.4; margin: 0;">Urban vs. rural data representation</p>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide02-introduction.mp3",
        duration: 25000
    },
    {
        id: 3,
        title: "Common Bias Types in Development Data",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Common Bias Types in Development Data</h2>
                <p style="line-height: 1.5;">Development finance data contains specific bias patterns that can mislead policy decisions and resource allocation:</p>
                
                <div class="bias-patterns-grid" style="display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 10px; margin: 15px 0;">
                    <div class="bias-pattern-container" style="background: #f0f7f4; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 6px; font-size: 13px;">Selection Bias</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">When aid surveys exclude hard-to-reach populations (refugees, rural communities, conflict zones)</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #e8f4f0; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 6px; font-size: 13px;">Survivorship Bias</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Highlighting successful projects while hiding failed initiatives or corruption</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #f8f9fa; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 6px; font-size: 13px;">Measurement Bias</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Using Western-centric poverty metrics that don't capture local realities</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #e6f4ea; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 6px; font-size: 13px;">Reporting Bias</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Donors emphasizing positive outcomes while downplaying negative impacts</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #d4edda; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 6px; font-size: 13px;">Geographic Bias</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Urban areas over-represented due to easier data collection</p>
                    </div>
                </div>

            </div>
        `,
        audio: "story_content/slide03-types-bias.mp3",
        duration: 30000
    },
    {
        id: 4,
        title: "Selection Bias in Development Finance",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Selection Bias: The Invisible Populations</h2>
                <p style="font-size: 14px; margin-bottom: 12px; line-height: 1.5;">Development finance studies often systematically exclude the most vulnerable populations, creating dangerous blind spots that undermine policy effectiveness and resource allocation.</p>
                
                <div class="bias-examples" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; margin: 15px 0;">
                    <div class="bias-pattern-container" style="background: #fce8e6; padding: 10px; border-radius: 6px; border-left: 3px solid #d93025;">
                        <h4 style="color: #d93025; margin-bottom: 8px; font-size: 13px;">Conflict Zones</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Areas deemed too dangerous for surveys</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #f8d7da; padding: 10px; border-radius: 6px; border-left: 3px solid #d93025;">
                        <h4 style="color: #d93025; margin-bottom: 8px; font-size: 13px;">Informal Workers</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">People without formal employment records</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #f5c6cb; padding: 10px; border-radius: 6px; border-left: 3px solid #d93025;">
                        <h4 style="color: #d93025; margin-bottom: 8px; font-size: 13px;">Rural Communities</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Remote areas lacking infrastructure</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #f1b0b7; padding: 10px; border-radius: 6px; border-left: 3px solid #d93025;">
                        <h4 style="color: #d93025; margin-bottom: 8px; font-size: 13px;">Restricted Women</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Limited by cultural or safety barriers</p>
                    </div>
                </div>
                
                <div class="investigation-strategies" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; margin: 15px 0;">
                    <div class="bias-pattern-container" style="background: #e6f4ea; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 13px;">Check Methodology</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Identify missing populations in study design</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #d4edda; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 13px;">Alternative Data</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Source data from NGOs and academics</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #c3e6cb; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 13px;">Direct Interviews</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Conduct independent interviews with excluded groups</p>
                    </div>
                    <div class="bias-pattern-container" style="background: #b8dabd; padding: 10px; border-radius: 6px; border-left: 3px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 13px;">Challenge Decisions</h4>
                        <p style="font-size: 12px; line-height: 1.3; margin: 0;">Question sampling decisions in your reporting</p>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide04-selection-bias.mp3",
        duration: 30000
    },
    {
        id: 5,
        title: "Measurement Bias in Development Metrics",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Measurement Bias in Development Metrics</h2>
                <p style="line-height: 1.5;">How we measure progress and poverty shapes policy outcomes. Biased metrics can misrepresent reality and misdirect resources.</p>
                <div class="bias-scenarios" style="margin: 10px 0;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="line-height: 1.5;">Development Finance Examples:</h4>
                        <ul style="line-height: 1.5;">
                            <li><strong>Poverty metrics:</strong> $1.90/day threshold doesn't reflect local living costs</li>
                            <li><strong>Gender indicators:</strong> School enrollment ignoring quality and completion</li>
                            <li><strong>Infrastructure success:</strong> Roads built vs. roads maintained and used</li>
                            <li><strong>Health outcomes:</strong> Clinic visits vs. actual health improvements</li>
                        </ul>
                    </div>
                </div>

            </div>
        `,
        audio: "story_content/slide05-measurement-bias.mp3",
        duration: 25000
    },

    {
        id: 6,
        title: "Journalist's Toolkit: Spotting Bias in Development Data",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Your Bias Detection Toolkit</h2>
                
                <div class="toolkit-approach" style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447; margin-bottom: 12px;">
                    <h3 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Strategic Questioning Framework</h3>
                    <p style="margin: 0; font-size: 15px; line-height: 1.5;">Effective bias detection starts with asking the right questions at every stage of your investigation, from initial data review to final verification.</p>
                </div>
                
                <div class="detection-methods" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 10px 0;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Critical Questions</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Who funded this research and what are their interests?</li>
                            <li>Which populations were excluded from data collection?</li>
                            <li>How was project success or impact defined?</li>
                            <li>What timeframe does the data actually cover?</li>
                            <li>Were affected communities involved in study design?</li>
                        </ul>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Warning Signs</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Perfect outcomes with zero reported challenges</li>
                            <li>Data collection limited to accessible urban areas</li>
                            <li>Success metrics that favor donor preferences</li>
                            <li>No breakdown by gender, ethnicity, or income level</li>
                            <li>Missing baseline data for impact comparison</li>
                        </ul>
                    </div>
                </div>
                

            </div>
        `,
        audio: "story_content/slide08-detection.mp3",
        duration: 30000
    },
    {
        id: 7,
        title: "Exercise: Analyzing a Development Project Report",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Exercise: Analyzing a Development Project Report</h2>
                <div class="exercise-container" style="background: #f8f9fa; padding: 12px; border-radius: 6px; margin: 10px 0;">
                    <h4 style="line-height: 1.5;">Scenario: Microfinance Impact Study</h4>
                    <p style="line-height: 1.5;">You're reviewing a report on a $50M microfinance program claiming 85% success rate. Apply your bias detection skills:</p>
                    
                    <div class="detection-tools" style="margin: 10px 0;">
                        <button id="analyze-demographics" class="btn-primary" style="margin: 5px;">Check Who Was Studied</button>
                        <button id="check-approval-rates" class="btn-primary" style="margin: 5px;">Examine Success Metrics</button>
                        <button id="test-fairness" class="btn-primary" style="margin: 5px;">Look for Missing Voices</button>
                    </div>
                    
                    <div id="analysis-results" style="margin-top: 20px; padding: 10px; background: white; border-radius: 4px; display: none;">
                        <!-- Results will be populated by JavaScript -->
                    </div>
                </div>

            </div>
        `,
        audio: "story_content/slide09-exercise.mp3",
        duration: 35000
    },
    {
        id: 8,
        title: "Advocacy Strategies: Demanding Better Data",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Building Data Justice: Advocacy Strategies</h2>
                <p style="font-size: 14px; margin-bottom: 12px; line-height: 1.5;">Transform how development data is collected and reported by empowering communities and demanding institutional accountability for transparent, inclusive research practices.</p>
                
                <div class="strategies-grid" style="display: grid; grid-template-columns: 1fr; gap: 12px; margin: 10px 0;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Community Empowerment</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Train local researchers in data collection methods</li>
                            <li>Develop culturally appropriate success indicators</li>
                            <li>Conduct surveys in local languages and dialects</li>
                            <li>Ensure participation from marginalized populations</li>
                        </ul>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Institutional Pressure</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Demand public access to complete datasets</li>
                            <li>Challenge sampling and measurement methodologies</li>
                            <li>Fund independent verification studies</li>
                            <li>Advocate for long-term impact assessments</li>
                        </ul>
                    </div>
                </div>
                

            </div>
        `,
        audio: "story_content/slide10-data-mitigation.mp3",
        duration: 30000
    },
    {
        id: 9,
        title: "Investigative Strategies: Following the Money and Power",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Deep Investigation: Following Money and Power</h2>
                
                <div class="investigation-methods" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 10px 0;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Data Analysis</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Cross-verify official reports with independent data</li>
                            <li>Match financial flows to claimed project outcomes</li>
                            <li>Identify methodology changes that hide problems</li>
                            <li>Correlate findings with governance indicators</li>
                        </ul>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Source Networks</h4>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Build relationships with academic researchers</li>
                            <li>Connect with project implementers and evaluators</li>
                            <li>Establish trust within affected communities</li>
                            <li>Collaborate with international journalism networks</li>
                        </ul>
                    </div>
                </div>
                
                <div class="evidence-collection" style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447; margin-top: 10px;">
                    <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Evidence Documentation</h4>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Submit transparency law requests for internal documents</li>
                            <li>Document claimed outcomes through systematic field visits</li>
                        </ul>
                        <ul style="font-size: 15px; line-height: 1.5; margin: 0;">
                            <li>Record interviews with proper consent and protection</li>
                            <li>Create compelling visualizations of data inconsistencies</li>
                        </ul>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide11-algorithm-mitigation.mp3",
        duration: 30000
    },
    {
        id: 10,
        title: "Building a Sustainable Accountability System",
        content: `
            <div class="slide-content">
                <h2 style="line-height: 1.5; margin-bottom: 10px;">Building a Sustainable Accountability System</h2>
                <p style="line-height: 1.5;">Creating lasting change requires building systems that continuously monitor and challenge biased data practices:</p>
                
                <div class="accountability-process" style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447; margin: 15px 0;">
                    <h4 style="color: #026447; margin-bottom: 10px; font-size: 16px; line-height: 1.5;">Three-Step Accountability Process</h4>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin: 10px 0;">
                        <div style="text-align: center; flex: 1;">
                            <div style="background: #026447; color: white; padding: 8px; border-radius: 50%; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-size: 11px; font-weight: bold;">Document<br>Patterns</div>
                        </div>
                        <div style="flex: 0 0 40px; text-align: center; font-size: 14px; color: #026447;">→</div>
                        <div style="text-align: center; flex: 1;">
                            <div style="background: #f39c12; color: white; padding: 8px; border-radius: 50%; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-size: 11px; font-weight: bold;">Build<br>Coalitions</div>
                        </div>
                        <div style="flex: 0 0 40px; text-align: center; font-size: 14px; color: #026447;">→</div>
                        <div style="text-align: center; flex: 1;">
                            <div style="background: #d93025; color: white; padding: 8px; border-radius: 50%; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-size: 11px; font-weight: bold;">Demand<br>Change</div>
                        </div>
                    </div>
                </div>
                
                <div class="accountability-strategies" style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; margin: 15px 0;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 16px; line-height: 1.5;">Media Collaborations</h4>
                        <p style="font-size: 15px; line-height: 1.5; margin: 0;">Partner with international journalists for cross-border investigations</p>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 16px; line-height: 1.5;">Academic Partnerships</h4>
                        <p style="font-size: 15px; line-height: 1.5; margin: 0;">Work with researchers for rigorous alternative studies</p>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 16px; line-height: 1.5;">Legal Advocacy</h4>
                        <p style="font-size: 15px; line-height: 1.5; margin: 0;">Use courts to demand data transparency and accountability</p>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 6px; border-left: 4px solid #026447;">
                        <h4 style="color: #026447; margin-bottom: 8px; font-size: 16px; line-height: 1.5;">Community Organizing</h4>
                        <p style="font-size: 15px; line-height: 1.5; margin: 0;">Train local advocates to monitor development projects</p>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide12-monitoring.mp3",
        duration: 30000
    },
    {
        id: 11,
        title: "Thank You",
        content: `
            <div class="slide-content center">
                <h1 style="line-height: 1.5; margin-bottom: 10px;">Thank You!</h1>
                <p style="font-size: 16px; margin: 12px 0; line-height: 1.5;">You are now equipped to challenge bias in development finance data</p>
                <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; margin: 16px 0;">
                    <h3 style="line-height: 1.5;">Your Next Investigations Should:</h3>
                    <ul style="text-align: left; max-width: 500px; margin: 16px auto; line-height: 1.5;">
                        <li>Question who is missing from success stories</li>
                        <li>Demand transparency in aid effectiveness metrics</li>
                        <li>Center the voices of affected communities</li>
                        <li>Follow the money to trace real impacts</li>
                        <li>Build coalitions for sustained accountability</li>
                    </ul>
                </div>
                <p style="color: #666; font-style: italic; line-height: 1.5;">Remember: Behind every data point is a human story. Your job is to tell the complete story.</p>

            </div>
        `,
        audio: "story_content/slide15-thank-you.mp3",
        duration: 25000
    }
];

// Export for use in presentation.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = slidesData;
}
