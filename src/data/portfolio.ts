export interface ProjectMetric {
  value: string;
  label: string;
  context?: string;
}

export interface ArchitectureStage {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  inputs?: string[];
  outputs?: string[];
}

export interface ProjectData {
  slug: 'nextgen-eval' | 'securescan' | 'cloudsecure' | 'finsoc';
  index: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  featuredTier: 'primary' | 'secondary';
  technologies: string[];
  overview: string;
  problemStatement: string;
  technicalApproach: string;
  implementationDetails: string[];
  capabilities: string[];
  metrics?: ProjectMetric[];
  externalLink?: {
    label: string;
    url: string;
    type: 'documentation' | 'repository';
  };
  architectureSummary: string;
  architectureStages: ArchitectureStage[];
}

export const PERSONAL_INFO = {
  name: 'Sai Mani Kumar Pemmanaboina',
  shortName: 'Sai Mani Kumar',
  monogram: 'SMK',
  role: 'AI & Backend Developer | Cybersecurity Engineer',
  eyebrow: 'SOFTWARE ENGINEERING · AI SYSTEMS · CYBERSECURITY',
  heroHeading: 'Building intelligent systems. Securing what matters.',
  heroDescription:
    "I'm Sai Mani Kumar — an engineer exploring the intersection of AI, backend systems, and cybersecurity. I enjoy building practical applications, designing reliable workflows, and understanding how systems behave under real-world conditions.",
  contactHeading: 'Have something interesting to build or secure?',
  contactDescription:
    "I'm always interested in meaningful engineering conversations, collaboration, and opportunities to build useful technology.",
  phoneDisplay: '+91 9032493814',
  phoneHref: 'tel:+919032493814',
  emailDisplay: 'psmk212004@gmail.com',
  emailHref: 'mailto:psmk212004@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sai-mani-kumar-pemmanaboina-1530b4267',
  githubUrl: 'https://github.com/saimani21',
};

export const EDUCATION = {
  university: {
    institution: 'National Forensic Sciences University, Gandhinagar',
    degree: 'Integrated B.Tech–M.Tech in Computer Science and Engineering (Cyber Security)',
    period: '2022–2027',
    grade: 'CGPA: 8.3/10',
  },
  school: {
    institution: 'Sri Shirdi Sai Vidyaniketan E.M. School, Rajahmundry',
    degree: 'Class XII',
    period: '2022',
    grade: '89.8%',
  },
};

export interface ExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: '5G Security Intern',
    organization: 'Centre of Excellence in Cyber Security, National Forensic Sciences University',
    location: 'Gandhinagar, Gujarat',
    period: 'July 2026 – Present',
    responsibilities: [
      'Analyze 5G architecture, authentication mechanisms, signaling protocols, and security controls across UE, gNodeB, RAN, and 5G Core.',
      'Assess security risks in network slicing, IoT connectivity, and telecom configurations through laboratory analysis.',
    ],
  },
  {
    role: 'Developer',
    organization: 'Aarshiv AI Solutions',
    organizationUrl: 'https://www.linkedin.com/company/aarshiv-aisolutions/',
    location: 'Remote',
    period: 'May 2025 – June 2026',
    responsibilities: [
      'Developed Python pipelines for data extraction, validation, workflow automation, and reporting.',
      'Built AI-assisted applications integrating REST APIs, authentication, dashboards, logging, and PDF reporting.',
    ],
  },
];

