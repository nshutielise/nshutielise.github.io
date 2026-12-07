import {
  ArticleItem,
  CoreExpertiseItem,
  EducationItem,
  ExperienceItem,
  ProfileSettings,
  ProjectItem,
  TechnicalSkillGroup,
} from '../types/portfolio';

export const PROFILE_PHOTO_URL = './assets/aistudio/Nshuti_Profile_Photo_d29ad038.jpg';
export const DEFAULT_CV_PDF_URL = './assets/aistudio/Elise_Nshuti_CV_M_decf0512.pdf';
export const MEDIUM_PROFILE_URL = 'https://medium.com/@enshuti';
export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/elise-nshuti/';
export const GITHUB_PROFILE_URL = 'https://github.com/nshutielise';

export const DEFAULT_PROFILE: ProfileSettings = {
  fullName: 'Elisé Nshuti',
  headline: 'Data Architect, GeoAI & Governed AI Systems',
  tagline:
    'Designing governed data infrastructure, sovereign utility platforms, and practical geospatial intelligence for government, energy, and business.',
  aboutMe:
    'Data architecture and AI systems practitioner designing governed data infrastructure and practical geospatial solutions for government, energy, and business. Co-architected Rwanda Space Agency’s live national geospatial data-sharing platform, co-developed its governance framework, and support implementation of its governed AI layer. Designed architecture for a sovereign utility data platform and managed a software development team on a UK-funded energy research project. Combines an MSc in Information Technology from Carnegie Mellon University Africa with six years of hands-on electricity infrastructure experience, focused on organizational AI readiness, data quality, metadata, controlled access, reliable agent architecture, and model evaluation.',
  availabilityText: 'Available for Data Architecture, GeoAI & Governed AI Advisory',
  location: 'Kigali, Rwanda',
  publicEmail: 'enshuti01@gmail.com',
  publicPhone: '+250 785 547 693',
  cvUrl: DEFAULT_CV_PDF_URL,
};

