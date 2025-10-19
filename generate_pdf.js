const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generatePDF() {
    try {
        // Read the HTML file
        const htmlPath = path.join(__dirname, 'resume.html');
        let html = fs.readFileSync(htmlPath, 'utf8');

        // Check if photo exists
        const photoPath = path.join(__dirname, 'photo.jpg');
        if (fs.existsSync(photoPath)) {
            const photoBase64 = fs.readFileSync(photoPath, 'base64');
            html = html.replace('PHOTO_PLACEHOLDER', photoBase64);
        }

        // Launch browser
        const browser = await puppeteer.launch({
            headless: 'new'
        });

        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'networkidle0' });

        // Generate PDF
        await page.pdf({
            path: 'Reda_Almorsy_Professional_Resume.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0mm',
                right: '0mm',
                bottom: '0mm',
                left: '0mm'
            }
        });

        await browser.close();
        console.log('PDF generated successfully: Reda_Almorsy_Professional_Resume.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
}

generatePDF();
