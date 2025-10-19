import { atsKeywords, keywordPhrases } from './atsKeywords';

/**
 * ATS Resume Analyzer - Real-time content analysis
 * Provides scoring and recommendations based on 2025 ATS best practices
 */

class ATSAnalyzer {
  constructor(resumeData) {
    this.resumeData = resumeData;
    this.fullText = this.extractAllText();
    this.textLower = this.fullText.toLowerCase();
  }

  /**
   * Extract all text from resume data
   */
  extractAllText() {
    const parts = [];

    // Personal info
    if (this.resumeData.personalInfo) {
      parts.push(this.resumeData.personalInfo.name || '');
      parts.push(this.resumeData.personalInfo.title || '');
    }

    // Summary
    parts.push(this.resumeData.summary || '');

    // Experience
    if (this.resumeData.experience) {
      this.resumeData.experience.forEach(exp => {
        parts.push(exp.company || '');
        parts.push(exp.position || '');
        if (exp.responsibilities) {
          parts.push(...exp.responsibilities);
        }
      });
    }

    // Skills
    if (this.resumeData.skills) {
      Object.values(this.resumeData.skills).forEach(skill => {
        parts.push(skill);
      });
    }

    // Education
    if (this.resumeData.education) {
      parts.push(this.resumeData.education.degree || '');
      parts.push(this.resumeData.education.school || '');
    }

    // Achievements
    if (this.resumeData.achievements) {
      parts.push(...this.resumeData.achievements);
    }

    return parts.join(' ');
  }

  /**
   * Count keyword occurrences
   */
  countKeyword(keyword) {
    const regex = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const matches = this.fullText.match(regex);
    return matches ? matches.length : 0;
  }

  /**
   * Analyze critical keywords
   */
  analyzeCriticalKeywords() {
    const found = [];
    const missing = [];

    atsKeywords.critical.forEach(keyword => {
      const count = this.countKeyword(keyword);
      if (count > 0) {
        found.push({ keyword, count });
      } else {
        missing.push(keyword);
      }
    });

    return { found, missing };
  }

  /**
   * Analyze all keyword categories
   */
  analyzeAllKeywords() {
    const categories = {};

    Object.keys(atsKeywords).forEach(category => {
      if (category === 'metricIndicators') return; // Handle separately

      const keywords = atsKeywords[category];
      const found = [];

      keywords.forEach(keyword => {
        const count = this.countKeyword(keyword);
        if (count > 0) {
          found.push({ keyword, count });
        }
      });

      categories[category] = {
        total: keywords.length,
        found: found.length,
        keywords: found,
        percentage: Math.round((found.length / keywords.length) * 100)
      };
    });

    return categories;
  }

  /**
   * Check for quantifiable achievements (metrics)
   */
  analyzeMetrics() {
    const hasMetrics = atsKeywords.metricIndicators.some(indicator =>
      this.textLower.includes(indicator.toLowerCase())
    );

    // Count numeric patterns
    const numberPattern = /\d+%|\d+\s*percent|\$\d+|#\d+/gi;
    const metrics = this.fullText.match(numberPattern) || [];

    return {
      hasMetrics,
      count: metrics.length,
      examples: metrics.slice(0, 5) // First 5 examples
    };
  }

  /**
   * Analyze action verbs usage
   */
  analyzeActionVerbs() {
    const found = [];

    atsKeywords.actionVerbs.forEach(verb => {
      if (this.textLower.includes(verb.toLowerCase())) {
        found.push(verb);
      }
    });

    return {
      count: found.length,
      verbs: found,
      score: Math.min(100, (found.length / 10) * 100) // 10+ is perfect
    };
  }

  /**
   * Check resume length and bullet point optimization
   */
  analyzeLength() {
    const wordCount = this.fullText.split(/\s+/).filter(word => word.length > 0).length;
    const bulletPoints = [];

    // Analyze bullet points length
    if (this.resumeData.experience) {
      this.resumeData.experience.forEach(exp => {
        if (exp.responsibilities) {
          exp.responsibilities.forEach(resp => {
            const words = resp.split(/\s+/).length;
            bulletPoints.push({
              text: resp.substring(0, 50) + '...',
              words,
              optimal: words >= 10 && words <= 30
            });
          });
        }
      });
    }

    return {
      totalWords: wordCount,
      bulletPoints,
      optimalBullets: bulletPoints.filter(bp => bp.optimal).length,
      totalBullets: bulletPoints.length
    };
  }

  /**
   * Check for job title match
   */
  analyzeJobTitle() {
    const title = this.resumeData.personalInfo?.title?.toLowerCase() || '';
    const hasRetail = title.includes('retail') || title.includes('sales');
    const hasSales = title.includes('sales') || title.includes('associate');

    return {
      hasRelevantTitle: hasRetail || hasSales,
      title: this.resumeData.personalInfo?.title || '',
      suggestion: !hasRetail && !hasSales ?
        'Consider including "Sales" or "Retail" in your professional title' : null
    };
  }