export const CORE_EXPERTISE: CoreExpertiseItem[] = [
  {
    index: '01.',
    title: 'Data Architecture & Engineering',
    description:
      'Solution design, ETL/ELT pipelines, data warehouses, spatial databases, interoperable APIs, and auditable workflows.',
  },
  {
    index: '02.',
    title: 'Data Governance & AI-Ready Data',
    description:
      'Governance frameworks, metadata cataloguing via OpenMetadata, classification, tiered access controls, data quality, and provenance.',
  },
  {
    index: '03.',
    title: 'Governed Agentic AI',
    description:
      'Metadata-driven context, approved data access through APIs, tool calling, Model Context Protocol (MCP), open-weight models, and model evaluation.',
  },
  {
    index: '04.',
    title: 'Geospatial Intelligence (GeoAI)',
    description:
      'GIS architecture, spatial ETL, network modelling, accessibility analysis, power-flow readiness, and AI-enabled spatial applications.',
  },
  {
    index: '05.',
    title: 'Applied Research & Leadership',
    description:
      'Technical strategy, feasibility studies, engineering team coordination, stakeholder engagement, capacity building, and executive decision support.',
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-71point4',
    role: 'Consulting Data Scientist',
    organization: '71point4, Kigali',
    period: 'Aug 2025 – Present',
    section: 'professional',
    summary:
      'Data and technology consultancy serving government, development-finance, and private-sector clients across Africa.',
    highlights: [
      'Rwanda Space Agency (National Geospatial Data-Sharing Platform): Co-architected and supported deployment of the national portal, enabling public catalogue browsing, open-data downloads, and restricted-data requests.',
      'Co-wrote the data governance framework and operationalized it through OpenMetadata, public/institutional access tiers, and tiered API keys; support implementation of a governed AI layer using approved, catalogued data.',
      'Established a Docker training environment, trained data governance interns, and presented the platform to the CEO and senior leadership through a demo and technical workshop.',
      'Future Dynamic Innovations (FDI) — Efashe fintech analytics: Co-built a Kedro ETL pipeline into a ClickHouse warehouse catalogued in OpenMetadata, feeding Apache Superset dashboards on customers, payments, and lending.',
      'PMO / Rwanda Cabinet — Next Trillion Dashboard (Aug 2025 – Feb 2026): Contributed to data quality analysis and preparation for the Cabinet decision-support dashboard tracking national economic ambitions.',
      'World Bank / CGAP — Rwanda pilot (Aug – Dec 2025): Analysed BNR insurance data by gender, age segment, and insurance type to produce gender-disaggregated regulatory indicators.',
    ],
    sortOrder: 1,
  },
  {
    id: 'exp-kcrc-moving-impact',
    role: 'GIS Solution Architect / Software Development Team Manager',
    organization: 'KCRC (Consultant) — Moving Impact Project',
    period: 'Jun – Aug 2026',
    section: 'research',
    summary:
      'Moving Impact project with Rwanda Energy Group; funded by Ayrton Fund/UKRI and sponsored by Imperial College London.',
    highlights: [
      'Designed architecture and governance framework for the Sovereign Auditable Data Platform to support controlled, auditable utility data sharing.',
      'Managed the software development team and coordinated REG synchrophasor (PMU) data capture using GitHub issues and weekly technical reviews.',
      'Built an inspectable GIS-to-PowerFactory ETL pipeline aligned with REG reticulation standards, exporting GeoPackage, File Geodatabase, Shapefile, and GeoJSON.',
      'Audited 53,634 LV segments, 4,623 transformers, and 440,825 customer records; scored feeder readiness for power-flow modelling with Folium maps and Quarto documentation.',
      'Assessed LV, MV, and transformer data in Kigali and Musanze to confirm the project target area; conducted a three-scenario EV charging and solar PV study on a Kigali feeder.',
    ],
    sortOrder: 2,
  },
  {
    id: 'exp-cmu-gra',
    role: 'Graduate Research Assistant',
    organization: 'Carnegie Mellon University Africa',
    period: 'Jun 2024 – Jul 2025',
    section: 'research',
    summary: 'Supervised by Prof. Barry Rawn on electricity distribution network analytics.',
    highlights: [
      'Mapped and computed technical electricity distribution losses for Rwanda Energy Group (REG) using Python geospatial analysis and spatial network modeling.',
    ],
    sortOrder: 3,
  },
  {
    id: 'exp-cmu-ta',
    role: 'Teaching Assistant — Programming for Data Analytics',
    organization: 'Carnegie Mellon University Africa',
    period: 'Aug – Dec 2024',
    section: 'professional',
    summary: 'Supervised by Prof. George Okeyo.',
    highlights: [
      'Supported 40 graduate students in Programming for Data Analytics through Python labs, assignment feedback, and structured office hours.',
    ],
    sortOrder: 4,
  },
  {
    id: 'exp-reg-eucl',
    role: 'Electrical Engineer (Lineman / Electrician)',
    organization: 'Rwanda Energy Group (REG / EUCL)',
    period: 'Oct 2016 – Dec 2022',
    section: 'professional',
    summary: 'Six years of hands-on electricity distribution infrastructure and field GIS operations.',
    highlights: [
      'Built and maintained medium- and low-voltage electricity distribution infrastructure, resolved faults, extended networks, and supported rural electrification in western Rwanda.',
      'Collected field GIS data on electricity distribution networks to inform spatial asset registries and expansion planning.',
    ],
    sortOrder: 5,
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'MSc Information Technology',
    institution: 'Carnegie Mellon University Africa',
    year: '2025',
  },
  {
    degree: 'BSc Information Technology',
    institution: 'Mount Kenya University',
    year: '2022',
  },
  {
    degree: 'Advanced Diploma (A1), Electrical and Electronics Engineering',
    institution: 'Rwanda Polytechnic',
    year: '2016',
  },
];

export const LEADERSHIP_ITEMS: string[] = [
  'Sports and Wellness Minister (volunteer), CMU Africa Student Guild, Class of 2025 — Certificate of Appreciation.',
  'Marketplace Readiness Leadership Training Programme, CMU Africa / Redwoods Leadership, 2024.',
];

