# Correlation vs Causation - HTML5 Presentation

This is a custom HTML5 recreation of the original Articulate Storyline SCORM package "Correlation vs Causation" by Sethu Nguna from William & Mary.

## Features

- **14 Interactive Slides** covering correlation and causation concepts
- **Audio Narration** with volume controls and auto-advance
- **Interactive Quiz** with drag-and-drop matching exercise
- **SCORM 1.2/2004 Compatibility** for LMS integration
- **Responsive Design** that works on desktop and mobile
- **Keyboard Navigation** support
- **Progress Tracking** with visual progress bar
- **Settings Panel** for customization options

## File Structure

```
/
├── index.html              # Main presentation file
├── styles.css              # CSS styling
├── presentation.js         # JavaScript functionality
├── slides-data.js          # Slide content data
├── README.md              # This file
├── story_content/         # Audio files
│   ├── 6lZvXIapDQJ_44100_56_0.mp3
│   ├── 6GjoSoArgeJ_44100_56_0.mp3
│   ├── 6fwK5Iik5aI_44100_56_0.mp3
│   ├── 63HfwZx9T4p_44100_56_0.mp3
│   ├── 6J8mVSACTJq_44100_56_0.mp3
│   └── 6WxHxIcFE6h_44100_56_0.mp3
└── mobile/               # Image assets
    ├── 5Z0aWsAYAkF_DX752_DY752_CX591_CY591.png
    ├── 5fEJdwQc73I_DX276_DY276_CX214_CY111.png
    ├── 6RTmsvd8zzd_DX934_DY934_CX735_CY384.jpg
    ├── 6rGZH9JXzrr_DX918_DY918_CX459_CY185.jpg
    └── 6bEnImb4Y0Z_P_19_49_680_417_DX1124_DY1124_CX680_CY418.gif
```

## Usage

### Standalone Usage
1. Open `index.html` in a web browser
2. Use navigation controls to move through slides
3. Click the audio button to play/pause narration
4. Complete the interactive quiz on slide 12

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

### Settings
- **Settings Button** (⚙️): Access presentation options
- **Auto-advance toggle**: Enable/disable automatic slide progression
- **Captions toggle**: Show/hide captions (if available)

### Quiz Features
- **Drag-and-Drop Matching**: Click terms and definitions to match them
- **Check Answers**: Validate quiz responses
- **Reset**: Clear all answers and try again
- **Results**: View final score and feedback

## Technical Features

### SCORM Compliance
- Supports both SCORM 1.2 and SCORM 2004 standards
- Tracks completion status and scores
- Compatible with major LMS platforms

### Responsive Design
- Optimized for desktop (1024x768 and higher)
- Mobile-friendly responsive layout
- Touch-friendly controls for tablets

### Accessibility
- Keyboard navigation support
- Alt text for images
- High contrast colors
- Screen reader compatible

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Internet Explorer 11 (limited support)

## Content Overview

1. **Title Slide**: Introduction to the topic
2. **Introduction**: Overview of correlation vs causation
3. **Correlation Introduction**: Basic definition and types
4. **Correlation Formula**: Mathematical formula explanation
5. **Correlation Example**: Visual examples with scatter plots
6. **Correlation Formula (Detailed)**: In-depth formula breakdown
7. **Correlation Animation**: Interactive visualization
8. **Correlation Considerations**: Important factors to consider
9. **Causation Introduction**: Definition and criteria
10. **Correlation ≠ Causation**: Key principle explanation
11. **Video Content**: Multimedia explanation
12. **Quiz**: Interactive matching exercise
13. **Results**: Quiz feedback and scoring
14. **Thank You**: Conclusion and summary

## Customization

### Modifying Content
Edit `slides-data.js` to change slide content, titles, or add new slides.

### Styling Changes
Modify `styles.css` to adjust colors, fonts, layout, or animations.

### Functionality Updates
Update `presentation.js` to add new features or modify existing behavior.

## Deployment

### Web Server
Upload all files to a web server. Ensure proper MIME types are configured for:
- `.mp3` files: `audio/mpeg`
- `.js` files: `application/javascript`
- `.css` files: `text/css`

### LMS Deployment
1. Create a ZIP file containing all files
2. Upload to your LMS as a SCORM package
3. Ensure the manifest file points to `index.html` as the launch file

## Troubleshooting

### Audio Not Playing
- Check browser autoplay policies
- Ensure audio files are accessible
- Verify file paths in `slides-data.js`

### SCORM Issues
- Verify LMS SCORM API compatibility
- Check browser console for JavaScript errors
- Ensure proper file permissions on LMS

### Mobile Issues
- Test responsive layout on actual devices
- Verify touch interactions work properly
- Check audio playback on mobile browsers

## License

This presentation is based on the original work by Sethu Nguna from William & Mary. The HTML5 recreation maintains the educational content while providing a modern, web-compatible implementation.

## Support

For technical support or questions about this implementation, please refer to the browser console for error messages and ensure all file dependencies are properly uploaded and accessible.
