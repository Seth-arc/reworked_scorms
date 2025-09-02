# Case Study Analysis - Data Journalism in Action

A comprehensive presentation examining four real-world data journalism pieces and their impact on storytelling, community empowerment, and social change.

## Overview

This presentation analyzes four exemplary data journalism projects:

1. **"They Are Slaughtering Us Like Animals"** - The New York Times (2016)
   - Pulitzer Prize-winning documentation of the Philippine drug war
   - Systematic photography and data collection over 35 days

2. **"Neglected and Unmapped: Makoko Struggles to Survive"** - The Guardian (2020)
   - Community-driven mapping of Africa's largest slum
   - First detailed OpenStreetMap representation enabling service access

3. **"Belt and Road Initiative: China's super link to Gwadar Port"** - SCMP (2022)
   - Visual documentation of $54B infrastructure project
   - Geographic storytelling of transformative economic development

4. **"When Women Make Headlines"** - The Pudding (2022)
   - Computational analysis of 382,139 news headlines
   - NLP and sentiment analysis revealing gender bias in media

## Features

- **Interactive Navigation**: Navigate through 12 slides with previous/next controls
- **Audio Support**: Built-in audio playback with volume controls (audio files not included)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Embedded Stories**: Iframe integration displaying original journalism pieces directly in slides
- **Progress Tracking**: Visual progress bar and slide counter
- **Keyboard Controls**: Arrow keys for navigation, spacebar for audio
- **SCORM Compatibility**: Basic LMS integration support

## Files Structure

```
├── index.html              # Main presentation file
├── styles.css              # Complete styling and responsive design
├── presentation.js          # Interactive functionality and navigation
├── slides-data.js          # Slide content and data
├── assets/                 # Banner and logo assets
│   ├── djcs_banner.svg     # Main header banner
│   ├── data _journalism.png # Title slide image
│   ├── nyt-logo.png
│   ├── guardian-logo.png
│   ├── scmp-logo.png
│   └── pudding-logo.jpg
└── README.md               # This file
```

## Usage

1. **Local Viewing**: Open `index.html` in a web browser
2. **Web Server**: Serve the files through any web server for best performance
3. **LMS Integration**: Upload as SCORM package for learning management systems

## Navigation

- **Next/Previous Buttons**: Navigate between slides
- **Keyboard Shortcuts**:
  - `←` / `→` : Previous/Next slide
  - `Space` : Play/Pause audio
  - `Esc` : Close settings panel
- **Audio Controls**: Play/pause and volume adjustment
- **Progress Bar**: Visual indication of presentation progress

## Technical Requirements

- Modern web browser with JavaScript enabled and iframe support
- Internet connection required for embedded story content
- No additional dependencies or frameworks required
- Responsive design supports screen sizes from 320px to desktop

## Embedded Content

The presentation now includes embedded iframes for each journalism piece:
- Stories load directly within the slides for seamless viewing
- Fallback links provided if iframe content fails to load
- Cross-origin security handled with appropriate sandbox attributes

## Educational Objectives

Students will examine and analyze:
- Story structure and narrative techniques in data journalism
- Data sources and verification methods
- Target audience identification and engagement strategies
- Multimedia integration and interactive elements
- Tools and technologies used in modern data journalism

## Customization

To modify content:
1. Edit `slides-data.js` to update slide content
2. Modify `styles.css` for visual changes
3. Update `presentation.js` for functionality changes
4. Replace logo files in `assets/` directory

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This educational presentation is created for academic purposes. Original journalism pieces remain property of their respective publishers.
