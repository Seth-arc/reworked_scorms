// Slide content for Media Integration in Data Journalism - Forms and Uses
const slidesData = [
    {
        id: 1,
        title: "Media Integration",
        content: `
            <div class="slide-content center">
                <img src="assets/media_integration_title_image.png" alt="Media Integration in Data Journalism" class="title-image">
                <h1>Media Integration</h1>
                <p class="subtitle">Forms and Uses in Data Journalism</p>
            </div>
        `,
        audio: "assets/audio/slide_01_audio.mp3",
        duration: 20000
    },
    {
        id: 2,
        title: "Video",
        content: `
            <div class="slide-content split">
                <div class="text-content">
                    <h2>Video</h2>
                    <p>Videos can make abstract data more tangible and engaging, offering a narrative pace controlled by the journalist while providing visual evidence or context that enhances understanding.</p>
                    <p>Incorporating video content in data journalism allows for dynamic storytelling that can convey complex data through visualizations, interviews, and on-the-ground footage.</p>
                </div>
                <div class="image-content">
                    <img src="assets/video.png" alt="Video in Data Journalism" class="media-image">
                </div>
            </div>
        `,
        audio: "assets/audio/slide_02_audio.mp3",
        duration: 25000
    },
    {
        id: 3,
        title: "Video Example Introduction",
        content: `
            <div class="slide-content center">
                <h2>Video Integration in Data Journalism</h2>
                <img src="assets/Vox_logo.png" alt="Vox Logo" class="example-image" style="max-width: 100px; margin: 20px auto; box-shadow: none;">
                <div class="example-box">
                    <h4>Vox Explainer: "Why this chart predicted every recession"</h4>
                    <p><strong>By:</strong> Matt Yglesias | <strong>Published:</strong> September 3, 2019</p>
                    <p>This Vox explainer video demonstrates how data visualization and storytelling combine to explain complex economic concepts. The video explores the "yield curve" - a financial chart that has predicted every US recession over the last 50 years.</p>
                    <p>Through animated visualizations and clear narration, the video makes abstract economic data accessible, showing how the yield curve works and why its inversion signals potential recession warnings.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_03_audio.mp3",
        duration: 25000
    },
    {
        id: 4,
        title: "Video Integration Example",
        content: `
            <div class="slide-content video-embed">
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube-nocookie.com/embed/xiiHjrewXNI?si=E0xxparBZlYPSvBf" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" 
                    allowfullscreen
                    class="video-iframe">
                </iframe>
            </div>
        `,
        audio: "assets/audio/slide_04_audio.mp3",
        duration: 300000
    },
    {
        id: 5,
        title: "Audio and Podcasts",
        content: `
            <div class="slide-content split">
                <div class="text-content">
                    <h2>Audio and Podcasts</h2>
                    <p>Audio formats are particularly effective for engaging audiences in environments where visual media cannot be consumed, such as driving or jogging, providing a flexible consumption mode.</p>
                    <p>Audio media, including podcasts, leverage spoken word to discuss data insights, often complemented by interviews, ambient sounds, and narrative storytelling.</p>
                </div>
                <div class="image-content">
                    <img src="assets/audio_podcasts.png" alt="Audio and Podcasts" class="media-image">
                </div>
            </div>
        `,
        audio: "assets/audio/slide_05_audio.mp3",
        duration: 30000
    },
    {
        id: 6,
        title: "Audio Example Introduction",
        content: `
            <div class="slide-content center">
                <h2>Audio Integration in Data Journalism</h2>
                <img src="assets/NPR_new_logo.png" alt="NPR Logo" class="example-image" style="max-width: 100px; margin: 20px auto; box-shadow: none;">
                <div class="example-box">
                    <h4>NPR Planet Money: "Episode 837: The Belt, The Road And The Money"</h4>
                    <p><strong>By:</strong> Rob Schmitz, Julia Simon | <strong>Published:</strong> April 20, 2018 • 8:27 PM ET</p>
                    <p>This Planet Money episode demonstrates how audio journalism uses economic data to tell complex global stories. The episode follows money flows and corruption across continents, breaking down intricate financial networks into an engaging narrative suitable for listening.</p>
                    <p>Through interviews, sound bites, and clear narration, the podcast makes abstract economic concepts accessible, showing how audio can effectively convey data-driven investigations about international finance and politics.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_06_audio.mp3",
        duration: 25000
    },
    {
        id: 7,
        title: "NPR Planet Money - Full Episode",
        content: `
            <div class="slide-content full-embed">
                <iframe 
                    src="https://www.npr.org/sections/money/2018/04/20/604463930/episode-837-the-belt-the-road-and-the-money"
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    style="border: none; width: 100%; height: 100%;"
                    title="NPR Planet Money Episode 837">
                </iframe>
            </div>
        `,
        audio: "assets/audio/slide_07_audio.mp3",
        duration: 300000
    },
    {
        id: 8,
        title: "Interactive Graphics",
        content: `
            <div class="slide-content split">
                <div class="text-content">
                    <h2>Interactive Graphics</h2>
                    <p>This format not only supports personalized exploration of data but also increases user engagement and retention of information by involving them actively in the discovery process.</p>
                    <p>Interactive graphics allow users to engage directly with data visualizations by manipulating variables, exploring different viewpoints, or drilling down into the data for more detailed information.</p>
                </div>
                <div class="image-content">
                    <img src="assets/interactive_graphics.png" alt="Interactive Graphics" class="media-image">
                </div>
            </div>
        `,
        audio: "assets/audio/slide_08_audio.mp3",
        duration: 35000
    },
    {
        id: 9,
        title: "Interactive Graphics Example Introduction",
        content: `
            <div class="slide-content center">
                <h2>Interactive Graphics in Data Journalism</h2>
                <img src="assets/r2d3_logo.png" alt="R2D3 Logo" class="example-image" style="max-width: 60px; margin: 20px auto; box-shadow: none;">
                <div class="example-box">
                    <h4>R2D3: "A Visual Introduction to Machine Learning"</h4>
                    <p><strong>By:</strong> Stephanie Yee & Tony Chu | <strong>Published:</strong> R2D3</p>
                    <p>This scroll-based interactive visualization teaches complex machine learning concepts through engaging visual storytelling. Using a dataset about homes in San Francisco and New York, it demonstrates how decision trees work to classify data.</p>
                    <p>The interactive format guides users through statistical learning concepts like boundaries, overfitting, and decision trees, making abstract mathematical concepts accessible through dynamic visualizations and progressive disclosure.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_09_audio.mp3",
        duration: 25000
    },
    {
        id: 10,
        title: "FlowingData Interactive Example",
        content: `
            <div class="slide-content full-embed">
                <iframe 
                    src="http://www.r2d3.us/visual-intro-to-machine-learning-part-1/"
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    style="border: none; width: 100%; height: 100%;"
                    title="R2D3 - A Visual Introduction to Machine Learning">
                </iframe>
            </div>
        `,
        audio: "assets/audio/slide_10_audio.mp3",
        duration: 300000
    },
    {
        id: 11,
        title: "Infographics",
        content: `
            <div class="slide-content split">
                <div class="text-content">
                    <h2>Infographics</h2>
                    <p>Infographics are visual representations of data that combine graphics, charts, and minimal text to quickly convey key insights and patterns.</p>
                    <p>They are particularly useful for simplifying complex data sets into digestible, shareable formats that can easily be understood at a glance.</p>
                </div>
                <div class="image-content">
                    <img src="assets/infographics.png" alt="Infographics" class="media-image">
                </div>
            </div>
        `,
        audio: "assets/audio/slide_11_audio.mp3",
        duration: 25000
    },
    {
        id: 12,
        title: "Interactive Storytelling Example Introduction",
        content: `
            <div class="slide-content center">
                <h2>Interactive Graphics in Data Journalism</h2>
                <img src="assets/pudding_logo.jpg" alt="The Pudding Logo" class="example-image" style="max-width: 120px; margin: 20px auto; box-shadow: none;">
                <div class="example-box">
                    <h4>The Pudding: "Love Songs"</h4>
                    <p><strong>By:</strong> The Pudding | <strong>Published:</strong> November 2024</p>
                    <p>This interactive data story explores the evolution of love songs in popular music through engaging visual analysis. The piece combines data visualization with interactive elements to tell a compelling narrative about musical trends and cultural shifts.</p>
                    <p>The interactive format allows users to explore different aspects of love songs across decades, demonstrating how data journalism can make cultural analysis accessible and engaging through dynamic storytelling and user-driven exploration.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_12_audio.mp3",
        duration: 25000
    },
    {
        id: 13,
        title: "The Pudding Interactive Example",
        content: `
            <div class="slide-content full-embed">
                <iframe 
                    src="https://pudding.cool/2024/11/love-songs/"
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    style="border: none; width: 100%; height: 100%;"
                    title="The Pudding - Love Songs Interactive">
                </iframe>
            </div>
        `,
        audio: "assets/audio/slide_13_audio.mp3",
        duration: 300000
    },
    {
        id: 14,
        title: "Virtual and Augmented Reality integration",
        content: `
            <div class="slide-content split">
                <div class="text-content">
                    <h2>Virtual and Augmented Reality integration</h2>
                    <p>VR and AR in data journalism involve creating immersive environments where data can be explored in a three-dimensional space, enhancing the sense of presence and interaction.</p>
                    <p>These technologies are particularly powerful in making spatial data more relatable and engaging, offering a novel way of experiencing stories that traditional media cannot provide.</p>
                </div>
                <div class="image-content">
                    <img src="assets/vr_xr.png" alt="VR and AR in Data Journalism" class="media-image">
                </div>
            </div>
        `,
        audio: "assets/audio/slide_14_audio.mp3",
        duration: 40000
    },
    {
        id: 15,
        title: "VR Journalism Example Introduction",
        content: `
            <div class="slide-content center">
                <h2>Virtual Reality in Data Journalism</h2>
                <img src="assets/frontline_logo.png" alt="PBS Frontline Logo" class="example-image" style="max-width: 120px; margin: 20px auto; box-shadow: none;">
                <div class="example-box">
                    <h4>PBS Frontline: "Creating Virtual Reality Journalism"</h4>
                    <p><strong>By:</strong> FRONTLINE & Emblematic Group | <strong>Published:</strong> 2018</p>
                    <p>This interactive guide explores best practices for VR journalism, showcasing how immersive technology can transform storytelling. The project demonstrates the potential of virtual reality to create unprecedented levels of presence and empathy in journalistic narratives.</p>
                    <p>Through detailed case studies and research findings, this guide illustrates how VR journalism can make abstract data and complex stories more tangible and emotionally engaging, while maintaining journalistic standards of accuracy, fairness, and transparency.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_15_audio.mp3",
        duration: 25000
    },
    {
        id: 16,
        title: "VR Journalism Interactive Example",
        content: `
            <div class="slide-content video-embed">
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube-nocookie.com/embed/G7_YvGDh9Uc?si=RcQI86RV9AS7kbVx" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" 
                    allowfullscreen
                    class="video-iframe">
                </iframe>
            </div>
        `,
        audio: "assets/audio/slide_16_audio.mp3",
        duration: 300000
    },
    {
        id: 17,
        title: "Summary",
        content: `
            <div class="slide-content center">
                <h2>Summary</h2>
                <div class="summary-grid">
                    <div class="summary-container">
                        <h4>Diverse Media Integration</h4>
                        <p>These examples demonstrate how data journalism leverages different media formats, each serving distinct audience needs and communication goals.</p>
                    </div>
                    <div class="summary-container">
                        <h4>Technology as Storytelling Tool</h4>
                        <p>Each project used technology to transform complex data into accessible narratives: Vox animated financial concepts, NPR made global economics listenable, R2D3 made machine learning interactive, and Frontline explored VR journalism ethics.</p>
                    </div>
                    <div class="summary-container">
                        <h4>Educational Impact</h4>
                        <p>All examples moved beyond mere reporting to educate audiences: teaching economic indicators, explaining international finance, demystifying machine learning, analyzing cultural trends, and establishing VR journalism standards.</p>
                    </div>
                    <div class="summary-container">
                        <h4>Platform-Specific Design</h4>
                        <p>Each outlet tailored their multimedia approach to their platform strengths - from Vox's visual explanations and NPR's narrative audio to R2D3's scroll-based interactives and The Pudding's algorithmic analysis for data-literate audiences.</p>
                    </div>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_17_audio.mp3",
        duration: 35000
    },
    {
        id: 18,
        title: "Conclusion",
        content: `
            <div class="slide-content center">
                <h2>Conclusion</h2>
                <div class="highlight">
                    <p>By integrating these various forms of media, data journalists can cater to diverse audience preferences, enhance narrative depth, and broaden the impact of their stories, making complex data not only more accessible but also more compelling.</p>
                </div>
            </div>
        `,
        audio: "assets/audio/slide_18_audio.mp3",
        duration: 30000
    }
];

// Export for use in presentation.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = slidesData;
}
