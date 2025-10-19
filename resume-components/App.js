import React, { useState, useEffect } from 'react';
import './App.css';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import ATSFeedbackPanel from './components/ATSFeedbackPanel';
import { analyzeResume } from './utils/ATSAnalyzer';

// Default resume data
const defaultResumeData = {
    personalInfo: {
      name: 'Reda Almorsy',
      title: 'Experienced Sales Associate with Exceptional Customer Service Skills',
      location: 'Dubai, UAE',
      phone: '+971 58 550 7899',
      email: 'reda.ab98@hotmail.com',
      nationality: 'Egyptian',
      dob: '16/08/1999',
      photo: null
    },
    summary: 'Results-driven Retail Sales Professional with 5+ years of experience in luxury retail and customer service across Dubai, UAE. Top achiever consistently exceeding sales targets through exceptional customer relationship management and consultative selling. Proven expertise in high-end product consultation, inventory management, and team training. Bilingual communicator skilled in delivering personalized service in multicultural retail environments.',
    experience: [
      {
        id: 1,
        company: 'NESPRESSO, Dubai, UAE',
        position: 'Sales Associate',
        duration: '2023 – 2024',
        responsibilities: [
          'Top achiever consistently exceeding monthly sales targets by 20%+ through expert product knowledge and consultative selling',
          'Delivered exceptional customer service by providing personalized coffee machine and accessory recommendations',
          'Demonstrated comprehensive knowledge of Nespresso product range, enhancing customer satisfaction and driving revenue growth',
          'Maintained optimal inventory levels and managed stock replenishment to ensure product availability'
        ]
      },
      {
        id: 2,
        company: 'ETISALAT, Dubai, UAE (Remote)',
        position: 'Sales Associate',
        duration: '2021 – 2023',
        responsibilities: [
          'Increased sales revenue by 25% through strategic prospecting and client relationship development',
          'Created and delivered training workshops for team members, improving overall sales performance',
          'Developed and implemented effective sales strategies and tactics to maximize customer acquisition',
          'Managed customer accounts and provided ongoing support to ensure satisfaction and retention'
        ]
      },
      {
        id: 3,
        company: 'HEKAYET ETR (Luxury Perfume), Dubai, UAE',
        position: 'Sales Associate',
        duration: '2019 – 2020',
        responsibilities: [
          'Top achiever exceeding monthly sales targets by 30% through consultative fragrance recommendations',
          'Demonstrated exceptional product knowledge including fragrance ingredients, notes, and history',
          'Achieved high upsell and cross-sell rates by educating customers on premium product offerings',
          'Conducted market research to stay current on industry trends and competitive positioning'
        ]
      }
    ],
    skills: {
      'Retail Operations': 'In-Store Operations | Inventory Control | Stock Replenishment | Visual Merchandising | POS Systems',
      'Sales Excellence': 'Consultative Selling | Upselling & Cross-Selling | Sales Target Achievement | Customer Retention',
      'Customer Service': 'Customer Satisfaction | Relationship Building | Active Listening | Problem-Solving',
      'Leadership': 'Team Coordination | Training & Development | New Hire Onboarding | Workshop Facilitation',
      'Technical Skills': 'Microsoft Office | CRM Software | Time Management | Multitasking | Cultural Awareness'
    },
    education: {
      degree: 'High School Diploma',
      school: 'Ras El Bar Marine High School, Egypt'
    },
    languages: {
      English: 'Professional Working Proficiency',
      Arabic: 'Native'
    },
    achievements: [
      'Consistently recognized as top sales achiever across multiple retail positions',
      'Exceeded sales targets by 20-30% through relationship-based selling approach',
      'Trained and mentored new team members, contributing to improved store performance',
      'Maintained high customer satisfaction ratings through personalized service delivery'
    ]
};

function App() {
  // Load saved data from localStorage or use default
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : defaultResumeData;
  });

  // ATS analysis state
  const [atsReport, setAtsReport] = useState(null);

  // Auto-save to localStorage whenever resumeData changes
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  // Real-time ATS analysis
  useEffect(() => {
    const analyze = async () => {
      try {
        const report = analyzeResume(resumeData);
        setAtsReport(report);
      } catch (error) {
        console.error('ATS Analysis Error:', error);
      }
    };

    // Debounce analysis to avoid excessive calculations
    const timer = setTimeout(analyze, 500);
    return () => clearTimeout(timer);
  }, [resumeData]);

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Resume Builder</h1>
        <p>Customize your professional resume in real-time</p>
      </header>
      <div className="app-container">
        <ResumeForm
          resumeData={resumeData}
          updateResumeData={updateResumeData}
        />
        <ResumePreview
          resumeData={resumeData}
        />
        <ATSFeedbackPanel
          atsReport={atsReport}
        />
      </div>
    </div>
  );
}

export default App;
