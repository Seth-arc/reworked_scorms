# Audio Files for Data Journalism Case Study Presentation

## Overview
This folder contains audio placeholders for the 12-slide presentation on Data Journalism in Action. Each file corresponds to narration for a specific slide.

## Audio File Structure

| File | Slide | Title | Duration | Description |
|------|-------|-------|----------|-------------|
| `slide01-intro.mp3` | 1 | Introduction | 25s | Welcome and overview of the presentation |
| `slide02-instructions.mp3` | 2 | Instructions | 35s | Framework for analyzing case studies |
| `slide03-nyt-intro.mp3` | 3 | NYT Case Study | 40s | Introduction to Daniel Berehulak's work |
| `slide04-nyt-access.mp3` | 4 | NYT Interactive | 45s | Guidance for exploring the NYT story |
| `slide05-guardian-intro.mp3` | 5 | Guardian Case Study | 45s | Introduction to Makoko mapping project |
| `slide06-guardian-access.mp3` | 6 | Guardian Interactive | 40s | Guidance for exploring Guardian story |
| `slide07-scmp-intro.mp3` | 7 | SCMP Case Study | 45s | Introduction to Belt and Road coverage |
| `slide08-scmp-access.mp3` | 8 | SCMP Interactive | 40s | Guidance for exploring SCMP story |
| `slide09-pudding-intro.mp3` | 9 | Pudding Case Study | 45s | Introduction to computational journalism |
| `slide10-pudding-access.mp3` | 10 | Pudding Interactive | 45s | Guidance for exploring Pudding story |
| `slide11-summary.mp3` | 11 | Summary | 50s | Synthesis of key insights |
| `slide12-conclusion.mp3` | 12 | Conclusion | 40s | Future of data journalism |

## Replacing Placeholder Files

### Current Status
The current files are text placeholders containing:
- Audio file description
- Duration information
- Script excerpt
- Instructions for replacement

### To Create Actual Audio Files:

1. **Record Audio**: Use the detailed scripts from `Audio_Scripts.md` in the project root
2. **Audio Format**: Save as MP3 files with the exact filenames listed above
3. **Quality Settings**: Recommended settings:
   - Bitrate: 128-192 kbps
   - Sample Rate: 44.1 kHz
   - Mono or Stereo: Mono (sufficient for narration)
4. **Replace Files**: Overwrite the placeholder files with actual MP3 recordings

### Script Source
Complete narration scripts are available in:
- `Audio_Scripts.md` (project root) - Detailed scripts with production notes
- Previous slide text content - Available in `slides-data.js` before audio path updates

### Audio Production Tips

1. **Consistent Voice**: Use the same narrator for all slides
2. **Professional Quality**: Record in a quiet environment with good microphone
3. **Pacing**: Allow natural pauses for comprehension
4. **Tone**: Professional but engaging, appropriate for educational content
5. **Volume Levels**: Normalize audio levels across all files

### Testing Audio Integration

After replacing placeholder files:
1. Test audio playback in the presentation
2. Verify timing aligns with slide durations
3. Check volume levels are consistent
4. Test play/pause controls functionality
5. Ensure audio advances properly between slides

## Technical Integration

The presentation automatically references these audio files through:
- `slides-data.js`: Contains audio file paths for each slide
- `presentation.js`: Handles audio loading and playback
- Audio controls in the presentation interface

## File Naming Convention

- Format: `slideXX-description.mp3`
- Leading zeros for slide numbers (01, 02, etc.)
- Descriptive names for easy identification
- Consistent `.mp3` extension

## Backup Considerations

- Keep original recordings as backup
- Consider creating compressed versions for web delivery
- Test compatibility across different browsers and devices

