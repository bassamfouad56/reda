// ATS Keywords Database for Retail Sales Positions (2025)

export const atsKeywords = {
  // High Priority Keywords - Must Have
  critical: [
    'customer service',
    'sales',
    'retail',
    'pos',
    'point of sale',
    'inventory',
    'merchandising',
    'customer satisfaction',
    'sales target',
    'revenue'
  ],

  // Hard Skills - Technical Abilities
  hardSkills: [
    'customer relationship management',
    'crm',
    'salesforce',
    'zendesk',
    'zoho',
    'pos systems',
    'square',
    'shopify',
    'inventory management',
    'stock control',
    'visual merchandising',
    'product knowledge',
    'cash handling',
    'microsoft office',
    'excel',
    'data entry',
    'e-commerce',
    'retail analytics',
    'inventory control',
    'stock replenishment',
    'merchandising standards',
    'loss prevention'
  ],

  // Soft Skills - People Skills
  softSkills: [
    'communication',
    'teamwork',
    'problem solving',
    'active listening',
    'relationship building',
    'customer engagement',
    'interpersonal skills',
    'conflict resolution',
    'time management',
    'multitasking',
    'attention to detail',
    'adaptability',
    'team collaboration',
    'cultural awareness',
    'emotional intelligence'
  ],

  // Action Verbs - Power Words
  actionVerbs: [
    'achieved',
    'exceeded',
    'increased',
    'improved',
    'managed',
    'coordinated',
    'implemented',
    'developed',
    'maintained',
    'delivered',
    'demonstrated',
    'trained',
    'assisted',
    'resolved',
    'generated',
    'cultivated',
    'optimized',
    'streamlined',
    'facilitated',
    'executed'
  ],

  // Sales-Specific Terms
  salesTerms: [
    'upselling',
    'cross-selling',
    'sales conversion',
    'sales targets',
    'quota',
    'commission',
    'revenue growth',
    'customer acquisition',
    'customer retention',
    'sales performance',
    'sales goals',
    'closing sales',
    'product demonstrations',
    'consultative selling',
    'relationship selling',
    'account management',
    'pipeline management'
  ],

  // Retail Operations
  retailOperations: [
    'store operations',
    'opening procedures',
    'closing procedures',
    'cash register',
    'transactions',
    'returns',
    'exchanges',
    'store presentation',
    'planograms',
    'stock rotation',
    'inventory audits',
    'shrinkage reduction',
    'compliance',
    'store standards'
  ],

  // Leadership & Training
  leadership: [
    'team leadership',
    'training',
    'mentoring',
    'onboarding',
    'coaching',
    'team coordination',
    'staff development',
    'performance management',
    'delegation',
    'motivation'
  ],

  // Metrics & Achievements
  metricIndicators: [
    '%',
    'percent',
    'increased by',
    'decreased by',
    'improved by',
    'exceeded by',
    'top',
    'ranked',
    '#1',
    'award',
    'recognition',
    'achieved',
    'surpassed'
  ]
};

// Industry-specific keyword combinations
export const keywordPhrases = [
  'customer service excellence',
  'sales target achievement',
  'inventory management',
  'visual merchandising',
  'point of sale systems',
  'customer relationship management',
  'retail operations',
  'product knowledge',
  'sales performance',
  'customer satisfaction',
  'team leadership',
  'loss prevention',
  'cash handling',
  'stock replenishment'
];

// Common ATS-unfriendly formatting issues
export const formattingIssues = [
  {
    pattern: /\t/g,
    issue: 'tabs',
    message: 'Avoid using tabs - use spaces instead'
  },
  {
    pattern: /<table/gi,
    issue: 'tables',
    message: 'Tables may not be ATS-friendly'
  },
  {
    pattern: /[^\x00-\x7F]/g,
    issue: 'special characters',
    message: 'Limit special characters and symbols'
  }
];

// Standard section headings for ATS
export const standardSections = [
  'professional summary',
  'summary',
  'work experience',
  'experience',
  'professional experience',
  'skills',
  'core competencies',
  'education',
  'certifications',
  'languages',
  'achievements'
];

export default atsKeywords;
