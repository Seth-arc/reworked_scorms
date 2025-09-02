# Media Integration in Data Journalism

An interactive presentation exploring different forms and uses of media integration in data journalism.

## Overview

This presentation covers five key areas of media integration in modern data journalism:

1. **Video** - Dynamic storytelling through visual narratives
2. **Audio and Podcasts** - Flexible consumption in various environments
3. **Interactive Graphics** - User-driven data exploration
4. **Infographics** - Visual data representation
5. **Virtual and Augmented Reality** - Immersive data experiences

## Features

- **Interactive Navigation**: Navigate through slides using buttons or keyboard arrows
- **Audio Support**: Optional audio narration for each slide
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with green theme
- **Keyboard Controls**: 
  - Arrow keys for navigation
  - Spacebar for audio play/pause
  - Escape to close settings

## Files Structure

```
midj_new/
├── index.html          # Main presentation file
├── styles.css          # Styling and responsive design
├── presentation.js     # Presentation controller logic
├── slides-data.js      # Slide content and structure
├── assets/             # Images and audio files
│   ├── audio/          # Audio narration files (optional)
│   └── *.png           # Images for each media type
└── README.md           # This file
```

## Usage

1. Open `index.html` in a web browser
2. Use the Previous/Next buttons or arrow keys to navigate
3. Click the Play button or press spacebar to play audio (if available)
4. Use the volume slider to adjust audio levels

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Technical Requirements

- Modern web browser with JavaScript enabled
- No server required - can run locally from file system
- Audio files are optional

## Customization

### Adding Audio Files

1. Place MP3, OGG, or WAV files in `assets/audio/`
2. Update the `audio` property in `slides-data.js` for each slide:

```javascript
{
    id: 1,
    title: "Slide Title",
    content: "...",
    audio: "assets/audio/slide01-intro.mp3"
}
```

### Modifying Content

Edit `slides-data.js` to update slide content, titles, or add new slides.

### Styling Changes

Modify `styles.css` to change colors, fonts, or layout. The main theme color is defined as `#4A9A4A` (green).

## Credits

Based on modern web presentation frameworks with custom styling and functionality for educational use in data journalism courses.
