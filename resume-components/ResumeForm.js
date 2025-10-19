import React, { useState } from 'react';
import './ResumeForm.css';

function ResumeForm({ resumeData, updateResumeData }) {
  const [activeSection, setActiveSection] = useState('personalInfo');

  const handlePersonalInfoChange = (field, value) => {
    updateResumeData('personalInfo', {
      ...resumeData.personalInfo,
      [field]: value
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handlePersonalInfoChange('photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSummaryChange = (value) => {
    updateResumeData('summary', value);
  };

  const handleExperienceChange = (index, field, value) => {
    const newExperience = [...resumeData.experience];
    newExperience[index] = {
      ...newExperience[index],
      [field]: value
    };
    updateResumeData('experience', newExperience);
  };

  const handleResponsibilityChange = (expIndex, respIndex, value) => {
    const newExperience = [...resumeData.experience];
    const newResponsibilities = [...newExperience[expIndex].responsibilities];
    newResponsibilities[respIndex] = value;
    newExperience[expIndex] = {
      ...newExperience[expIndex],
      responsibilities: newResponsibilities
    };
    updateResumeData('experience', newExperience);
  };

  const addResponsibility = (expIndex) => {
    const newExperience = [...resumeData.experience];
    newExperience[expIndex].responsibilities.push('New responsibility');
    updateResumeData('experience', newExperience);
  };

  const removeResponsibility = (expIndex, respIndex) => {
    const newExperience = [...resumeData.experience];
    newExperience[expIndex].responsibilities.splice(respIndex, 1);
    updateResumeData('experience', newExperience);
  };

  const addExperience = () => {
    const newExperience = [
      ...resumeData.experience,
      {
        id: Date.now(),
        company: 'New Company',
        position: 'Position',
        duration: '2024 – Present',
        responsibilities: ['New responsibility']
      }
    ];
    updateResumeData('experience', newExperience);
  };

  const removeExperience = (index) => {
    const newExperience = resumeData.experience.filter((_, i) => i !== index);
    updateResumeData('experience', newExperience);
  };

  const handleSkillChange = (category, value) => {
    updateResumeData('skills', {
      ...resumeData.skills,
      [category]: value
    });
  };

  const handleEducationChange = (field, value) => {
    updateResumeData('education', {
      ...resumeData.education,
      [field]: value
    });
  };

  const handleLanguageChange = (lang, value) => {
    updateResumeData('languages', {
      ...resumeData.languages,
      [lang]: value
    });
  };

  const handleAchievementChange = (index, value) => {
    const newAchievements = [...resumeData.achievements];
    newAchievements[index] = value;
    updateResumeData('achievements', newAchievements);
  };

  const addAchievement = () => {
    updateResumeData('achievements', [...resumeData.achievements, 'New achievement']);
  };

  const removeAchievement = (index) => {
    const newAchievements = resumeData.achievements.filter((_, i) => i !== index);
    updateResumeData('achievements', newAchievements);
  };

  return (
    <div className="resume-form">
      <div className="form-tabs">
        <button
          className={activeSection === 'personalInfo' ? 'active' : ''}
          onClick={() => setActiveSection('personalInfo')}
        >
          Personal Info
        </button>
        <button
          className={activeSection === 'summary' ? 'active' : ''}
          onClick={() => setActiveSection('summary')}
        >
          Summary
        </button>
        <button
          className={activeSection === 'experience' ? 'active' : ''}
          onClick={() => setActiveSection('experience')}
        >
          Experience
        </button>
        <button
          className={activeSection === 'skills' ? 'active' : ''}
          onClick={() => setActiveSection('skills')}
        >
          Skills
        </button>
        <button
          className={activeSection === 'other' ? 'active' : ''}
          onClick={() => setActiveSection('other')}
        >
          Other
        </button>
      </div>

      <div className="form-content">
        {activeSection === 'personalInfo' && (
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={resumeData.personalInfo.name}
                onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Professional Title</label>
              <input
                type="text"
                value={resumeData.personalInfo.title}
                onChange={(e) => handlePersonalInfoChange('title', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
              />
              {resumeData.personalInfo.photo && (
                <img
                  src={resumeData.personalInfo.photo}
                  alt="Preview"
                  className="photo-preview"
                />
              )}
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={resumeData.personalInfo.location}
                onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                value={resumeData.personalInfo.phone}
                onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={resumeData.personalInfo.email}
                onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Nationality</label>
              <input
                type="text"
                value={resumeData.personalInfo.nationality}
                onChange={(e) => handlePersonalInfoChange('nationality', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="text"
                value={resumeData.personalInfo.dob}
                onChange={(e) => handlePersonalInfoChange('dob', e.target.value)}
              />
            </div>
          </div>
        )}

        {activeSection === 'summary' && (
          <div className="form-section">
            <h3>Professional Summary</h3>
            <div className="form-group">
              <textarea
                rows="6"
                value={resumeData.summary}
                onChange={(e) => handleSummaryChange(e.target.value)}
              />
            </div>
          </div>
        )}

        {activeSection === 'experience' && (
          <div className="form-section">
            <h3>Work Experience</h3>
            {resumeData.experience.map((exp, expIndex) => (
              <div key={exp.id} className="experience-item">
                <div className="experience-header">
                  <h4>Job {expIndex + 1}</h4>
                  <button
                    className="btn-danger"
                    onClick={() => removeExperience(expIndex)}
                  >
                    Remove
                  </button>
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(expIndex, 'company', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => handleExperienceChange(expIndex, 'position', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => handleExperienceChange(expIndex, 'duration', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Responsibilities</label>
                  {exp.responsibilities.map((resp, respIndex) => (
                    <div key={respIndex} className="responsibility-item">
                      <textarea
                        rows="2"
                        value={resp}
                        onChange={(e) => handleResponsibilityChange(expIndex, respIndex, e.target.value)}
                      />
                      <button
                        className="btn-small btn-danger"
                        onClick={() => removeResponsibility(expIndex, respIndex)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    className="btn-secondary"
                    onClick={() => addResponsibility(expIndex)}
                  >
                    + Add Responsibility
                  </button>
                </div>
              </div>
            ))}
            <button className="btn-primary" onClick={addExperience}>
              + Add Experience
            </button>
          </div>
        )}

        {activeSection === 'skills' && (
          <div className="form-section">
            <h3>Core Competencies</h3>
            {Object.entries(resumeData.skills).map(([category, skills]) => (
              <div key={category} className="form-group">
                <label>{category}</label>
                <textarea
                  rows="2"
                  value={skills}
                  onChange={(e) => handleSkillChange(category, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}

        {activeSection === 'other' && (
          <div className="form-section">
            <h3>Education</h3>
            <div className="form-group">
              <label>Degree</label>
              <input
                type="text"
                value={resumeData.education.degree}
                onChange={(e) => handleEducationChange('degree', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>School</label>
              <input
                type="text"
                value={resumeData.education.school}
                onChange={(e) => handleEducationChange('school', e.target.value)}
              />
            </div>

            <h3>Languages</h3>
            {Object.entries(resumeData.languages).map(([lang, level]) => (
              <div key={lang} className="form-group">
                <label>{lang}</label>
                <input
                  type="text"
                  value={level}
                  onChange={(e) => handleLanguageChange(lang, e.target.value)}
                />
              </div>
            ))}

            <h3>Key Achievements</h3>
            {resumeData.achievements.map((achievement, index) => (
              <div key={index} className="achievement-item">
                <textarea
                  rows="2"
                  value={achievement}
                  onChange={(e) => handleAchievementChange(index, e.target.value)}
                />
                <button
                  className="btn-small btn-danger"
                  onClick={() => removeAchievement(index)}
                >
                  ✕
                </button>
              </div>
            ))}
            <button className="btn-secondary" onClick={addAchievement}>
              + Add Achievement
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeForm;
