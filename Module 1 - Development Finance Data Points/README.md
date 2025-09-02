# Development Finance Data Points - HTML5 Presentation

This is a comprehensive HTML5 presentation focused on "Development Finance Data Points" adapted from the original Articulate Storyline framework by Sethu Nguna from William & Mary.

## Overview

This presentation provides a comprehensive introduction to key concepts and analytical frameworks used in development finance, with a focus on understanding data relationships, key performance indicators, and analytical best practices.

## Features

- **14 Interactive Slides** covering development finance concepts and data analysis
- **Audio Narration** with volume controls and auto-advance functionality
- **Interactive Case Studies** with real-world development finance scenarios
- **SCORM 1.2/2004 Compatibility** for LMS integration
- **Responsive Design** that works on desktop and mobile devices
- **Keyboard Navigation** support
- **Progress Tracking** with visual progress bar
- **Settings Panel** for customization options

## Content Structure

### Core Topics Covered

1. **Introduction to Development Finance** - Fundamentals and key concepts
2. **Key Performance Indicators (KPIs)** - Financial and impact metrics
3. **Risk Assessment Metrics** - Country, credit, and project risk evaluation
4. **Portfolio Management** - Diversification and performance tracking
5. **Impact Measurement** - Economic and social impact frameworks
6. **Data Quality** - Ensuring reliable and accurate data
7. **Financial Analysis** - Core analytical techniques
8. **Data Relationships** - Understanding correlation vs causation
9. **Interactive Case Studies**:
   - Infrastructure Investment Analysis
   - SME Lending Patterns
   - ESG Scores and Performance

## File Structure

```
dfdp_new/
├── index.html              # Main presentation file
├── styles.css              # CSS styling (adapted for development finance theme)
├── presentation.js         # JavaScript functionality
├── slides-data.js          # Slide content data
├── README.md              # This file
├── story_content/         # Audio files (placeholders)
│   ├── slide01-title.mp3
│   ├── slide02-introduction.mp3
│   ├── slide03-kpis.mp3
│   ├── slide10-infrastructure-case.mp3
│   ├── slide13-results.mp3
│   └── slide14-summary.mp3
└── mobile/               # Image assets
    ├── dfdp_banner.svg
    └── development_finance_intro.png
```

## Usage

### Standalone Usage
1. Open `index.html` in a web browser
2. Use navigation controls to move through slides
3. Click the audio button to play/pause narration
4. Interact with case study exercises on slides 10-12

### LMS Integration
1. Upload all files to your LMS as a SCORM package
2. The presentation will automatically connect to the LMS API
3. Progress and scores will be tracked and reported

## Controls

### Navigation
- **Previous/Next Buttons**: Navigate between slides
- **Keyboard Arrows**: Left/right arrow keys for navigation
- **Progress Bar**: Visual indicator of presentation progress

### Audio
- **Audio Button**: Toggle audio playback
- **Volume Slider**: Adjust audio volume (0-100%)
- **Auto-advance**: Automatically advance to next slide when audio ends

### Interactive Elements
- **Case Study Exercises**: Click elements to explore different analytical approaches
- **Data Viewers**: Access detailed data behind correlations and analysis
- **Mechanism Builders**: Construct causal chains to understand relationships

## Key Learning Objectives

By completing this presentation, users will understand:

1. **Development Finance Fundamentals**
   - Key stakeholders and funding mechanisms
   - Target sectors and development goals
   - Balance between financial returns and impact

2. **Data Analysis Skills**
   - Distinction between correlation and causation
   - Importance of understanding underlying mechanisms
   - Critical evaluation of statistical relationships

3. **Performance Measurement**
   - Financial KPIs (ROI, IRR, NPV, DSCR)
   - Impact KPIs (jobs created, GDP impact, poverty reduction)
   - Risk assessment frameworks

4. **Analytical Best Practices**
   - Data quality assurance
   - Multiple analytical approaches
   - Consideration of confounding variables

## Technical Features

### SCORM Compliance
- Supports both SCORM 1.2 and SCORM 2004 standards
- Tracks completion status and engagement
- Compatible with major LMS platforms

### Responsive Design
- Optimized for desktop (1024x768 and higher)
- Mobile-friendly responsive layout
- Touch-friendly controls for tablets

### Accessibility
- Keyboard navigation support
- Clear visual hierarchy and contrast
- Screen reader compatible structure

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Internet Explorer 11 (limited support)

## Customization

### Modifying Content
Edit `slides-data.js` to change slide content, add new case studies, or modify existing exercises.

### Styling Changes
Modify `styles.css` to adjust colors, fonts, layout, or animations. The current theme uses development finance appropriate colors (deep green primary: #1a472a).

### Functionality Updates
Update `presentation.js` to add new interactive features or modify existing behavior.

### Adding Audio
Replace placeholder audio files in `story_content/` with actual MP3 recordings:
- Ensure consistent audio quality (44.1kHz, 128kbps minimum)
- Follow naming convention: `slideXX-description.mp3`
- Include brief pauses at beginning and end of each recording

## Development Finance Focus Areas

### Key Metrics Covered
- **Financial Performance**: ROI, IRR, NPV, portfolio returns
- **Risk Assessment**: Country risk, credit risk, project risk
- **Impact Measurement**: Economic growth, job creation, poverty reduction
- **ESG Integration**: Environmental, social, and governance factors

### Case Study Themes
- **Infrastructure Investment**: Analyzing correlation between infrastructure spending and economic growth
- **SME Finance**: Understanding digital financial inclusion impacts
- **ESG Performance**: Exploring sustainable finance relationships

### Analytical Frameworks
- **Correlation Analysis**: Understanding statistical relationships
- **Causal Analysis**: Identifying underlying mechanisms
- **Risk Assessment**: Comprehensive risk evaluation approaches
- **Impact Evaluation**: Measuring developmental outcomes

## Deployment

### Web Server
Upload all files to a web server. Ensure proper MIME types are configured for:
- `.mp3` files: `audio/mpeg`
- `.js` files: `application/javascript`
- `.css` files: `text/css`
- `.svg` files: `image/svg+xml`

### LMS Deployment
1. Create a ZIP file containing all files
2. Upload to your LMS as a SCORM package
3. Ensure the manifest file points to `index.html` as the launch file

## Troubleshooting

### Audio Not Playing
- Check browser autoplay policies
- Ensure audio files are accessible and properly formatted
- Verify file paths in `slides-data.js`

### Interactive Elements Not Working
- Check browser console for JavaScript errors
- Ensure all files are uploaded and accessible
- Verify proper file permissions

### Mobile Issues
- Test responsive layout on actual devices
- Verify touch interactions work properly
- Check audio playback on mobile browsers

## Future Enhancements

Potential improvements for future versions:
- Real audio narration files
- Additional case studies from different regions
- More interactive data visualization tools
- Integration with live development finance databases
- Multi-language support
- Advanced analytics dashboard

## License and Attribution

This presentation is based on the original framework by Sethu Nguna from William & Mary. The content has been adapted specifically for development finance education while maintaining the educational integrity and interactive approach of the original work.

## Support

For technical support or questions about this implementation:
1. Check browser console for error messages
2. Ensure all file dependencies are properly uploaded
3. Verify browser compatibility
4. Test in both standalone and LMS environments

## Contributing

To contribute improvements or report issues:
1. Test thoroughly in multiple browsers and environments
2. Maintain the educational focus and professional presentation quality
3. Ensure any new content aligns with development finance best practices
4. Follow the established coding and naming conventions
