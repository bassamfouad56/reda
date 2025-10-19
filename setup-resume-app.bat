@echo off
echo ================================================
echo Resume Builder App - Automated Setup
echo ================================================
echo.

echo Step 1: Creating components directory...
mkdir "resume-builder\src\components" 2>nul
echo Done!
echo.

echo Step 2: Copying component files...
copy /Y "resume-components\App.js" "resume-builder\src\App.js"
copy /Y "resume-components\App.css" "resume-builder\src\App.css"
copy /Y "resume-components\ResumeForm.js" "resume-builder\src\components\ResumeForm.js"
copy /Y "resume-components\ResumeForm.css" "resume-builder\src\components\ResumeForm.css"
copy /Y "resume-components\ResumePreview.js" "resume-builder\src\components\ResumePreview.js"
copy /Y "resume-components\ResumePreview.css" "resume-builder\src\components\ResumePreview.css"
echo Done!
echo.

echo Step 3: Installing additional dependencies...
cd resume-builder
call npm install html2canvas jspdf
echo Done!
echo.

echo ================================================
echo Setup Complete!
echo ================================================
echo.
echo To start the app:
echo   cd resume-builder
echo   npm start
echo.
pause
