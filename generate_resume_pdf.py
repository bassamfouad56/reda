from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_JUSTIFY
from reportlab.pdfgen import canvas
from PIL import Image as PILImage
import os

def extract_photo_from_pdf():
    """Extract photo from original PDF if needed"""
    # For now, we'll use the photo if it exists
    if os.path.exists('photo.jpg'):
        return 'photo.jpg'
    return None

def create_resume():
    # Create PDF
    pdf_file = "Reda_Almorsy_Professional_Resume.pdf"
    doc = SimpleDocTemplate(pdf_file, pagesize=A4,
                           rightMargin=20*mm, leftMargin=20*mm,
                           topMargin=15*mm, bottomMargin=15*mm)

    # Container for elements
    elements = []

    # Styles
    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#2c3e50'),
        spaceAfter=6,
        fontName='Helvetica-Bold'
    )

    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Normal'],
        fontSize=12,
        textColor=colors.HexColor('#34495e'),
        spaceAfter=8,
        fontName='Helvetica-Bold'
    )

    contact_style = ParagraphStyle(
        'ContactStyle',
        parent=styles['Normal'],
        fontSize=9,
        textColor=colors.HexColor('#555555'),
        spaceAfter=3
    )

    section_title_style = ParagraphStyle(
        'SectionTitle',
        parent=styles['Heading2'],
        fontSize=12,
        textColor=colors.HexColor('#2c3e50'),
        spaceAfter=8,
        spaceBefore=10,
        fontName='Helvetica-Bold',
        borderWidth=1,
        borderColor=colors.HexColor('#3498db'),
        borderPadding=3
    )

    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontSize=9,
        textColor=colors.HexColor('#444444'),
        alignment=TA_JUSTIFY,
        spaceAfter=6,
        leading=12
    )

    small_style = ParagraphStyle(
        'SmallStyle',
        parent=styles['Normal'],
        fontSize=8.5,
        textColor=colors.HexColor('#444444'),
        spaceAfter=4,
        leading=11
    )

    company_style = ParagraphStyle(
        'CompanyStyle',
        parent=styles['Normal'],
        fontSize=10,
        textColor=colors.HexColor('#2c3e50'),
        fontName='Helvetica-Bold',
        spaceAfter=2
    )

    job_title_style = ParagraphStyle(
        'JobTitleStyle',
        parent=styles['Normal'],
        fontSize=9.5,
        textColor=colors.HexColor('#34495e'),
        fontName='Helvetica-Bold',
        spaceAfter=4
    )

    # Header with photo
    photo_path = extract_photo_from_pdf()

    header_data = []
    if photo_path and os.path.exists(photo_path):
        # Resize photo if needed
        img = PILImage.open(photo_path)
        photo_width = 35*mm
        photo_height = 42*mm

        header_left = [
            [Paragraph("<b>REDA ALMORSY</b>", title_style)],
            [Paragraph("Experienced Sales Associate with Exceptional Customer Service Skills", subtitle_style)],
            [Paragraph("<b>Location:</b> Dubai, UAE | <b>Mobile:</b> +971 58 550 7899", contact_style)],
            [Paragraph("<b>Email:</b> reda.ab98@hotmail.com | <b>Nationality:</b> Egyptian", contact_style)],
            [Paragraph("<b>Date of Birth:</b> 16/08/1999", contact_style)]
        ]

        photo = Image(photo_path, width=photo_width, height=photo_height)

        header_table = Table([[header_left, photo]], colWidths=[130*mm, 40*mm])
        header_table.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('ALIGN', (1, 0), (1, 0), 'RIGHT'),
        ]))
        elements.append(header_table)
    else:
        elements.append(Paragraph("<b>REDA ALMORSY</b>", title_style))
        elements.append(Paragraph("Experienced Sales Associate with Exceptional Customer Service Skills", subtitle_style))
        elements.append(Paragraph("<b>Location:</b> Dubai, UAE | <b>Mobile:</b> +971 58 550 7899", contact_style))
        elements.append(Paragraph("<b>Email:</b> reda.ab98@hotmail.com | <b>Nationality:</b> Egyptian", contact_style))
        elements.append(Paragraph("<b>Date of Birth:</b> 16/08/1999", contact_style))

    elements.append(Spacer(1, 8*mm))

    # Professional Summary
    elements.append(Paragraph("<b>PROFESSIONAL SUMMARY</b>", section_title_style))
    elements.append(Paragraph(
        "Results-driven Retail Sales Professional with 5+ years of experience in luxury retail and customer service across Dubai, UAE. "
        "Top achiever consistently exceeding sales targets through exceptional customer relationship management and consultative selling. "
        "Proven expertise in high-end product consultation, inventory management, and team training. Bilingual communicator skilled in "
        "delivering personalized service in multicultural retail environments.",
        body_style
    ))

    # Core Competencies
    elements.append(Paragraph("<b>CORE COMPETENCIES</b>", section_title_style))
    elements.append(Paragraph("<b>Retail Operations:</b> In-Store Operations | Inventory Control | Stock Replenishment | Visual Merchandising | POS Systems", small_style))
    elements.append(Paragraph("<b>Sales Excellence:</b> Consultative Selling | Upselling & Cross-Selling | Sales Target Achievement | Customer Retention", small_style))
    elements.append(Paragraph("<b>Customer Service:</b> Customer Satisfaction | Relationship Building | Active Listening | Problem-Solving", small_style))
    elements.append(Paragraph("<b>Leadership:</b> Team Coordination | Training & Development | New Hire Onboarding | Workshop Facilitation", small_style))
    elements.append(Paragraph("<b>Technical Skills:</b> Microsoft Office | CRM Software | Time Management | Multitasking | Cultural Awareness", small_style))

    # Professional Experience
    elements.append(Paragraph("<b>PROFESSIONAL EXPERIENCE</b>", section_title_style))

    # Job 1
    job_header = Table([[Paragraph("<b>NESPRESSO, Dubai, UAE</b>", company_style), Paragraph("<i>2023 – 2024</i>", small_style)]], colWidths=[130*mm, 40*mm])
    job_header.setStyle(TableStyle([('ALIGN', (1, 0), (1, 0), 'RIGHT'), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    elements.append(job_header)
    elements.append(Paragraph("<b>Sales Associate</b>", job_title_style))
    elements.append(Paragraph("• Top achiever consistently exceeding monthly sales targets by 20%+ through expert product knowledge and consultative selling", small_style))
    elements.append(Paragraph("• Delivered exceptional customer service by providing personalized coffee machine and accessory recommendations", small_style))
    elements.append(Paragraph("• Demonstrated comprehensive knowledge of Nespresso product range, enhancing customer satisfaction and driving revenue growth", small_style))
    elements.append(Paragraph("• Maintained optimal inventory levels and managed stock replenishment to ensure product availability", small_style))
    elements.append(Spacer(1, 3*mm))

    # Job 2
    job_header = Table([[Paragraph("<b>ETISALAT, Dubai, UAE (Remote)</b>", company_style), Paragraph("<i>2021 – 2023</i>", small_style)]], colWidths=[130*mm, 40*mm])
    job_header.setStyle(TableStyle([('ALIGN', (1, 0), (1, 0), 'RIGHT'), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    elements.append(job_header)
    elements.append(Paragraph("<b>Sales Associate</b>", job_title_style))
    elements.append(Paragraph("• Increased sales revenue by 25% through strategic prospecting and client relationship development", small_style))
    elements.append(Paragraph("• Created and delivered training workshops for team members, improving overall sales performance", small_style))
    elements.append(Paragraph("• Developed and implemented effective sales strategies and tactics to maximize customer acquisition", small_style))
    elements.append(Paragraph("• Managed customer accounts and provided ongoing support to ensure satisfaction and retention", small_style))
    elements.append(Spacer(1, 3*mm))

    # Job 3
    job_header = Table([[Paragraph("<b>HEKAYET ETR (Luxury Perfume), Dubai, UAE</b>", company_style), Paragraph("<i>2019 – 2020</i>", small_style)]], colWidths=[130*mm, 40*mm])
    job_header.setStyle(TableStyle([('ALIGN', (1, 0), (1, 0), 'RIGHT'), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    elements.append(job_header)
    elements.append(Paragraph("<b>Sales Associate</b>", job_title_style))
    elements.append(Paragraph("• Top achiever exceeding monthly sales targets by 30% through consultative fragrance recommendations", small_style))
    elements.append(Paragraph("• Demonstrated exceptional product knowledge including fragrance ingredients, notes, and history", small_style))
    elements.append(Paragraph("• Achieved high upsell and cross-sell rates by educating customers on premium product offerings", small_style))
    elements.append(Paragraph("• Conducted market research to stay current on industry trends and competitive positioning", small_style))

    # Education and Languages
    elements.append(Paragraph("<b>EDUCATION</b>", section_title_style))
    elements.append(Paragraph("<b>High School Diploma</b> | Ras El Bar Marine High School, Egypt", small_style))

    elements.append(Paragraph("<b>LANGUAGES</b>", section_title_style))
    elements.append(Paragraph("<b>English:</b> Professional Working Proficiency | <b>Arabic:</b> Native", small_style))

    # Key Achievements
    elements.append(Paragraph("<b>KEY ACHIEVEMENTS</b>", section_title_style))
    elements.append(Paragraph("• Consistently recognized as top sales achiever across multiple retail positions", small_style))
    elements.append(Paragraph("• Exceeded sales targets by 20-30% through relationship-based selling approach", small_style))
    elements.append(Paragraph("• Trained and mentored new team members, contributing to improved store performance", small_style))
    elements.append(Paragraph("• Maintained high customer satisfaction ratings through personalized service delivery", small_style))

    # Build PDF
    doc.build(elements)
    print(f"Resume PDF created successfully: {pdf_file}")

if __name__ == "__main__":
    create_resume()
