// Slide content for Case Study Analysis - Data Journalism in Action
const slidesData = [
    {
        id: 1,
        title: "Case Study Analysis",
        content: `
            <div class="slide-content center">
                <img style="max-width: 250px;" src="assets/data _journalism.png" alt="Data Journalism" class="title-image">
                <h1>Case Study Analysis</h1>
                <p class="subtitle">Data Journalism in Action</p>
            </div>
        `,
        audio: "assets/audio/slide01-intro.mp3",
        duration: 20000
    },
    {
        id: 2,
        title: "Instructions",
        content: `
            <div class="slide-content">
                <h2>Instructions</h2>
                <p class="intro-text">In this exercise you will examine four (4) real-world journalism pieces and are asked to consider the following:</p>
                <ul class="intro-list">
                    <li>The story structure.</li>
                    <li>The data sources used.</li>
                    <li>The audience that would be most affected by the story.</li>
                    <li>The integrated multimedia elements.</li>
                    <li>The tools used to build the story.</li>
                </ul>
            </div>
        `,
        audio: "assets/audio/slide02-instructions.mp3",
        duration: 25000
    },
    {
        id: 3,
        title: "They Are Slaughtering Us Like Animals",
        content: `
            <div class="slide-content">
                <img src="assets/nyt-logo.png" alt="The New York Times" class="news-logo">
                <center><h3>"They Are Slaughtering Us Like Animals" by Daniel Berehulak</h3></center>
                
                <div class="case-study-container">
                    <p>The New York Times interactive data journalism piece by photographer Daniel Berehulak documented 57 homicide victims over 35 days during Philippine President Duterte's anti-drug campaign. The piece Won the Pulitzer Prize for Breaking News Photography and brought unprecedented international attention to the Philippine drug war's human rights violations through immersive, systematic documentation.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide03-nyt-intro.mp3",
        duration: 40000
    },
    {
        id: 4,
        title: "NYT Interactive Story",
        content: `
            <div class="slide-content">
                <div class="story-access-container">
                    <div class="story-preview">
                        <h4>Access the Interactive Story</h4>
                        <p>Due to security restrictions, news websites cannot be embedded directly. Click the button below to open the story in a new tab:</p>
                        
                        <div class="story-access-buttons">
                            <a href="https://www.nytimes.com/interactive/2016/12/07/world/asia/rodrigo-duterte-philippines-drugs-killings.html" 
                               target="_blank" 
                               rel="noopener noreferrer" 
                               class="story-access-btn primary">
                                Read the Full NYT Interactive Story
                            </a>
                        </div>
                    </div>
                    
                    <div class="embedded-story" style="display: none;">
                        <iframe 
                            src="https://www.nytimes.com/interactive/2016/12/07/world/asia/rodrigo-duterte-philippines-drugs-killings.html" 
                            class="story-iframe"
                            title="NYT Interactive Story - They Are Slaughtering Us Like Animals"
                            frameborder="0"
                            scrolling="yes"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups">
                        </iframe>
                        <div class="iframe-fallback" style="display: block;">
                            <button class="fallback-close-btn" onclick="this.parentElement.parentElement.style.display='none'; this.parentElement.parentElement.previousElementSibling.style.display='block';">&times;</button>
                            <p>The story cannot be embedded due to security restrictions. Please use the direct link above.</p>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide04-nyt-access.mp3",
        duration: 35000
    },
    {
        id: 5,
        title: "Neglected and Unmapped: Makoko Struggles to Survive",
        content: `
            <div class="slide-content">
                <img src="assets/guardian-logo.png" alt="The Guardian" class="news-logo">
                <h3>"Neglected and Unmapped: Makoko Struggles to Survive" by Tony Bakare</h3>
                
                <div class="case-study-container">
                    <p>This Guardian published data journalism project by Code for Africa documented the community-driven mapping of Makoko, one of Africa's largest slums with an estimated 250,000-300,000 residents living in a floating settlement in Lagos, Nigeria.</p>
                    
                    <p>It led to the creation of the first detailed map of Makoko available on OpenStreetMap, enabling the community to claim geographical status and demand basic services. Received international coverage from AFP, Al Jazeera, CNN, BBC, and The Guardian UK. The mapping became a tool for COVID-19 pandemic response and medical research by Lagos University researchers.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide05-guardian-intro.mp3",
        duration: 45000
    },
    {
        id: 6,
        title: "Guardian Interactive Story",
        content: `
            <div class="slide-content">
                <div class="story-access-container">
                    <div class="story-preview">
                        <h4>Access the Interactive Story</h4>
                        <p>Due to security restrictions, news websites cannot be embedded directly. Please use the direct link below:</p>
                        
                        <div class="story-access-buttons">
                            <a href="https://pulitzercenter.org/stories/neglected-and-unmapped" 
                               target="_blank" 
                               rel="noopener noreferrer" 
                               class="story-access-btn secondary">
                                View on Pulitzer Center
                            </a>
                        </div>
                    </div>
                    
                    <div class="embedded-story" style="display: none;">
                        <iframe 
                            src="https://www.theguardian.com/cities/2016/feb/23/neglected-unmapped-how-slum-dwellers-lagos-put-themselves-on-map" 
                            class="story-iframe"
                            title="Guardian Story - Neglected and Unmapped: How slum dwellers in Lagos put themselves on the map"
                            frameborder="0"
                            scrolling="yes"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups">
                        </iframe>
                        <div class="iframe-fallback" style="display: block;">
                            <button class="fallback-close-btn" onclick="this.parentElement.parentElement.style.display='none'; this.parentElement.parentElement.previousElementSibling.style.display='block';">&times;</button>
                            <p>The story cannot be embedded due to security restrictions. Please use the direct links above.</p>
                        </div>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide06-guardian-access.mp3",
        duration: 40000
    },
    {
        id: 7,
        title: "Belt and Road Initiative: China's super link to Gwadar Port",
        content: `
            <div class="slide-content">
                <img src="assets/scmp-logo.png" alt="South China Morning Post" class="news-logo">
                <h3>"Belt and Road Initiative: China's super link to Gwadar Port" by SCMP</h3>
                
                <div class="case-study-container">
                    <p>This South China Morning Post multimedia piece documents the China-Pakistan Economic Corridor (CPEC), the biggest project under China's Belt and Road Initiative with an estimated US$54 billion worth of infrastructure projects connecting China's Xinjiang to Pakistan's Gwadar Port.</p>
                    
                    <p>The piece provides comprehensive visual documentation of what represents roughly 17% of Pakistan's 2015 GDP and equals all foreign direct investment in Pakistan since 1970, helping international audiences understand the scale and geographic challenges of this transformative infrastructure project.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide07-scmp-intro.mp3",
        duration: 45000
    },
    {
        id: 8,
        title: "SCMP Interactive Story",
        content: `
            <div class="slide-content">
                <div class="embedded-story">
                    <iframe 
                        src="https://multimedia.scmp.com/news/china/article/One-Belt-One-Road/pakistan.html" 
                        class="story-iframe"
                        title="SCMP Interactive Story - Belt and Road Initiative"
                        frameborder="0"
                        scrolling="yes"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups">
                    </iframe>
                    <div class="iframe-fallback">
                        <button class="fallback-close-btn" onclick="this.parentElement.style.display='none'">&times;</button>
                        <p>If the story doesn't load, visit: 
                        <a href="https://multimedia.scmp.com/news/china/article/One-Belt-One-Road/pakistan.html" target="_blank" rel="noopener noreferrer">
                            The SCMP Interactive Story
                        </a></p>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide08-scmp-access.mp3",
        duration: 40000
    },
    {
        id: 9,
        title: "When Women Make Headlines",
        content: `
            <div class="slide-content">
                <img src="assets/pudding-logo.jpg" alt="The Pudding" class="news-logo">
                <h3>"When Women Make Headlines" by Leonardo Nicoletti and Sahiti Sarva</h3>
                
                <div class="case-study-container">
                    <p>This Pudding data journalism piece analyzes 382,139 headlines published between 2005 and 2021 by top English-language news publications in the US, India, South Africa, and the UK to examine how women are represented in news media.</p>
                    
                    <p>This piece was shortlisted for Information is Beautiful Awards 2022 in the People, Language & Identity category. This piece exemplifies computational journalism, using natural language processing and sentiment analysis to quantify gender bias in media while making complex data accessible through engaging visual storytelling.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide09-pudding-intro.mp3",
        duration: 45000
    },
    {
        id: 10,
        title: "The Pudding Interactive Story",
        content: `
            <div class="slide-content">
                <div class="embedded-story">
                    <iframe 
                        src="https://pudding.cool/2022/02/women-in-headlines/" 
                        class="story-iframe"
                        title="The Pudding Interactive Story - When Women Make Headlines"
                        frameborder="0"
                        scrolling="yes"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups">
                    </iframe>
                    <div class="iframe-fallback">
                        <button class="fallback-close-btn" onclick="this.parentElement.style.display='none'">&times;</button>
                        <p>If the story doesn't load, visit: 
                        <a href="https://pudding.cool/2022/02/women-in-headlines/" target="_blank" rel="noopener noreferrer">
                            The Pudding Interactive Story
                        </a></p>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide10-pudding-access.mp3",
        duration: 45000
    },
    {
        id: 11,
        title: "Summary",
        content: `
            <div class="slide-content">
                <h2>Summary</h2>
                
                <div class="summary-grid">
                    <div class="summary-container">
                        <h4>Diverse Approaches, Common Goals</h4>
                        <p>These four pieces demonstrate that data journalism spans from traditional newsroom investigations (NYT) to digital-native experiments (The Pudding), each leveraging technology to reveal hidden patterns and amplify underrepresented voices.</p>
                    </div>
                    <div class="summary-container">
                        <h4>Technology as Truth-Telling Tool</h4>
                        <p>Each project used data and technology to make the invisible visible.</p>
                    </div>
                </div>
                
                <div class="summary-grid">
                    <div class="summary-container">
                        <h4>Impact Beyond Information</h4>
                        <p>All four pieces moved beyond mere reporting to create tangible change: policy discussions, community empowerment, geopolitical understanding, and media accountability.</p>
                    </div>
                    <div class="summary-container">
                        <h4>Audience-Driven Design</h4>
                        <p>Each outlet tailored their multimedia approach to their specific audience - from NYT's immersive storytelling for global readers to The Pudding's algorithmic analysis for data-literate audiences.</p>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide11-summary.mp3",
        duration: 50000
    },
    {
        id: 12,
        title: "Conclusion",
        content: `
            <div class="slide-content">
                <h2>Conclusion</h2>
                <center><h3>The Future of Data Journalism</h3></center>
                <br>
                <div class="quote">
                    These cases suggest data journalism is evolving toward collaborative, community-driven investigations that combine computational analysis with human storytelling, creating more accessible, interactive, and impactful ways to understand complex global issues.
                </div><br>
                <center><p>Data journalism's power lies not just in analyzing information, but in transforming how we see and act upon the world around us.</p></center>

            </div>
        `,
        audio: "assets/audio/slide12-conclusion.mp3",
        duration: 40000
    }
];

// Export for use in presentation.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = slidesData;
}