  /**
   * Calculate overall ATS score (0-100)
   */
  calculateScore() {
    const critical = this.analyzeCriticalKeywords();
    const allKeywords = this.analyzeAllKeywords();
    const metrics = this.analyzeMetrics();
    const actionVerbs = this.analyzeActionVerbs();
    const length = this.analyzeLength();
    const jobTitle = this.analyzeJobTitle();

    // Weighted scoring system
    const scores = {
      criticalKeywords: (critical.found.length / critical.missing.length) * 25, // 25%
      hardSkills: (allKeywords.hardSkills?.percentage || 0) * 0.20, // 20%
      softSkills: (allKeywords.softSkills?.percentage || 0) * 0.10, // 10%
      salesTerms: (allKeywords.salesTerms?.percentage || 0) * 0.15, // 15%
      metrics: metrics.hasMetrics ? 15 : 0, // 15%
      actionVerbs: actionVerbs.score * 0.10, // 10%
      jobTitle: jobTitle.hasRelevantTitle ? 5 : 0 // 5%
    };

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

    return {
      overall: Math.min(100, Math.round(totalScore)),
      breakdown: scores,
      grade: this.getGrade(totalScore)
    };
  }

  /**
   * Get letter grade from score
   */
  getGrade(score) {
    if (score >= 90) return { letter: 'A+', color: '#27ae60', status: 'Excellent' };
    if (score >= 80) return { letter: 'A', color: '#2ecc71', status: 'Very Good' };
    if (score >= 70) return { letter: 'B', color: '#f39c12', status: 'Good' };
    if (score >= 60) return { letter: 'C', color: '#e67e22', status: 'Fair' };
    return { letter: 'D', color: '#e74c3c', status: 'Needs Improvement' };
  }

  /**
   * Generate actionable recommendations
   */
  generateRecommendations() {
    const recommendations = [];
    const critical = this.analyzeCriticalKeywords();
    const metrics = this.analyzeMetrics();
    const actionVerbs = this.analyzeActionVerbs();
    const allKeywords = this.analyzeAllKeywords();
    const jobTitle = this.analyzeJobTitle();

    // Critical keywords missing
    if (critical.missing.length > 0) {
      recommendations.push({
        priority: 'high',
        category: 'Keywords',
        issue: `Missing ${critical.missing.length} critical retail keywords`,
        action: `Add these keywords: ${critical.missing.slice(0, 3).join(', ')}`,
        impact: '+15 points'
      });
    }

    // Lack of metrics
    if (metrics.count < 3) {
      recommendations.push({
        priority: 'high',
        category: 'Achievements',
        issue: 'Not enough quantifiable achievements',
        action: 'Add specific numbers, percentages, or metrics to your accomplishments (e.g., "Exceeded sales targets by 25%")',
        impact: '+15 points'
      });
    }

    // Weak action verbs
    if (actionVerbs.count < 5) {
      recommendations.push({
        priority: 'medium',
        category: 'Action Verbs',
        issue: 'Limited use of strong action verbs',
        action: 'Start bullet points with power verbs like: achieved, exceeded, improved, managed, developed',
        impact: '+10 points'
      });
    }

    // Missing hard skills
    if (allKeywords.hardSkills.percentage < 30) {
      recommendations.push({
        priority: 'high',
        category: 'Technical Skills',
        issue: 'Low coverage of hard/technical skills',
        action: 'Add relevant skills: POS Systems, CRM, Inventory Management, Visual Merchandising',
        impact: '+20 points'
      });
    }

    // Job title optimization
    if (jobTitle.suggestion) {
      recommendations.push({
        priority: 'medium',
        category: 'Job Title',
        issue: 'Professional title could be more ATS-friendly',
        action: jobTitle.suggestion,
        impact: '+5 points'
      });
    }

    // Sales-specific terms
    if (allKeywords.salesTerms.percentage < 20) {
      recommendations.push({
        priority: 'medium',
        category: 'Sales Keywords',
        issue: 'Limited sales-specific terminology',
        action: 'Include terms like: upselling, cross-selling, customer retention, sales conversion',
        impact: '+15 points'
      });
    }

    return recommendations.sort((a, b) => {
      const priority = { high: 3, medium: 2, low: 1 };
      return priority[b.priority] - priority[a.priority];
    });
  }

  /**
   * Get missing keywords suggestions
   */
  getMissingKeywords(limit = 10) {
    const missing = [];

    // Check all categories
    Object.keys(atsKeywords).forEach(category => {
      if (category === 'metricIndicators') return;

      atsKeywords[category].forEach(keyword => {
        if (this.countKeyword(keyword) === 0) {
          missing.push({
            keyword,
            category,
            priority: category === 'critical' || category === 'hardSkills' ? 'high' : 'medium'
          });
        }
      });
    });

    // Sort by priority and return top results
    return missing
      .sort((a, b) => (b.priority === 'high' ? 1 : -1))
      .slice(0, limit);
  }

  /**
   * Full ATS analysis report
   */
  getFullReport() {
    return {
      score: this.calculateScore(),
      critical: this.analyzeCriticalKeywords(),
      keywords: this.analyzeAllKeywords(),
      metrics: this.analyzeMetrics(),
      actionVerbs: this.analyzeActionVerbs(),
      length: this.analyzeLength(),
      jobTitle: this.analyzeJobTitle(),
      recommendations: this.generateRecommendations(),
      missingKeywords: this.getMissingKeywords(10)
    };
  }
}

/**
 * Main export function for easy use
 */
export function analyzeResume(resumeData) {
  const analyzer = new ATSAnalyzer(resumeData);
  return analyzer.getFullReport();
}

export default ATSAnalyzer;
