// Development Finance Data Points - Slide content
const slidesData = [
    {
        id: 1,
        title: "Development Finance Data Points",
        content: `
            <div class="slide-content center">
                <img src="mobile/development_finance_intro.png" alt="Development Finance Dashboard" style="width: 100%; max-width: 1000px; height: auto; margin-bottom: 30px;">
                <h1>Development Finance Data Points</h1>
                <p class="subtitle">Understanding Key Metrics in Development Finance</p>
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
                <p>Data in development finance refers to the collection of quantitative and qualitative information that is used to plan, implement, monitor, and evaluate financial interventions aimed at promoting economic development and reducing poverty.</p>
                <p>This data plays an important role in:</p>
                <div class="role-cards" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 30px 0;">
                    <div class="role-card" style="background: url('mobile/planning and policy making.png') center/cover; color: white; padding: 20px; border-radius: 6px; text-align: center; min-height: 120px; display: flex; flex-direction: column; justify-content: center; position: relative;">
                        <div style="padding: 10px; border-radius: 4px;">
                        </div>
                    </div>
                    <div class="role-card" style="background: url('mobile/monitoring and evaluation.png') center/cover; color: white; padding: 20px; border-radius: 6px; text-align: center; min-height: 120px; display: flex; flex-direction: column; justify-content: center; position: relative;">
                        <div style="padding: 10px; border-radius: 4px;">
                        </div>
                    </div>
                    <div class="role-card" style="background: url('mobile/transparency.png') center/cover; color: white; padding: 20px; border-radius: 6px; text-align: center; min-height: 120px; display: flex; flex-direction: column; justify-content: center; position: relative;">
                        <div style="padding: 10px; border-radius: 4px;">
                        </div>
                    </div>
                </div>
                <div style="text-align: center; margin-top: 40px; padding: 20px; background: #f8f9fa; border-radius: 6px;">
                    <p style="font-size: 18px; color: #666; margin: 0;">In this activity, we explore the key data points within the development finance sector.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide02-introduction.mp3",
        duration: 25000
    },
    {
        id: 3,
        title: "Contractual Details",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 300px 1fr; gap: 30px; align-items: center;">
                    <div style="background: url('mobile/contracts.jpg') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                    <div>
                        <h2>Contractual Details</h2>
                        <p>Development finance contracts contain crucial data points that define the terms, conditions, and expectations of financial agreements between donors and recipients. Such as:</p>
                        <div style="margin-top: 20px;">
                            <ul style="font-size: 14px; line-height: 1.6;">
                                <li><strong>Loan Terms:</strong> Interest rates, repayment schedules, grace periods</li>
                                <li><strong>Conditionalities:</strong> Policy reforms and performance requirements</li>
                                <li><strong>Disbursement Triggers:</strong> Milestones and conditions for fund release</li>
                                <li><strong>Monitoring Framework:</strong> Reporting requirements and evaluation criteria</li>
                                <li><strong>Risk Provisions:</strong> Default mechanisms and mitigation measures</li>
                        </ul>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide03-contractual-details.mp3",
        duration: 35000
    },
    {
        id: 4,
        title: "Amounts Allocated",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 1fr 300px; gap: 30px; align-items: center;">
                    <div>
                        <h2>Amounts Allocated</h2>
                        <p>This may refer to the amounts of development finance received by a country or region over a specific period of time, the aggregated development finance received by each person in the country per capita, as well as details about the source of the development finance.</p>
                        <p style="margin-top: 30px;">Understanding these data points helps to assess the scale of financial support and identify trends in development finance contributions.</p>
                    </div>
                    <div style="background: url('mobile/amounts allocated.png') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide04-amounts-allocated.mp3",
        duration: 30000
    },
    {
        id: 5,
        title: "Disbursement Timelines",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 300px 1fr; gap: 30px; align-items: center;">
                    <div style="background: url('mobile/timelines.png') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                        </div>
                        <div>
                        <h2>Disbursement Timelines</h2>
                        <p>This refers to the dates and frequency of development finance disbursements. Analyzing disbursement timelines helps in understanding the reliability and predictability of development finance flows, which is important for planning, implementing and reporting on development projects.</p>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide05-disbursement-timelines.mp3",
        duration: 35000
    },
    {
        id: 6,
        title: "Sectorial Allocation",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 1fr 300px; gap: 30px; align-items: center;">
                        <div>
                        <h2>Sectorial Allocation</h2>
                        <p>This refers to the allocation of development finance to specific sectors such as health, education, infrastructure, and agriculture.</p>
                        <p style="margin-top: 30px;">Analyzing these data points allow for the identification of priority sectors and determining whether development funding aligns with recipient country needs.</p>
                        </div>
                    <div style="background: url('mobile/sectorial allocation.jpg') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide06-sectorial-allocation.mp3",
        duration: 30000
    },
    {
        id: 7,
        title: "Geographic Distribution",
        content: `
            <div class="slide-content">
                <h2>Geographic Distribution</h2>
                <p>This data refers to the allocation of development finance to different regions within the world or a specific country. An example would be an analysis of differences in funding allocations to rural versus urban communities.</p>
                <p style="margin-top: 30px;">Geographical distribution data helps in identifying regional disparities in development finance allocation and ensuring that marginalized and underserved areas receive adequate support.</p>
                <div style="text-align: center; margin-top: 40px;">
                    <div style="background: url('mobile/world map.jpg') center/contain no-repeat; height: 200px; width: 500px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide07-geographic-distribution.mp3",
        duration: 25000
    },
    {
        id: 8,
        title: "Beneficiary Data",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 1fr 300px; gap: 30px; align-items: center;">
                            <div>
                        <h2>Beneficiary Data</h2>
                        <p>Beneficiary data refers to information about the individuals or groups that receive aid and benefit from development projects.</p>
                        <p style="margin-top: 30px;">This data may outline the number and demographic of target beneficiaries, and allows for assessment of their needs through needs-based planning.</p>
                        </div>
                    <div style="background: url('mobile/beneficiary data.jpg') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide08-beneficiary-data.mp3",
        duration: 35000
    },
    {
        id: 9,
        title: "Project Outcomes and Impact",
        content: `
            <div class="slide-content">
                <div style="display: grid; grid-template-columns: 300px 1fr; gap: 30px; align-items: center;">
                    <div style="background: url('mobile/project outcomes.jpg') center/cover; height: 250px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                    </div>
                            <div>
                        <h2>Project Outcomes and Impact</h2>
                        <p>This refers to indicators of project success such as improved literacy rates, reduced mortality rates, or increased access to clean water.</p>
                        <p style="margin-top: 30px;">This data is critical for assessments of the long-term impacts of development projects on communities.</p>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide09-project-outcomes.mp3",
        duration: 30000
    },
    {
        id: 10,
        title: "Data Point Classification Activity",
        content: `
            <div class="slide-content">
                <h2 style="margin-bottom: 5px; font-size: 20px;">Data Classification Activity</h2>
                <p style="text-align: center; margin-bottom: 10px; font-size: 12px;">Drag each of the 10 examples to the correct category.</p>
                
                <div class="activity-layout" style="display: grid; grid-template-columns: 1fr 2fr; gap: 12px; height: 280px; overflow: hidden;">
                    <!-- Data Categories -->
                    <div class="categories-section" style="overflow-y: auto;">
                        <h4 style="font-size: 11px; margin-bottom: 5px; text-align: center;">Categories</h4>
                        <div class="drop-zones" style="display: flex; flex-direction: column; gap: 4px;">
                            <div class="drop-zone" data-category="contractual" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Contractual Details
                    </div>
                            <div class="drop-zone" data-category="amounts" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Amounts Allocated
                    </div>
                            <div class="drop-zone" data-category="timelines" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Disbursement Timelines
                </div>
                            <div class="drop-zone" data-category="sectorial" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Sectorial Allocation
                </div>
                            <div class="drop-zone" data-category="geographic" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Geographic Distribution
            </div>
                            <div class="drop-zone" data-category="beneficiary" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Beneficiary Data
                            </div>
                            <div class="drop-zone" data-category="outcomes" style="background: #f0f7f4; border: 2px dashed #1a472a; padding: 6px; border-radius: 4px; min-height: 35px; max-height: 35px; font-size: 10px; font-weight: bold; text-align: center; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; overflow: hidden;">
                                Project Outcomes
                            </div>
                        </div>
                    </div>
                    
                    <!-- Data Examples -->
                    <div class="examples-section">
                        <h4 style="font-size: 11px; margin-bottom: 5px; text-align: center;">Examples</h4>
                        <div class="draggable-items" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; max-height: 230px; overflow-y: auto;">
                            <div class="drag-item" draggable="true" data-correct="contractual" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Interest rate: 3.5% per annum
                                </div>
                            <div class="drag-item" draggable="true" data-correct="amounts" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Total loan amount: $50 million USD
                                </div>
                            <div class="drag-item" draggable="true" data-correct="timelines" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                First disbursement: March 2024
                                </div>
                            <div class="drag-item" draggable="true" data-correct="sectorial" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Education sector: 40% allocation
                            </div>
                            <div class="drag-item" draggable="true" data-correct="geographic" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Rural areas receive 65% of funds
                        </div>
                            <div class="drag-item" draggable="true" data-correct="beneficiary" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Target: 50,000 smallholder farmers
                    </div>
                            <div class="drag-item" draggable="true" data-correct="outcomes" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Literacy rate increased by 15%
                </div>
                            <div class="drag-item" draggable="true" data-correct="contractual" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Repayment period: 20 years
            </div>
                            <div class="drag-item" draggable="true" data-correct="amounts" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Grant funding: $25M committed
                            </div>
                            <div class="drag-item" draggable="true" data-correct="sectorial" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Healthcare: 30% of total budget
                                </div>
                            <div class="drag-item" draggable="true" data-correct="geographic" style="background: #fff; border: 1px solid #ddd; padding: 8px; border-radius: 4px; cursor: move; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                Urban centers: 35% coverage
                        </div>
                    </div>
                    
                        <div class="activity-controls" style="margin-top: 10px; text-align: center;">
                            <button id="check-answers" style="padding: 6px 12px; background: #1a472a; color: white; border: none; border-radius: 3px; cursor: pointer; font-size: 11px; margin-right: 6px;">
                                Check
                            </button>
                            <button id="reset-activity" style="padding: 6px 12px; background: #666; color: white; border: none; border-radius: 3px; cursor: pointer; font-size: 11px;">
                                Reset
                            </button>
                        </div>
                        
                        <div id="activity-feedback" style="margin-top: 8px; padding: 6px; border-radius: 3px; display: none; font-size: 10px; text-align: center;"></div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide10-data-classification.mp3",
        duration: 35000
    },
    {
        id: 11,
        title: "Summary",
        content: `
            <div class="slide-content center">
                <h2>Summary</h2>
                <div style="max-width: 800px; margin: 0 auto; text-align: left;">
                    <p style="font-size: 18px; line-height: 1.6; margin-bottom: 40px;">By leveraging data, policymakers, donors, and development practitioners can maximize the impact of financial resources and drive progress toward global development goals.</p>
                    
                    <div style="background: #e6f4ea; padding: 30px; border-radius: 8px; margin-top: 40px; text-align: center;">
                        <h4 style="color: #1a472a; margin-bottom: 15px; font-size: 20px;">Key Data Points Covered</h4>
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px; text-align: left;">
                            <ul style="list-style: none; padding: 0; margin: 0;">
                                <li style="margin-bottom: 8px;">• Contractual Details</li>
                                <li style="margin-bottom: 8px;">• Amounts Allocated</li>
                                <li style="margin-bottom: 8px;">• Disbursement Timelines</li>
                                <li style="margin-bottom: 8px;">• Sectorial Allocation</li>
                            </ul>
                            <ul style="list-style: none; padding: 0; margin: 0;">
                                <li style="margin-bottom: 8px;">• Geographic Distribution</li>
                                <li style="margin-bottom: 8px;">• Beneficiary Data</li>
                                <li style="margin-bottom: 8px;">• Project Outcomes & Impact</li>
                            </ul>
                    </div>
                    </div>
                </div>
            </div>
        `,
        audio: "story_content/slide11-summary.mp3",
        duration: 30000
    },
    {
        id: 11,
        title: "Summary",
        content: `
            <div class="slide-content center">
                <h1 style="font-size: 28px; color: #1a472a; margin-bottom: 40px;">Well done</h1>
                <p style="font-size: 20px; margin: 40px 0; color: #666;">You have completed the "Development Finance Data Points" activity.</p>
                
                <div style="background: #f8f9fa; padding: 30px; border-radius: 8px; margin: 40px 0; max-width: 600px; margin-left: auto; margin-right: auto;">
                    <h3 style="color: #1a472a; margin-bottom: 20px;">What You've Learned:</h3>
                    <p style="text-align: left; font-size: 16px; line-height: 1.6;">This presentation provided you with a comprehensive understanding of the key data points that drive effective development finance decision-making and enable transparent, accountable, and impactful development outcomes.</p>
                </div>
            </div>
        `,
        audio: "story_content/slide11-summary.mp3",
        duration: 30000
    }
];

// Export for use in presentation.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = slidesData;
}
