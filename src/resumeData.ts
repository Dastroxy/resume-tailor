export type Job = {
  company: string;
  role: string;
  date: string;
  location: string;
  bullets: string[];
};

export type Education = {
  degree: string;
  school: string;
  meta: string;
};

export type SkillGroup = {
  category: string;
  tags: string[];
};

export type ResumeData = {
  name: string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  location: string;
  summary: string;
  jobs: Job[];
  projects: { title: string; description: string }[];
  skillGroups: SkillGroup[];
  education: Education[];
  achievements: string[];
  languages: string[];
};

export const defaultResume: ResumeData = {
  name: 'Keerthi Mannem',
  title: 'Data Analyst · Business Intelligence · Analytics & Reporting',
  phone: '+91 91779 28955',
  email: 'keerthiguptha2002@gmail.com',
  linkedin: 'linkedin.com/in/keerthi-rao2002',
  location: 'Secunderabad, 500015, India',
  summary:
    'Detail-oriented Data Analyst and Business Analyst with 2+ years at Deloitte, delivering scalable data solutions and analytics for enterprise-level operations. Experienced with SQL, Advanced Excel, VBA automation, Power BI, and Tableau for data analysis, ETL reporting pipelines, and dashboard development. Knowledgeable in data modeling concepts, data warehousing principles, and structured data governance practices. Demonstrated ability to translate complex business questions into actionable data solutions, lead cross-functional projects end-to-end, and drive operational efficiency. Proven ability to balance competing priorities and thrive in fast-paced, constantly evolving environments.',
  jobs: [
    {
      company: 'Deloitte',
      role: 'Business Analyst (Promoted from Associate Analyst)',
      date: 'Nov 2023 – Present',
      location: 'Hyderabad, India · Global Real Estate — South East Asia (SEA)',
      bullets: [
        'Designed and maintained 300+ structured data reports and Excel dashboards with 99% accuracy, integrating footfall and utilization data to support data-driven space optimization decisions — aligned with scalable analytics reporting pipelines.',
        'Developed VBA automation scripts to streamline ETL-style data extraction, transformation, and loading workflows, reducing manual processing time and boosting team productivity by 40%.',
        'Performed large-scale data analysis and visualization using Power BI and Tableau on structured datasets from Deloitte\'s Global Real Estate portfolio, applying data modeling concepts to ensure consistency and accuracy.',
        'Executed SQL-based data queries for data extraction, analysis, and quality control across operational data repositories, supporting audit and compliance reporting cycles.',
        'Managed data repositories and user access in IBM TRIRIGA (RETS), utilizing SharePoint for structured data collaboration, and supported system testing, upgrade processes, and data governance protocols.',
        'Led Seat Count Management project (95% accuracy) — independently architecting the data collection pipeline, applying structured data validation, and delivering stakeholder-ready analytical insights.',
        'Drove Teams Site Restructuring initiative by gathering stakeholder requirements, translating business questions into structured data solutions, and implementing effective process improvements — leading development from start to finish.',
        'Created and maintained SOPs, data tracking tools, and quality control frameworks, analogous to data documentation, model testing, and observability practices for reporting pipelines.',
        'Managed quarterly audits, approval tracking, and survey data analysis, handling structured and semi-structured data formats including spreadsheet-based flat files and multi-source integrations.',
        'Collaborated across cross-functional teams including global stakeholders, applying strong communication skills to deliver reporting integrations between source systems and dashboards.',
        'Supported the Dallas Change Management Pilot through structured presentations, data analysis, and workflow optimization recommendations.',
      ],
    },
    {
      company: 'Deloitte',
      role: 'Associate Analyst',
      date: 'Nov 2022 – Oct 2023',
      location: 'Hyderabad, India',
      bullets: [
        'Supported data analysis, reporting pipeline maintenance, and quality assurance across multiple business intelligence workstreams within the Global Real Estate practice.',
        'Contributed to data repository management, structured data ingestion workflows, and Excel-based ETL processes for operational analytics.',
        "Earned 'Spot Award' for sincerity, dedication, and exceptional quality standards — promoted to Analyst within 1.5 years.",
      ],
    },
  ],
  projects: [
    {
      title: 'Seat Count Management System',
      description:
        'Architected end-to-end data collection, transformation, and reporting pipeline delivering 95% accuracy in real estate analytics for senior leadership.',
    },
    {
      title: 'VBA ETL Automation',
      description:
        'Built automated data transformation and reporting scripts reducing manual effort by 40%, applying ETL design principles in an Excel/VBA environment.',
    },
    {
      title: 'IBM TRIRIGA Data Governance',
      description:
        'Implemented structured data governance protocols including access management, data auditing, and repository optimization.',
    },
    {
      title: 'Power BI & Tableau Dashboards',
      description:
        'Developed interactive data visualization dashboards integrating multi-source datasets, supporting data-driven decision-making for global operations teams.',
    },
    {
      title: 'PMO Analytics Framework',
      description:
        'Designed SOP documentation, portfolio tracking tools, and quality control mechanisms.',
    },
  ],
  skillGroups: [
    {
      category: 'Data & Analytics',
      tags: ['SQL', 'Advanced Excel', 'Power BI', 'Tableau', 'Excel VBA', 'Data Modeling', 'ETL Concepts', 'Data Warehousing', 'Analysis'],
    },
    {
      category: 'Data Pipelines & Governance',
      tags: ['ETL Pipelines', 'Data Governance', 'Data Quality', 'IBM TRIRIGA', 'SharePoint', 'Automation Scripting'],
    },
    {
      category: 'PMO & Communication',
      tags: ['Project Management', 'Stakeholder Mgmt', 'Cross-functional Collab', 'SOP Documentation', 'Analytical Thinking', 'Presentation Skills', 'PMO'],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Commerce',
      school: 'Villa Marie College, Somajiguda',
      meta: 'CGPA 9.0 | 2019 – 2022',
    },
    {
      degree: 'Intermediate – CEIP (CBSE)',
      school: 'St. Andrews School, Bowenpally',
      meta: 'CGPA 8.3 | 2017 – 2019',
    },
    {
      degree: '10th Grade (CBSE)',
      school: 'St. Andrews School, Bowenpally',
      meta: 'CGPA 8.4 | 2016 – 2017',
    },
  ],
  achievements: [
    "Promoted to Business Analyst within 1.5 years — recognised for consistently exceeding expectations and delivering high-impact analytics solutions.",
    "Deloitte Spot Award — awarded for exceptional dedication, quality standards, and outstanding contributions to team performance.",
    "Led 300+ report portfolio end-to-end — sole owner of analytics reporting suite used by senior stakeholders across South East Asia.",
    "40% productivity gain — delivered measurable efficiency improvements through VBA automation and process re-engineering.",
  ],
  languages: ['English', 'Telugu', 'Hindi'],
};
