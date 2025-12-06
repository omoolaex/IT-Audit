import type { AuditQuestion } from "@shared/schema";

export const auditQuestions: AuditQuestion[] = [
  {
    id: "sec-1",
    category: "security",
    question: "How often do you update your software and systems with security patches?",
    options: [
      { value: 0, label: "Rarely or never" },
      { value: 1, label: "Annually" },
      { value: 2, label: "Quarterly" },
      { value: 3, label: "Monthly or more frequently" },
    ],
    weight: 3,
  },
  {
    id: "sec-2",
    category: "security",
    question: "Do you have multi-factor authentication (MFA) enabled for critical systems?",
    options: [
      { value: 0, label: "No MFA in place" },
      { value: 1, label: "MFA for some systems" },
      { value: 2, label: "MFA for most critical systems" },
      { value: 3, label: "MFA for all systems and accounts" },
    ],
    weight: 3,
  },
  {
    id: "sec-3",
    category: "security",
    question: "How do you manage employee access to sensitive data?",
    options: [
      { value: 0, label: "No formal access controls" },
      { value: 1, label: "Basic password protection" },
      { value: 2, label: "Role-based access controls" },
      { value: 3, label: "Zero-trust security model with regular audits" },
    ],
    weight: 2,
  },
  {
    id: "sec-4",
    category: "security",
    question: "Do you conduct regular security awareness training for employees?",
    options: [
      { value: 0, label: "No training provided" },
      { value: 1, label: "Training during onboarding only" },
      { value: 2, label: "Annual security training" },
      { value: 3, label: "Quarterly training with phishing simulations" },
    ],
    weight: 2,
  },
  {
    id: "comp-1",
    category: "compliance",
    question: "Do you have documented IT policies and procedures?",
    options: [
      { value: 0, label: "No documented policies" },
      { value: 1, label: "Basic policies exist but outdated" },
      { value: 2, label: "Documented and reviewed annually" },
      { value: 3, label: "Comprehensive policies reviewed quarterly" },
    ],
    weight: 2,
  },
  {
    id: "comp-2",
    category: "compliance",
    question: "How do you handle data privacy regulations (GDPR, CCPA, etc.)?",
    options: [
      { value: 0, label: "Not aware of requirements" },
      { value: 1, label: "Basic awareness, limited compliance" },
      { value: 2, label: "Partial compliance with key regulations" },
      { value: 3, label: "Full compliance with dedicated privacy officer" },
    ],
    weight: 3,
  },
  {
    id: "comp-3",
    category: "compliance",
    question: "Do you maintain audit logs for system access and changes?",
    options: [
      { value: 0, label: "No logging in place" },
      { value: 1, label: "Basic logging without monitoring" },
      { value: 2, label: "Logging with periodic reviews" },
      { value: 3, label: "Comprehensive logging with real-time monitoring" },
    ],
    weight: 2,
  },
  {
    id: "comp-4",
    category: "compliance",
    question: "Have you conducted a formal risk assessment in the past year?",
    options: [
      { value: 0, label: "Never conducted" },
      { value: 1, label: "Conducted more than 2 years ago" },
      { value: 2, label: "Conducted within the past 2 years" },
      { value: 3, label: "Annual risk assessments with action plans" },
    ],
    weight: 2,
  },
  {
    id: "infra-1",
    category: "infrastructure",
    question: "What is the state of your network security infrastructure?",
    options: [
      { value: 0, label: "Basic router/modem only" },
      { value: 1, label: "Firewall with basic configuration" },
      { value: 2, label: "Enterprise firewall with IDS/IPS" },
      { value: 3, label: "Next-gen firewall with advanced threat protection" },
    ],
    weight: 3,
  },
  {
    id: "infra-2",
    category: "infrastructure",
    question: "How do you manage endpoint security (laptops, desktops, mobile)?",
    options: [
      { value: 0, label: "No endpoint protection" },
      { value: 1, label: "Basic antivirus only" },
      { value: 2, label: "Managed antivirus with updates" },
      { value: 3, label: "EDR solution with central management" },
    ],
    weight: 2,
  },
  {
    id: "infra-3",
    category: "infrastructure",
    question: "Do you have a documented disaster recovery plan?",
    options: [
      { value: 0, label: "No plan exists" },
      { value: 1, label: "Informal plan, never tested" },
      { value: 2, label: "Documented plan, tested annually" },
      { value: 3, label: "Comprehensive plan tested quarterly" },
    ],
    weight: 3,
  },
  {
    id: "infra-4",
    category: "infrastructure",
    question: "What is your approach to system monitoring?",
    options: [
      { value: 0, label: "No monitoring in place" },
      { value: 1, label: "Basic uptime monitoring" },
      { value: 2, label: "Performance and availability monitoring" },
      { value: 3, label: "Comprehensive monitoring with alerting and automation" },
    ],
    weight: 2,
  },
  {
    id: "data-1",
    category: "dataManagement",
    question: "How frequently do you back up critical business data?",
    options: [
      { value: 0, label: "No regular backups" },
      { value: 1, label: "Weekly backups" },
      { value: 2, label: "Daily backups" },
      { value: 3, label: "Real-time or hourly backups with offsite copies" },
    ],
    weight: 3,
  },
  {
    id: "data-2",
    category: "dataManagement",
    question: "Do you encrypt sensitive data at rest and in transit?",
    options: [
      { value: 0, label: "No encryption" },
      { value: 1, label: "Encryption in transit only (HTTPS)" },
      { value: 2, label: "Encryption at rest for some data" },
      { value: 3, label: "Full encryption at rest and in transit" },
    ],
    weight: 3,
  },
  {
    id: "data-3",
    category: "dataManagement",
    question: "How do you handle data retention and disposal?",
    options: [
      { value: 0, label: "No formal process" },
      { value: 1, label: "Ad-hoc deletion when needed" },
      { value: 2, label: "Retention schedule for some data types" },
      { value: 3, label: "Comprehensive retention policy with secure disposal" },
    ],
    weight: 2,
  },
  {
    id: "data-4",
    category: "dataManagement",
    question: "Do you have a data classification system?",
    options: [
      { value: 0, label: "No classification" },
      { value: 1, label: "Informal classification" },
      { value: 2, label: "Basic classification (public, internal, confidential)" },
      { value: 3, label: "Comprehensive classification with handling procedures" },
    ],
    weight: 2,
  },
];

export const categoryLabels: Record<string, string> = {
  security: "Security & Access Control",
  compliance: "Compliance & Policies",
  infrastructure: "Infrastructure & Systems",
  dataManagement: "Data Management & Backup",
};

export const categoryDescriptions: Record<string, string> = {
  security: "Evaluate your organization's security posture, access controls, and threat protection measures.",
  compliance: "Assess adherence to industry regulations, internal policies, and audit trail maintenance.",
  infrastructure: "Review your network architecture, endpoint security, and disaster recovery capabilities.",
  dataManagement: "Examine data backup strategies, encryption practices, and information lifecycle management.",
};
