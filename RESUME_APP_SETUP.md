# Resume Builder React App - Setup Guide

## Overview
A fully customizable, ATS-friendly resume builder with live preview and PDF export functionality.

## Features
- ✅ Live resume preview as you edit
- ✅ Upload and display your photo
- ✅ Edit all resume sections in real-time
- ✅ Add/remove work experience, skills, achievements
- ✅ Export to professional PDF with one click
- ✅ Responsive design
- ✅ ATS-optimized layout

## Setup Instructions

### Step 1: Wait for React App Creation
The create-react-app is currently installing. Once complete, you'll see a "Success!" message.

### Step 2: Install Additional Dependencies
```bash
cd resume-builder
npm install html2canvas jspdf
```

### Step 3: Copy Component Files
Copy all files from the `resume-components` folder to the appropriate locations:

```bash
# From: D:\Desktop\wbsite\reda\resume-components
# To: D:\Desktop\wbsite\reda\resume-builder\src

# Copy these files:
- App.js → src/App.js
- App.css → src/App.css
- ResumeForm.js → src/components/ResumeForm.js
- ResumeForm.css → src/components/ResumeForm.css
- ResumePreview.js → src/components/ResumePreview.js
- ResumePreview.css → src/components/ResumePreview.css
```

### Step 4: Create Components Folder
```bash
cd resume-builder/src
mkdir components
```

### Step 5: Move Files to Correct Locations
1. Replace `src/App.js` with the new App.js
2. Replace `src/App.css` with the new App.css
3. Move ResumeForm.js and ResumeForm.css to `src/components/`
4. Move ResumePreview.js and ResumePreview.css to `src/components/`

### Step 6: Start the Development Server
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

## How to Use the App

### 1. Personal Information Tab
- Edit your name, title, contact details
- Upload your photo (click "Choose File" under Photo)
- Update location, nationality, date of birth

### 2. Summary Tab
- Edit your professional summary
- The preview updates in real-time

### 3. Experience Tab
- Click on any job to edit company, position, duration
- Edit responsibilities for each job
- Add new responsibilities with "+ Add Responsibility"
- Remove responsibilities with the "✕" button
- Add new jobs with "+ Add Experience"
- Remove jobs with "Remove" button

### 4. Skills Tab
- Edit skills for each category
- Use "|" to separate individual skills

### 5. Other Tab
- Update education details
- Edit language proficiency levels
- Add/edit/remove achievements

### 6. Export to PDF
- Click the "📄 Export to PDF" button in the top right
- Your resume will be downloaded as a professional PDF
- Filename: `Reda_Almorsy_Professional_Resume.pdf`

## Customization Tips

### Adding New Work Experience
1. Go to Experience tab
2. Click "+ Add Experience"
3. Fill in company, position, duration
4. Add responsibilities

### Uploading Your Photo
1. Go to Personal Info tab
2. Click "Choose File" under Photo
3. Select your photo (JPG, PNG, etc.)
4. Photo will appear in the preview immediately

### Changing Colors/Styling
Edit the CSS files to customize colors:
- Header color: Edit `.app-header` in `App.css`
- Section titles: Edit `.section-title` in `ResumePreview.css`
- Buttons: Edit `.btn-primary`, `.btn-secondary` in `ResumeForm.css`

## Keyboard Shortcuts
- **Ctrl+S**: Browser will try to save (use Export button instead)
- **Tab**: Navigate between form fields
- **Enter**: Submit form field

## Troubleshooting

### PDF Export Not Working
Make sure you installed the dependencies:
```bash
npm install html2canvas jspdf
```

### Photo Not Showing
- Check that the photo file is a valid image format (JPG, PNG)
- File size should be reasonable (< 5MB)
- Try a different image if issues persist

### Components Not Found Error
Make sure you created the `components` folder in `src/`:
```bash
mkdir src/components
```

### Styling Issues
Clear your browser cache and refresh:
- Chrome: Ctrl+Shift+R
- Edge: Ctrl+F5

## File Structure
```
resume-builder/
├── public/
├── src/
│   ├── components/
│   │   ├── ResumeForm.js
│   │   ├── ResumeForm.css
│   │   ├── ResumePreview.js
│   │   └── ResumePreview.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Tech Stack
- **React 18**: UI framework
- **html2canvas**: Converts HTML to canvas for PDF
- **jsPDF**: PDF generation library
- **CSS3**: Styling and responsive design

## Browser Support
- ✅ Chrome (Recommended)
- ✅ Edge
- ✅ Firefox
- ✅ Safari

## Tips for Best Results
1. Use a professional headshot photo
2. Keep bullet points concise and action-oriented
3. Use quantifiable achievements (percentages, numbers)
4. Preview the PDF before sending to employers
5. Test the PDF in different PDF viewers

## Next Steps After Setup
1. Upload your photo
2. Customize all sections with your information
3. Review the live preview
4. Export to PDF
5. Send to potential employers!

---

**Need Help?**
Check that all files are in the correct locations and all dependencies are installed.