export const PROJECTS: ProjectData[] = [
  {
    slug: 'nextgen-eval',
    index: '01',
    name: 'NextGen Eval',
    shortTitle: 'NextGen Eval',
    subtitle: 'AI-Powered Answer Sheet Evaluation System',
    category: 'AI Engineering · LLM Applications · Backend Systems',
    featuredTier: 'primary',
    technologies: ['Python', 'Gemini API', 'LLMs', 'JSON', 'PDF Processing'],
    overview:
      'An AI-powered answer-sheet evaluation system deployed at an MBBS coaching institute. It evaluates student answers question by question against approved marking schemes and generates structured scores and feedback reports.',
    problemStatement:
      'Manual evaluation of descriptive medical exam answer sheets against detailed marking schemes is time-consuming and prone to inconsistency. Evaluators needed a reliable workflow capable of parsing multi-page question papers, reference keys, and handwritten or scanned student submissions into consistent, auditable question-wise scores.',
    technicalApproach:
      'Designed a deterministic two-stage LLM pipeline that separates document extraction from answer evaluation. By normalizing question papers and marking keys into a reusable canonical JSON schema before grading, the system avoids redundant document parsing and enforces structured evaluation outputs.',
    implementationDetails: [
      'Stage 1 — Extraction: Processes question papers, answer keys, and student responses from PDF documents into canonical JSON structures while preserving reusable exam reference data.',
      'Stage 2 — Evaluation: Evaluates each student answer JSON against the approved canonical exam JSON to produce question-wise scores and structured feedback reports.',
      'Reliability & Context Reuse: Preserves approved exam context across submissions to reduce repeated document processing, paired with retry mechanisms to handle transient LLM API failures.',
    ],
    capabilities: [
      'Two-stage extraction and evaluation pipeline',
      'Canonical JSON representation for exam papers and marking schemes',
      'Question-by-question grading against approved rubrics',
      'Structured score breakdown and feedback report generation',
      'Reusable exam context reducing repeated document processing',
      'Retry handling for transient API failures',
    ],
    metrics: [
      {
        value: '914',
        label: 'Recorded Exam Instances',
        context: 'Observed across a two-month deployment window',
      },
      {
        value: '98%',
        label: 'Evaluation Accuracy',
        context: 'Measured against approved marking schemes',
      },
    ],
    externalLink: {
      label: 'View Documentation',
      url: 'https://drive.google.com/file/d/1GRyBbFuDH7kTXlW-Ry0oKjRASK6uQ-_r/view?usp=sharing',
      type: 'documentation',
    },
    architectureSummary:
      'Two-stage LLM pipeline separating PDF extraction into canonical JSON from question-wise rubric evaluation.',
    architectureStages: [
      {
        id: 'exam-source',
        title: 'Question Paper + Answer Key',
        subtitle: 'Reference Input',
        detail: 'Ingests institutional question papers and approved marking schemes in PDF format.',
        inputs: ['Exam Question Paper PDF', 'Approved Answer Key PDF'],
        outputs: ['Raw Document Pages'],
      },
      {
        id: 'pdf-extract',
        title: 'PDF Extraction',
        subtitle: 'Stage 1 · Exam Parsing',
        detail: 'Extracts questions, sub-parts, maximum marks, and rubric criteria into structured fields.',
        inputs: ['Raw Document Pages'],
        outputs: ['Structured Question & Rubric Tokens'],
      },
      {
        id: 'canonical-json',
        title: 'Canonical Exam JSON',
        subtitle: 'Reusable Reference Context',
        detail: 'Persists validated exam reference data so it can be reused across all student submissions without re-extracting the paper.',
        inputs: ['Structured Question & Rubric Tokens'],
        outputs: ['Approved Canonical Exam JSON'],
      },
      {
        id: 'student-sheet',
        title: 'Student Answer Sheet',
        subtitle: 'Submission Input',
        detail: 'Receives student answer-sheet PDFs for batch or individual processing.',
        inputs: ['Student Answer Sheet PDF'],
        outputs: ['Submission Document'],
      },
      {
        id: 'answer-extract',
        title: 'Answer Extraction',
        subtitle: 'Stage 1 · Response Parsing',
        detail: 'Maps student responses to corresponding question identifiers and normalizes text.',
        inputs: ['Submission Document'],
        outputs: ['Parsed Response Blocks'],
      },
      {
        id: 'student-json',
        title: 'Student JSON',
        subtitle: 'Normalized Submission',
        detail: 'Represents extracted student answers in a strict JSON structure aligned to exam question IDs.',
        inputs: ['Parsed Response Blocks'],
        outputs: ['Student Answer JSON'],
      },
      {
        id: 'llm-eval',
        title: 'LLM Evaluation',
        subtitle: 'Stage 2 · Grading Engine',
        detail: 'Evaluates Canonical Exam JSON alongside Student JSON via Gemini API with retry mechanisms for transient failures.',
        inputs: ['Canonical Exam JSON', 'Student Answer JSON'],
        outputs: ['Graded Question Evaluations'],
      },
      {
        id: 'feedback-report',
        title: 'Question-wise Scores + Feedback Report',
        subtitle: 'Structured Output',
        detail: 'Generates itemized marks, rubric justification, and structured feedback reports for review.',
        inputs: ['Graded Question Evaluations'],
        outputs: ['Scores JSON', 'Feedback Report'],
      },
    ],
  },
  {
    slug: 'securescan',
    index: '02',
    name: 'SecureScan',
    shortTitle: 'SecureScan',
    subtitle: 'Source Repository Security Analysis Platform',
    category: 'Application Security · DevSecOps · Backend Engineering',
    featuredTier: 'primary',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Semgrep',
      'Gitleaks',
      'Syft',
      'OSV',
      'Checkov',
    ],
    overview:
      'An automated repository security analysis platform designed to identify vulnerabilities, exposed secrets, vulnerable dependencies, and infrastructure misconfigurations.',
    problemStatement:
      'Modern repositories accumulate security risks across source code, hardcoded credentials, third-party packages, and Infrastructure-as-Code templates. Running disparate scanners in isolation creates fragmented alerts without unified risk prioritization or auditable remediation tracking.',
    technicalApproach:
      'Built a FastAPI and PostgreSQL backend orchestrated with Docker that unifies SAST, secret detection, SBOM/SCA, and IaC scanning into a single pipeline. Findings are enriched with vulnerability intelligence, scored for risk prioritization, and evaluated against policy-based security gates.',
    implementationDetails: [
      'Multi-Engine Scanning: Integrates Semgrep (SAST), Gitleaks (secret scanning), Syft + OSV (SBOM generation and dependency vulnerability matching), and Checkov (IaC security checks).',
      'Enrichment & Prioritization: Normalizes findings from heterogeneous scanners, enriches dependency alerts with OSV intelligence, and prioritizes risks by severity and exposure.',
      'Governance Workflows: Enforces policy-based security gates and maintains auditable risk acceptance and remediation records in PostgreSQL.',
    ],
    capabilities: [
      'Static Application Security Testing (SAST) with Semgrep',
      'Secret scanning with Gitleaks',
      'Software Composition Analysis (SCA) & SBOM generation via Syft and OSV',
      'Infrastructure-as-Code security checks with Checkov',
      'Vulnerability intelligence enrichment',
      'Risk assessment and prioritization',
      'Policy-based security gates',
      'Auditable risk acceptance and remediation workflows',
    ],
    externalLink: {
      label: 'View Source Code',
      url: 'https://github.com/saimani21/Secure-scanV2',
      type: 'repository',
    },
    architectureSummary:
      'Unified DevSecOps pipeline combining SAST, secret scanning, SBOM/SCA, and IaC analysis into prioritized security reports.',
    architectureStages: [
      {
        id: 'repo-ingest',
        title: 'Repository',
        subtitle: 'Source & IaC Target',
        detail: 'Ingests target source repositories containing application code, dependency manifests, and Infrastructure-as-Code definitions.',
        inputs: ['Git Repository'],
        outputs: ['Source Tree', 'Manifests', 'IaC Templates'],
      },
      {
        id: 'scanners',
        title: 'SAST + Secret Scanning + SCA/SBOM + IaC Checks',
        subtitle: 'Parallel Analysis Layer',
        detail: 'Executes Semgrep for SAST, Gitleaks for secrets, Syft + OSV for SBOM/SCA, and Checkov for IaC misconfigurations.',
        inputs: ['Source Tree', 'Manifests', 'IaC Templates'],
        outputs: ['Raw Scanner Findings', 'CycloneDX/SPDX SBOM'],
      },
      {
        id: 'enrichment',
        title: 'Vulnerability Enrichment',
        subtitle: 'Intelligence Normalization',
        detail: 'Correlates package identifiers against OSV vulnerability data and normalizes findings into a unified PostgreSQL schema.',
        inputs: ['Raw Scanner Findings', 'SBOM'],
        outputs: ['Enriched Finding Records'],
      },
      {
        id: 'prioritization',
        title: 'Risk Prioritization',
        subtitle: 'Policy & Gate Evaluation',
        detail: 'Evaluates findings against policy-based security gates and ranks issues for remediation or auditable risk acceptance.',
        inputs: ['Enriched Finding Records'],
        outputs: ['Prioritized Risk Queue', 'Gate Status'],
      },
      {
        id: 'security-report',
        title: 'Security Report',
        subtitle: 'Actionable Output',
        detail: 'Produces structured security reports with remediation context and audit trail.',
        inputs: ['Prioritized Risk Queue', 'Gate Status'],
        outputs: ['Consolidated Security Report'],
      },
    ],
  },
  {
    slug: 'cloudsecure',
    index: '03',
    name: 'CloudSecure',
    shortTitle: 'CloudSecure',
    subtitle: 'AWS Cloud Security Posture & Risk Analysis Platform',
    category: 'Cloud Security · DevSecOps',
    featuredTier: 'secondary',
    technologies: ['PostgreSQL', 'AWS', 'Terraform', 'Boto3', 'Checkov', 'Prowler', 'Docker'],
    overview:
      'An AWS security assessment platform correlating Terraform findings, live cloud configurations, IAM permissions, and deployed assets to identify security risks.',
    problemStatement:
      'Static IaC scans miss configuration drift in live cloud environments, while standalone cloud posture tools lack context on how Terraform definitions map to deployed AWS resources and effective IAM blast radius.',
    technicalApproach:
      'Correlates pre-deployment Checkov Terraform findings with live AWS asset inventory collected via Boto3 and Prowler, enriching IAM permission paths and CloudTrail activity inside PostgreSQL to surface actionable attack paths.',
    implementationDetails: [
      'Code-to-Cloud Correlation: Maps Terraform resource blocks and Checkov findings to live AWS resources discovered via Boto3 and Prowler.',
      'IAM & Attack-Path Analysis: Evaluates IAM permission boundaries and privilege relationships to identify high-risk exposure paths.',
      'CloudTrail Evidence Enrichment: Attaches CloudTrail event context to findings to support risk-based remediation reporting.',
    ],
    capabilities: [
      'Terraform security findings analysis',
      'AWS configuration assessment',
      'IAM permission risk analysis',
      'Code-to-cloud asset mapping',
      'Attack-path correlation',
      'CloudTrail evidence enrichment',
      'Risk-based remediation reporting',
    ],
    architectureSummary:
      'Correlates Terraform IaC findings with live AWS posture, IAM permissions, and CloudTrail evidence.',
    architectureStages: [
      {
        id: 'iac-live',
        title: 'Terraform + Live AWS',
        subtitle: 'Dual Telemetry Sources',
        detail: 'Collects Checkov static findings from Terraform alongside live AWS posture via Boto3 and Prowler.',
        inputs: ['Terraform HCL', 'AWS Account APIs'],
        outputs: ['IaC Findings', 'Live Asset Snapshot'],
      },
      {
        id: 'asset-map',
        title: 'Code-to-Cloud Asset Mapping',
        subtitle: 'Correlation Engine',
        detail: 'Links declared infrastructure resources to deployed AWS instances, S3 buckets, VPCs, and IAM roles.',
        inputs: ['IaC Findings', 'Live Asset Snapshot'],
        outputs: ['Mapped Asset Graph'],
      },
      {
        id: 'iam-attack',
        title: 'IAM & Attack-Path Correlation',
        subtitle: 'Risk & CloudTrail Enrichment',
        detail: 'Analyzes IAM permission chains and enriches findings with CloudTrail audit evidence in PostgreSQL.',
        inputs: ['Mapped Asset Graph', 'CloudTrail Logs'],
        outputs: ['Correlated Risk Paths'],
      },
      {
        id: 'remediation',
        title: 'Risk-Based Remediation Report',
        subtitle: 'Posture Output',
        detail: 'Generates prioritized remediation guidance highlighting code-to-cloud drift and IAM exposure.',
        inputs: ['Correlated Risk Paths'],
        outputs: ['Remediation Report'],
      },
    ],
  },
  {
    slug: 'finsoc',
    index: '04',
    name: 'FinSOC',
    shortTitle: 'FinSOC Analyst Workbench',
    subtitle: 'Security Operations Analyst Workbench',
    category: 'Security Operations · Threat Detection · SIEM',
    featuredTier: 'secondary',
    technologies: ['Python', 'Streamlit', 'SQLite', 'YAML', 'Suricata', 'Sysmon', 'MITRE ATT&CK'],
    overview:
      'A SOC investigation workbench that integrates Linux, Windows/Sysmon, Suricata IDS, WAF, and DLP logs into a unified security monitoring model.',
    problemStatement:
      'Security analysts investigating multi-source incidents often pivot manually across disconnected host, network, and perimeter logs, slowing down alert triage and MITRE ATT&CK technique correlation.',
    technicalApproach:
      'Built a unified log ingestion and rule evaluation engine in Python backed by SQLite, pairing declarative YAML detection rules with a Streamlit investigation interface mapped to MITRE ATT&CK.',
    implementationDetails: [
      'Unified Log Ingestion: Normalizes heterogeneous telemetry from Linux hosts, Windows Sysmon, Suricata IDS, WAF, and DLP sources into SQLite.',
      'YAML Detection & Correlation: Evaluates declarative YAML detection rules to correlate multi-source events and classify alert severity.',
      'MITRE ATT&CK Workbench: Maps triggered detections to MITRE ATT&CK techniques inside an analyst-focused Streamlit investigation view.',
    ],
    capabilities: [
      'Unified security log ingestion across host and network sources',
      'YAML-based detection rules',
      'Cross-source alert correlation',
      'Severity classification',
      'MITRE ATT&CK technique mapping',
      'Threat detection and incident investigation workbench',
    ],
    architectureSummary:
      'Multi-source log ingestion, YAML detection rules, alert correlation, and MITRE ATT&CK investigation workbench.',
    architectureStages: [
      {
        id: 'telemetry',
        title: 'Multi-Source Telemetry',
        subtitle: 'Host & Network Logs',
        detail: 'Ingests Linux system logs, Windows/Sysmon events, Suricata IDS alerts, WAF logs, and DLP telemetry.',
        inputs: ['Linux', 'Sysmon', 'Suricata', 'WAF', 'DLP'],
        outputs: ['Raw Log Streams'],
      },
      {
        id: 'ingest-norm',
        title: 'Unified Log Ingestion',
        subtitle: 'SQLite Normalization',
        detail: 'Parses and normalizes disparate log formats into a unified SQLite event schema.',
        inputs: ['Raw Log Streams'],
        outputs: ['Normalized Security Events'],
      },
      {
        id: 'yaml-rules',
        title: 'YAML Detection & MITRE Mapping',
        subtitle: 'Rule & Correlation Engine',
        detail: 'Applies YAML detection rules, correlates related events, classifies severity, and maps to MITRE ATT&CK.',
        inputs: ['Normalized Security Events', 'YAML Rules'],
        outputs: ['Correlated Alerts', 'ATT&CK Tags'],
      },
      {
        id: 'workbench',
        title: 'Analyst Investigation Workbench',
        subtitle: 'Streamlit UI',
        detail: 'Provides an interactive triage and incident investigation interface for SOC analysts.',
        inputs: ['Correlated Alerts', 'ATT&CK Tags'],
        outputs: ['Incident Triage View'],
      },
    ],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Automation',
    items: ['Python', 'SQL', 'Bash'],
  },
  {
    category: 'AI & LLM Engineering',
    items: [
      'LLM Applications',
      'Prompt Engineering',
      'Gemini API',
      'Structured Outputs',
      'AI-Assisted Document Processing',
    ],
  },
  {
    category: 'Backend Development',
    items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'SQLite', 'Data Processing Pipelines'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'Boto3', 'Terraform', 'Docker', 'Git', 'GitHub'],
  },
  {
    category: 'Application Security & DevSecOps',
    items: [
      'SAST',
      'SCA',
      'SBOM',
      'Secret Scanning',
      'IaC Security',
      'OWASP Top 10',
      'VAPT',
      'Vulnerability Assessment',
    ],
  },
  {
    category: 'Network & Cloud Security',
    items: [
      'TCP/IP',
      'DNS',
      'HTTP/HTTPS',
      'TLS',
      'Firewalls',
      'VPNs',
      'Wireshark',
      'AWS IAM',
      'S3',
      'EC2',
      'VPC',
      'CloudTrail',
    ],
  },
  {
    category: 'SOC & Threat Detection',
    items: [
      'Log Analysis',
      'SIEM Fundamentals',
      'Detection Rules',
      'Alert Triage',
      'Evidence Correlation',
      'Incident Investigation',
      'MITRE ATT&CK',
    ],
  },
  {
    category: 'Security Tools',
    items: ['Semgrep', 'Gitleaks', 'Syft', 'OSV', 'Checkov', 'Prowler', 'Suricata'],
  },
];

export const ACHIEVEMENT = {
  placement: 'West Zone – 2nd Place',
  event: 'C-DAC BOSS OS Bug Bounty Competition 2026',
  domain: 'Operating System Security & Vulnerability Discovery',
};

export const CERTIFICATIONS = [
  { issuer: 'INE', title: 'Junior Penetration Tester (eJPT)' },
  { issuer: 'AWS Academy', title: 'Cloud Foundations' },
  { issuer: 'Google', title: 'Network Security' },
  { issuer: 'Fortinet', title: 'Certified Associate' },
  { issuer: 'Fortinet', title: 'Fundamentals in Cybersecurity' },
  { issuer: 'TryHackMe', title: 'Cyber Security 101' },
];

export const LEADERSHIP_ACTIVITIES = {
  ncc: {
    title: 'National Cadet Corps (NCC)',
    points: ['Earned NCC B Certificate', 'NCC C certification in progress'],
  },
  labs: {
    title: 'CTFs & Security Labs',
    description:
      'Practices web security, network analysis, digital forensics, and Linux across hands-on platforms:',
    platforms: ['TryHackMe', 'PortSwigger Academy', 'picoCTF', 'CyberDefenders'],
  },
};
