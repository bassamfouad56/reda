import React, { useState } from 'react';
import './ATSFeedbackPanel.css';

function ATSFeedbackPanel({ atsReport }) {
  const [expandedSection, setExpandedSection] = useState('score');

  if (!atsReport) {
    return (
      <div className="ats-panel loading">
        <p>Analyzing resume...</p>
      </div>
    );
  }

  const { score, recommendations, critical, keywords, metrics, missingKeywords } = atsReport;

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="ats-panel">
      {/* Header */}
      <div className="ats-header">
        <h3>🤖 ATS Score</h3>
        <p className="ats-subtitle">Real-time Resume Analysis</p>
      </div>

      {/* Overall Score */}
      <div className="ats-score-card">
        <div className="score-circle" style={{ borderColor: score.grade.color }}>
          <div className="score-number" style={{ color: score.grade.color }}>
            {score.overall}
          </div>
          <div className="score-label">/ 100</div>
        </div>
        <div className="score-details">
          <div className="score-grade" style={{ color: score.grade.color }}>
            {score.grade.letter}
          </div>
          <div className="score-status">{score.grade.status}</div>
        </div>
      </div>

      {/* Score Breakdown Bar */}
      <div className="score-bar">
        <div
          className="score-bar-fill"
          style={{
            width: `${score.overall}%`,
            backgroundColor: score.grade.color
          }}
        />
      </div>

      {/* Quick Stats */}
      <div className="ats-quick-stats">
        <div className="stat-item">
          <div className="stat-number">{critical.found.length}/{critical.found.length + critical.missing.length}</div>
          <div className="stat-label">Critical Keywords</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{metrics.count}</div>
          <div className="stat-label">Metrics Found</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{keywords.actionVerbs?.found || 0}</div>
          <div className="stat-label">Action Verbs</div>
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="ats-section">
        <div
          className="ats-section-header"
          onClick={() => toggleSection('recommendations')}
        >
          <h4>⚡ Top Recommendations</h4>
          <span className="toggle-icon">{expandedSection === 'recommendations' ? '▼' : '▶'}</span>
        </div>

        {expandedSection === 'recommendations' && (
          <div className="ats-section-content">
            {recommendations.length === 0 ? (
              <div className="success-message">
                ✅ Your resume looks great! No critical issues found.
              </div>
            ) : (
              <div className="recommendations-list">
                {recommendations.slice(0, 5).map((rec, index) => (
                  <div key={index} className={`recommendation-item priority-${rec.priority}`}>
                    <div className="rec-header">
                      <span className="rec-badge">{rec.priority.toUpperCase()}</span>
                      <span className="rec-impact">{rec.impact}</span>
                    </div>
                    <div className="rec-category">{rec.category}</div>
                    <div className="rec-issue">{rec.issue}</div>
                    <div className="rec-action">💡 {rec.action}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Missing Keywords Section */}
      <div className="ats-section">
        <div
          className="ats-section-header"
          onClick={() => toggleSection('keywords')}
        >
          <h4>🔑 Missing Keywords</h4>
          <span className="toggle-icon">{expandedSection === 'keywords' ? '▼' : '▶'}</span>
        </div>

        {expandedSection === 'keywords' && (
          <div className="ats-section-content">
            {critical.missing.length > 0 && (
              <div className="keyword-group">
                <div className="keyword-group-title">Critical (Must Add)</div>
                <div className="keyword-chips">
                  {critical.missing.map((keyword, index) => (
                    <span key={index} className="keyword-chip critical">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {missingKeywords.filter(k => k.priority === 'high').length > 0 && (
              <div className="keyword-group">
                <div className="keyword-group-title">High Priority</div>
                <div className="keyword-chips">
                  {missingKeywords
                    .filter(k => k.priority === 'high')
                    .slice(0, 8)
                    .map((item, index) => (
                      <span key={index} className="keyword-chip high">
                        {item.keyword}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Keyword Coverage Section */}
      <div className="ats-section">
        <div
          className="ats-section-header"
          onClick={() => toggleSection('coverage')}
        >
          <h4>📊 Keyword Coverage</h4>
          <span className="toggle-icon">{expandedSection === 'coverage' ? '▼' : '▶'}</span>
        </div>

        {expandedSection === 'coverage' && (
          <div className="ats-section-content">
            <div className="coverage-list">
              {Object.entries(keywords).map(([category, data]) => {
                if (category === 'metricIndicators') return null;

                const percentage = data.percentage || 0;
                const color = percentage >= 50 ? '#27ae60' : percentage >= 30 ? '#f39c12' : '#e74c3c';

                return (
                  <div key={category} className="coverage-item">
                    <div className="coverage-header">
                      <span className="coverage-name">{category.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="coverage-percentage" style={{ color }}>{percentage}%</span>
                    </div>
                    <div className="coverage-bar">
                      <div
                        className="coverage-bar-fill"
                        style={{ width: `${percentage}%`, backgroundColor: color }}
                      />
                    </div>
                    <div className="coverage-stats">
                      {data.found}/{data.total} keywords found
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Metrics Analysis */}
      <div className="ats-section">
        <div
          className="ats-section-header"
          onClick={() => toggleSection('metrics')}
        >
          <h4>📈 Achievements & Metrics</h4>
          <span className="toggle-icon">{expandedSection === 'metrics' ? '▼' : '▶'}</span>
        </div>

        {expandedSection === 'metrics' && (
          <div className="ats-section-content">
            {metrics.hasMetrics ? (
              <div>
                <div className="success-message">
                  ✅ Great! Found {metrics.count} quantifiable achievements
                </div>
                {metrics.examples.length > 0 && (
                  <div className="metrics-examples">
                    <div className="examples-title">Examples:</div>
                    {metrics.examples.map((example, index) => (
                      <div key={index} className="metric-example">
                        {example}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="warning-message">
                ⚠️ Add numbers and percentages to your achievements!
                <div className="example-text">
                  Example: "Exceeded sales targets by 25%" or "Managed inventory of $50K+"
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ATS Tips */}
      <div className="ats-tips">
        <div className="tips-title">💡 Quick ATS Tips</div>
        <ul className="tips-list">
          <li>Match keywords from job descriptions</li>
          <li>Use standard section headings</li>
          <li>Include numbers and metrics</li>
          <li>Start bullets with action verbs</li>
          <li>Keep formatting simple</li>
        </ul>
      </div>
    </div>
  );
}

export default ATSFeedbackPanel;
