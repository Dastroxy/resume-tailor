export type ResumeJob = {
  org: string;
  date: string;
  title: string;
  location: string;
  bullets: string[];
};

export type ResumeData = {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  summary: string;
  jobs: ResumeJob[];
  skills: {
    analytics: string[];
    governance: string[];
    soft: string[];
  };
  education: {
    school: string;
    degree: string;
    date: string;
    gpa: string;
  }[];
  achievements: string[];
};

export const defaultResume: ResumeData = {
  name: 'Keerthi Mannem',
  email: 'keerthiguptha2002@gmail.com',
  phone: '+91 91779 28955',
  linkedin: 'linkedin.com/in/keerthi-rao2002',
  location: 'Hyderabad, India',
  summary:
    'Results-driven Data Analyst with 2+ years at Deloitte, managing 300+ client reports with 99% accuracy. Delivered 40% productivity gains through VBA automation. Proficient in SQL, Excel, and IBM TRIRIGA, with expertise in data governance, ETL pipelines, and stakeholder reporting across real estate.',
  jobs: [
    {
      org: 'Deloitte',
      date: 'Nov 2023 – Present',
      title: 'Business Analyst (Promoted from Associate Analyst)',
      location: 'Hyderabad, India | Global Real Estate – SEA',
      bullets: [
        'Managed and maintained 300+ client data reports and Excel dashboards with 99% accuracy using data validation and quality control checks to ensure compliance with internal standards.',
        'Designed and deployed reusable VBA automation scripts, cutting manual processing time and boosting team productivity by 40% in a dynamic real estate analytics environment.',
        'Implemented IBM TRIRIGA data governance protocols — access management, data auditing, repository optimization — ensuring data quality and regulatory compliance.',
        'Led the Seat Count Management System end-to-end — designed and owned the data collection, transformation, and reporting pipeline achieving 95% accuracy in real estate analytics for senior leadership.',
        'Independently drove PMO activities including Teams site restructuring, survey analysis, approval tracking, and quarterly audits; developed SOPs, portfolio decks, and tracking tools that boosted team productivity by 40%.',
        'Authored concise executive summaries and MIS reports, translating complex data trends into actionable business insights for leadership.',
      ],
    },
    {
      org: 'Deloitte',
      date: 'Nov 2022 – Oct 2023',
      title: 'Associate Analyst',
      location: 'Hyderabad, India',
      bullets: [
        'Supported BI pipeline maintenance and quality assurance across multiple workstreams; contributed to Excel-based ETL processes and data repository management.',
        'Contributed to data ingestion workflows and Maker/Checker validation processes, ensuring data accuracy and compliance with internal standards.',
        'Earned the Deloitte Spot Award for exceptional dedication, quality standards, and outstanding team contributions.',
      ],
    },
  ],
  skills: {
    analytics: ['Microsoft Excel', 'Power BI', 'SQL', 'Data Modeling', 'ETL Concepts', 'Data Warehousing'],
    governance: ['IBM TRIRIGA', 'Data Governance', 'Data Quality', 'SharePoint', 'Automation Scripting', 'VBA', 'ETL Pipelines', 'Maker/Checker Functions'],
    soft: ['Stakeholder Management', 'Executive Summaries', 'Cross-functional Collaboration', 'SOP Documentation', 'Analytical Thinking', 'Project Management'],
  },
  education: [
    {
      school: 'Villa Marie College, Somajiguda',
      degree: 'Bachelor of Commerce',
      date: '2019 – 2022',
      gpa: 'CGPA: 9.0 / 10',
    },
  ],
  achievements: [
    'Promoted to Business Analyst in 1.5 years — recognized for consistently exceeding expectations and delivering high-impact analytics solutions.',
    'Deloitte Spot Award — awarded for exceptional dedication, quality standards, and outstanding contributions to team performance.',
    'Led 300+ report portfolio end-to-end as sole owner of analytics reporting suite used by senior stakeholders across South East Asia.',
    '40% productivity gain — delivered measurable efficiency improvements through VBA automation and process re-engineering.',
  ],
};