export const TECHNICAL_SKILL_GROUPS: TechnicalSkillGroup[] = [
  {
    title: 'Data & Engineering',
    items: [
      'Python (pandas)',
      'R & R targets',
      'SQL',
      'PostgreSQL / PostGIS',
      'ClickHouse',
      'MongoDB',
      'Kedro',
      'Airflow',
      'Dagster',
      'dbt & Databricks',
    ],
  },
  {
    title: 'Governance & Agentic AI',
    items: [
      'OpenMetadata',
      'Metadata Standards',
      'Classification & Provenance',
      'Tiered API Keys & Access',
      'MCP & Tool Calling',
      'GPT-OSS / Qwen / Llama',
      'Ollama & Groq',
      'Prompt Design & Eval',
    ],
  },
  {
    title: 'Geospatial Intelligence',
    items: [
      'GeoPandas & Shapely',
      'NetworkX & city2graph',
      'QGIS',
      'ArcGIS Feature Services',
      'OpenStreetMap',
      'Leaflet & Folium',
      'Turf.js',
      'PowerFactory Data Prep',
    ],
  },
  {
    title: 'Software & Analytics',
    items: [
      'FastAPI & REST',
      'React & Vite',
      'TypeScript / JavaScript',
      'Docker & Compose',
      'Rocky Linux',
      'Git / GitHub',
      'Apache Superset',
      'Power BI & Quarto & Shiny',
    ],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-power-health',
    title: 'Healthcare Power Reliability Risk Assessment',
    summary:
      'Geospatial analysis dashboard assessing power infrastructure proximity risks across 554 healthcare facilities in Rwanda using ArcGIS and spatial network analytics.',
    category: 'geospatial',
    techStack: ['ArcGIS Pro', 'ArcGIS Online', 'SQL', 'Spatial Analytics'],
    imageUrl: './assets/aistudio/PowerHealth_6888e35d.png',
    liveUrl: 'https://www.arcgis.com/apps/dashboards/1afd0c5777a74d12ab47a7563d3e9c11',
    sortOrder: 1,
  },
  {
    id: 'proj-loan-dashboard',
    title: 'Bank Loan Analytics Dashboard',
    summary:
      'Executive BI dashboard tracking 38K+ loan applications ($47.4M funded, $58.1M received) with DTI calculations, monthly trends, and loan quality metrics using Power BI & DAX.',
    category: 'business-intelligence',
    techStack: ['Power BI', 'DAX', 'Power Query', 'SQL'],
    imageUrl: './assets/aistudio/LoanDashboard_bdfba2f5.png',
    liveUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiNWYwMDZiZDktMjY3ZS00NjI3LWI1YTEtYWY5N2VlNmY3MmJiIiwidCI6ImUzNmVlMzhmLTkxYjgtNGRjYS05YjEzLWNhYTUzNjBjOTcxNCIsImMiOjF9',
    sortOrder: 2,
  },
  {
    id: 'proj-customer-churn',
    title: 'Bank Customer Churn Analysis',
    summary:
      'Behavioral retention study across 10,000 retail banking customers, surfacing churn risk drivers by age cohort, credit score tier, tenure, and account balance.',
    category: 'business-intelligence',
    techStack: ['Power BI', 'DAX', 'SQL', 'Customer Analytics'],
    imageUrl: './assets/aistudio/customerChurn_41ee120f.png',
    liveUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiMDJlY2RiZTQtNTQ5Zi00NWY3LWFiNjgtMTU5ZmQ3NzBkOGRhIiwidCI6ImUzNmVlMzhmLTkxYjgtNGRjYS05YjEzLWNhYTUzNjBjOTcxNCIsImMiOjF9',
    sortOrder: 4,
  },
  {
    id: 'proj-transportation-work',
    title: 'Healthy Transportation to Work Dashboard',
    summary:
      'Spatial commuter dashboard examining transport modes, commute durations, and essential worker distribution across municipal neighborhoods.',
    category: 'geospatial',
    techStack: ['ArcGIS Pro', 'ArcGIS Dashboards', 'SQL', 'Urban Mobility'],
    imageUrl: './assets/aistudio/TransportationToWork_e0a740da.png',
    liveUrl: 'https://www.arcgis.com/apps/dashboards/14febee6a5d94c61b37ffdb17f378cc7',
    sortOrder: 5,
  },
  {
    id: 'proj-health-industry',
    title: 'Austin Health Industry Spatial Study',
    summary:
      'Spatial analysis of home health providers, healthcare workforce concentration, sales density, and elderly/disabled demographics to guide investment and policy.',
    category: 'geospatial',
    techStack: ['ArcGIS StoryMaps', 'ArcGIS Pro', 'GeoAnalytics', 'SQL'],
    imageUrl: './assets/aistudio/HealthBusinessAnalytics_7bce5724.png',
    liveUrl: 'https://storymaps.arcgis.com/stories/37aaff09e1e247f29638aa2d8d160522',
    sortOrder: 6,
  },
  {
    id: 'proj-gdp-fertility',
    title: 'GDP per Capita & Fertility Rates',
    summary:
      'Cross-country statistical exploration of how economic prosperity (GDP per capita PPP) correlates with global fertility transitions.',
    category: 'data-science',
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Statistics'],
    imageUrl: './assets/aistudio/GDP_vs_Fertility_bd43f6b3.jpg',
    repoUrl: 'https://github.com/nshutielise/Fertility-Rate-vs-GDP-per-Capita/tree/main',
    sortOrder: 7,
  },
  {
    id: 'proj-uk-housing',
    title: 'UK Housing & FTSE 100 Market Comparison',
    summary:
      'Longitudinal comparison of UK monthly house price indices against the FTSE 100 (1991–2016), evaluating annualized returns and cyclical divergence.',
    category: 'data-science',
    techStack: ['Python', 'Pandas', 'Time Series', 'Financial Analytics'],
    imageUrl: './assets/aistudio/uk_stock_market_vs_house_price_d0abe99b.jpg',
    repoUrl: 'https://github.com/nshutielise/uk-housing-and-market-comparison',
    sortOrder: 8,
  },
  {
    id: 'proj-global-nutrition',
    title: 'Global Nutrition & Malnutrition Insights',
    summary:
      'Socio-economic analysis investigating child malnutrition prevalence across income tiers and GDP per capita benchmarks worldwide.',
    category: 'data-science',
    techStack: ['Python', 'Seaborn', 'Data Visualization', 'Public Health'],
    imageUrl: './assets/aistudio/malnutrition__84166c3b.jpg',
    repoUrl: 'https://github.com/nshutielise/GDPperCapitalMulnitrution/tree/main',
    sortOrder: 9,
  },
  {
    id: 'proj-titanic-survival',
    title: 'Titanic Survival Probability Analysis',
    summary:
      'Exploratory modeling and survival probability classification benchmark across passenger class and demographic attributes.',
    category: 'data-science',
    techStack: ['Python', 'Pandas', 'Classification', 'Statistics'],
    imageUrl: './assets/aistudio/titanic_6d5fd653.jpg',
    repoUrl: 'https://github.com/nshutielise/-Titanic-Survival-Probability-Analysis',
    sortOrder: 10,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-medium-transformative-journey',
    title:
      'Transformative Journey: A Lineman’s Journey to the World-Class Education at Carnegie Mellon University (CMU) -Africa',
    summary:
      'A personal reflection on spending six years climbing power lines and resolving grid faults at Rwanda Energy Group (REG/EUCL) before earning an MSc in Information Technology at CMU-Africa and architecting governed data & GeoAI systems.',
    platform: 'Medium',
    category: 'Career & Energy Systems',
    publishedLabel: 'Featured on Medium',
    url: 'https://medium.com/@enshuti/transformative-journey-a-linemans-journey-to-the-world-class-education-at-cmu-africa-055375d83626',
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'art-linkedin-streaming-cost',
    title:
      'Cost Analysis & Architectural Decisions in an End-to-End Streaming Data Engineering Project',
    summary:
      'Comparing Azure Databricks and Azure Functions in production streaming pipelines—balancing throughput, operational simplicity, and cloud cost governance.',
    platform: 'LinkedIn',
    category: 'Data Engineering',
    publishedLabel: 'July 2025',
    url: 'https://www.linkedin.com/pulse/cost-analysis-architectural-decisions-end-to-end-streaming-elis%C3%A9-qqbgf/',
    imageUrl: './assets/aistudio/blog1_3bd0e0fe.png',
    featured: false,
    sortOrder: 2,
  },
  {
    id: 'art-policy-energy-ai',
    title: 'Reducing Energy Losses in Africa with Pragmatic AI: A Policy Brief',
    summary:
      'Actionable guidance for African electricity utilities and policymakers on tackling technical and non-technical transmission losses through pragmatic, auditable AI.',
    platform: 'Policy Brief',
    category: 'AI & Energy Policy',
    publishedLabel: 'April 2025',
    url: 'https://drive.google.com/file/d/1KZpPs8ioFr0GvdxoepiuU8xy61M6Ptzy/view?usp=sharing',
    imageUrl: './assets/aistudio/policy_7a5d9a50.jpg',
    featured: false,
    sortOrder: 3,
  },
  {
    id: 'art-medium-openmetadata-postgis',
    title: 'Building a Local Geospatial Data Catalogue with OpenMetadata and PostGIS',
    summary:
      'A step-by-step architectural guide on pairing Dockerized PostgreSQL/PostGIS with OpenMetadata to catalogue spatial assets, assign data ownership, and build AI-ready geospatial governance.',
    platform: 'Medium',
    category: 'GeoAI & Data Governance',
    publishedLabel: 'Medium Article',
    url: 'https://medium.com/@enshuti/building-a-local-geospatial-data-catalogue-with-openmetadata-and-postgis-1341c76a15d7',
    imageUrl: './assets/aistudio/image_2307a84d.png',
    featured: false,
    sortOrder: 4,
  },
];
