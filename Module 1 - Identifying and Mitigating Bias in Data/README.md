# Identifying and Mitigating Bias in Data - SCORM Package

This is a SCORM 1.3 compliant learning package focused on understanding and addressing bias in development finance data, specifically designed for data journalists, policy makers, civil society advocates, and development professionals.

## Course Overview

**Duration:** Approximately 45 minutes  
**Level:** Intermediate  
**Format:** Interactive HTML5 presentation with audio narration and quiz

## Learning Objectives

By the end of this course, learners will be able to:

1. **Identify** various types of data bias including selection, measurement, and historical bias
2. **Understand** the impact of bias on machine learning algorithms and decision-making
3. **Apply** detection techniques to identify bias in datasets and models
4. **Implement** data-level and algorithm-level mitigation strategies
5. **Establish** monitoring and governance processes for ongoing bias management

## Course Structure

### Module 1: Understanding Data Bias (Slides 1-6)
- Introduction to data bias concepts
- Types of bias: Selection, Measurement, Historical, and Algorithmic
- Real-world examples and case studies

### Module 2: Detection and Analysis (Slides 7-9)
- Bias detection techniques and tools
- Statistical methods and fairness metrics
- Interactive bias detection exercise

### Module 3: Mitigation Strategies (Slides 10-12)
- Data-level mitigation approaches
- Algorithm-level fairness techniques
- Monitoring and governance frameworks

### Module 4: Assessment and Conclusion (Slides 13-15)
- Knowledge check quiz with matching exercise
- Results and feedback
- Key takeaways and next steps

## Technical Requirements

- **Browser:** Chrome 70+, Firefox 65+, Safari 12+, Edge 79+
- **JavaScript:** Must be enabled
- **Audio:** For optimal experience (optional)
- **Screen Resolution:** 1024x768 or higher recommended

## SCORM Compatibility

- **Standard:** SCORM 1.3 (2004 4th Edition)
- **Tracking:** Completion status and quiz scores
- **LMS Integration:** Compatible with major LMS platforms

## File Structure

```
imbd_new/
├── index.html              # Standalone presentation
├── index_lms.html           # LMS launch file
├── imsmanifest.xml          # SCORM manifest
├── metadata.xml             # Learning object metadata
├── presentation.js          # Main JavaScript functionality
├── slides-data.js           # Slide content and data
├── styles.css               # CSS styling
├── mobile/                  # Image assets
│   ├── imbd_banner.svg
│   └── various image files
├── story_content/           # Audio narration files
│   └── slideXX-*.mp3
└── lms/                     # SCORM integration files
    └── scormdriver.js
```

## Installation Instructions

### For LMS Deployment:
1. Create a ZIP file containing all files and folders
2. Upload to your LMS as a SCORM package
3. The LMS will use `index_lms.html` as the launch file

### For Standalone Use:
1. Extract all files to a web server
2. Open `index.html` in a web browser
3. Ensure all file paths are accessible

## Navigation and Controls

- **Previous/Next:** Navigate between slides
- **Audio Controls:** Play/pause narration and adjust volume
- **Progress Bar:** Visual indication of course progress
- **Keyboard Support:** Arrow keys for navigation, spacebar for audio toggle

## Quiz and Assessment

The course includes an interactive matching exercise where learners connect bias types with appropriate mitigation strategies:

- **Selection Bias** → Random Sampling
- **Measurement Bias** → Standardized Protocols  
- **Historical Bias** → Diverse Training Data

**Passing Score:** 67% (2 out of 3 correct matches)

## Customization

### Content Updates:
- Edit `slides-data.js` to modify slide content
- Update `styles.css` for visual customization
- Replace audio files in `story_content/` directory

### Adding Slides:
1. Add new slide object to `slidesData` array in `slides-data.js`
2. Include corresponding audio file
3. Update total slide count in navigation

## Accessibility Features

- Keyboard navigation support
- Alt text for images
- High contrast color scheme
- Optional audio narration
- Screen reader compatible structure

## Support and Troubleshooting

### Common Issues:

**Audio Not Playing:**
- Check browser autoplay policies
- Verify audio file paths and formats
- Ensure MP3 codec support

**SCORM Issues:**
- Verify LMS SCORM 1.3 compatibility
- Check manifest file syntax
- Ensure proper file permissions

**Display Problems:**
- Confirm JavaScript is enabled
- Check browser compatibility
- Verify CSS file loading

## Version History

- **v1.0** (2025): Initial release with comprehensive bias curriculum
- Interactive exercises and SCORM 1.3 compliance
- Responsive design for multiple devices

## License and Copyright

Copyright © 2025 William & Mary. All rights reserved.  
Educational use permitted under institutional license.

This course content is based on current research in algorithmic fairness and responsible AI practices. Content should be reviewed and updated regularly to reflect evolving best practices in the field.

## Contact Information

For technical support or content questions, please contact your LMS administrator or course instructor.
