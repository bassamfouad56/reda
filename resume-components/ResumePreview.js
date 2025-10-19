import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './ResumePreview.css';

function ResumePreview({ resumeData }) {
  const resumeRef = useRef(null);

  const exportToPDF = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Reda_Almorsy_Professional_Resume.pdf');
  };

  return (
    <div className="resume-preview-container">
      <div className="export-toolbar">
        <button className="export-button" onClick={exportToPDF}>
          📄 Export to PDF
        </button>
      </div>

      <div className="resume-preview" ref={resumeRef}>
        <div className="resume-header">
          <div className="header-left">
            <h1>{resumeData.personalInfo.name}</h1>
            <div className="title">{resumeData.personalInfo.title}</div>
            <div className="contact-info">
              <p>
                <strong>Location:</strong> {resumeData.personalInfo.location} |
                <strong> Mobile:</strong> {resumeData.personalInfo.phone}
              </p>
              <p>
                <strong>Email:</strong> {resumeData.personalInfo.email} |
                <strong> Nationality:</strong> {resumeData.personalInfo.nationality}
              </p>
              <p>
                <strong>Date of Birth:</strong> {resumeData.personalInfo.dob}
              </p>
            </div>
          </div>
          {resumeData.personalInfo.photo && (
            <div className="photo-container">
              <img
                src={resumeData.personalInfo.photo}
                alt={resumeData.personalInfo.name}
                className="resume-photo"
              />
            </div>
          )}
        </div>

        <div className="resume-section">
          <h2 className="section-title">PROFESSIONAL SUMMARY</h2>
          <p className="summary-text">{resumeData.summary}</p>
        </div>

        <div className="resume-section">
          <h2 className="section-title">CORE COMPETENCIES</h2>
          <div className="competencies">
            {Object.entries(resumeData.skills).map(([category, skills]) => (
              <p key={category}>
                <strong>{category}:</strong> {skills}
              </p>
            ))}
          </div>
        </div>

        <div className="resume-section">
          <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="job">
              <div className="job-header">
                <div>
                  <div className="company">{exp.company}</div>
                  <div className="job-title">{exp.position}</div>
                </div>
                <div className="duration">{exp.duration}</div>
              </div>
              <ul className="responsibilities">
                {exp.responsibilities.map((resp, respIndex) => (
                  <li key={respIndex}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="resume-section-row">
          <div className="resume-section-half">
            <h2 className="section-title">EDUCATION</h2>
            <p>
              <strong>{resumeData.education.degree}</strong><br />
              {resumeData.education.school}
            </p>
          </div>

          <div className="resume-section-half">
            <h2 className="section-title">LANGUAGES</h2>
            <div className="languages">
              {Object.entries(resumeData.languages).map(([lang, level]) => (
                <p key={lang}>
                  <strong>{lang}:</strong> {level}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="resume-section">
          <h2 className="section-title">KEY ACHIEVEMENTS</h2>
          <ul className="achievements">
            {resumeData.achievements.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ResumePreview;
