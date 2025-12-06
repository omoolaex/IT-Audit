import { randomUUID } from "crypto";
import type {
  InsertAuditSubmission,
  AuditSubmission,
  AuditResult,
  AuditResponse,
  CategoryScore,
  AuditCategory,
  BusinessInfo,
} from "@shared/schema";

const auditQuestions = [
  { id: "sec-1", category: "security" as AuditCategory, weight: 3 },
  { id: "sec-2", category: "security" as AuditCategory, weight: 3 },
  { id: "sec-3", category: "security" as AuditCategory, weight: 2 },
  { id: "sec-4", category: "security" as AuditCategory, weight: 2 },
  { id: "comp-1", category: "compliance" as AuditCategory, weight: 2 },
  { id: "comp-2", category: "compliance" as AuditCategory, weight: 3 },
  { id: "comp-3", category: "compliance" as AuditCategory, weight: 2 },
  { id: "comp-4", category: "compliance" as AuditCategory, weight: 2 },
  { id: "infra-1", category: "infrastructure" as AuditCategory, weight: 3 },
  { id: "infra-2", category: "infrastructure" as AuditCategory, weight: 2 },
  { id: "infra-3", category: "infrastructure" as AuditCategory, weight: 3 },
  { id: "infra-4", category: "infrastructure" as AuditCategory, weight: 2 },
  { id: "data-1", category: "dataManagement" as AuditCategory, weight: 3 },
  { id: "data-2", category: "dataManagement" as AuditCategory, weight: 3 },
  { id: "data-3", category: "dataManagement" as AuditCategory, weight: 2 },
  { id: "data-4", category: "dataManagement" as AuditCategory, weight: 2 },
];

const recommendations: Record<AuditCategory, { title: string; description: string }[]> = {
  security: [
    {
      title: "Implement Multi-Factor Authentication",
      description:
        "Enable MFA for all user accounts, especially those with access to sensitive systems and data.",
    },
    {
      title: "Regular Security Patch Management",
      description:
        "Establish a monthly patching schedule for all software and operating systems to address known vulnerabilities.",
    },
    {
      title: "Security Awareness Training",
      description:
        "Conduct quarterly security training sessions with phishing simulations to educate employees on cyber threats.",
    },
    {
      title: "Implement Zero-Trust Access Controls",
      description:
        "Adopt a zero-trust security model with least-privilege access and regular access reviews.",
    },
  ],
  compliance: [
    {
      title: "Document IT Policies",
      description:
        "Create comprehensive IT policies covering acceptable use, data handling, and incident response procedures.",
    },
    {
      title: "Conduct Regular Compliance Audits",
      description:
        "Schedule quarterly internal audits to ensure ongoing compliance with relevant regulations (GDPR, HIPAA, etc.).",
    },
    {
      title: "Implement Audit Logging",
      description:
        "Enable comprehensive logging for all system access and changes with centralized log management.",
    },
    {
      title: "Annual Risk Assessment",
      description:
        "Perform formal risk assessments annually with documented findings and remediation plans.",
    },
  ],
  infrastructure: [
    {
      title: "Upgrade Network Security",
      description:
        "Deploy next-generation firewalls with intrusion detection and prevention capabilities.",
    },
    {
      title: "Implement Endpoint Detection and Response",
      description:
        "Deploy EDR solutions across all endpoints for advanced threat detection and automated response.",
    },
    {
      title: "Develop Disaster Recovery Plan",
      description:
        "Create and regularly test a comprehensive disaster recovery plan with defined RTOs and RPOs.",
    },
    {
      title: "Enhance System Monitoring",
      description:
        "Implement 24/7 monitoring with automated alerting for performance and security anomalies.",
    },
  ],
  dataManagement: [
    {
      title: "Implement Backup Strategy",
      description:
        "Establish 3-2-1 backup strategy with daily backups, offsite replication, and regular restore testing.",
    },
    {
      title: "Enable Full Encryption",
      description:
        "Encrypt all sensitive data at rest and in transit using industry-standard encryption protocols.",
    },
    {
      title: "Data Retention Policy",
      description:
        "Develop and enforce data retention schedules with secure disposal procedures for obsolete data.",
    },
    {
      title: "Implement Data Classification",
      description:
        "Create a data classification system with handling procedures for each sensitivity level.",
    },
  ],
};

function calculateCategoryScore(
  category: AuditCategory,
  responses: AuditResponse[]
): CategoryScore {
  const categoryQuestions = auditQuestions.filter((q) => q.category === category);
  const maxPossibleScore = categoryQuestions.reduce((sum, q) => sum + q.weight * 3, 0);

  let actualScore = 0;
  for (const question of categoryQuestions) {
    const response = responses.find((r) => r.questionId === question.id);
    if (response) {
      actualScore += response.value * question.weight;
    }
  }

  const percentage = Math.round((actualScore / maxPossibleScore) * 100);

  let riskLevel: "low" | "medium" | "high" | "critical";
  if (percentage >= 75) {
    riskLevel = "low";
  } else if (percentage >= 50) {
    riskLevel = "medium";
  } else if (percentage >= 25) {
    riskLevel = "high";
  } else {
    riskLevel = "critical";
  }

  return {
    category,
    score: actualScore,
    maxScore: maxPossibleScore,
    percentage,
    riskLevel,
  };
}

function generateRecommendations(
  categoryScores: CategoryScore[]
): AuditResult["recommendations"] {
  const result: AuditResult["recommendations"] = [];

  for (const catScore of categoryScores) {
    const categoryRecs = recommendations[catScore.category];
    let numRecs = 0;

    if (catScore.riskLevel === "critical") {
      numRecs = 3;
    } else if (catScore.riskLevel === "high") {
      numRecs = 2;
    } else if (catScore.riskLevel === "medium") {
      numRecs = 1;
    }

    for (let i = 0; i < numRecs && i < categoryRecs.length; i++) {
      result.push({
        category: catScore.category,
        priority:
          catScore.riskLevel === "critical"
            ? "high"
            : catScore.riskLevel === "high"
            ? i === 0
              ? "high"
              : "medium"
            : "medium",
        title: categoryRecs[i].title,
        description: categoryRecs[i].description,
      });
    }
  }

  return result;
}

function calculateAuditResult(responses: AuditResponse[]): AuditResult {
  const categories: AuditCategory[] = [
    "security",
    "compliance",
    "infrastructure",
    "dataManagement",
  ];

  const categoryScores = categories.map((cat) => calculateCategoryScore(cat, responses));

  const totalScore = categoryScores.reduce((sum, cs) => sum + cs.score, 0);
  const totalMaxScore = categoryScores.reduce((sum, cs) => sum + cs.maxScore, 0);
  const overallPercentage = Math.round((totalScore / totalMaxScore) * 100);

  let overallRiskLevel: "low" | "medium" | "high" | "critical";
  if (overallPercentage >= 75) {
    overallRiskLevel = "low";
  } else if (overallPercentage >= 50) {
    overallRiskLevel = "medium";
  } else if (overallPercentage >= 25) {
    overallRiskLevel = "high";
  } else {
    overallRiskLevel = "critical";
  }

  const recs = generateRecommendations(categoryScores);

  return {
    id: randomUUID(),
    overallScore: totalScore,
    overallPercentage,
    riskLevel: overallRiskLevel,
    categoryScores,
    recommendations: recs,
  };
}

export interface IStorage {
  createAuditSubmission(data: InsertAuditSubmission): Promise<AuditSubmission>;
  getAuditSubmission(id: string): Promise<AuditSubmission | undefined>;
}

export class MemStorage implements IStorage {
  private auditSubmissions: Map<string, AuditSubmission>;

  constructor() {
    this.auditSubmissions = new Map();
  }

  async createAuditSubmission(data: InsertAuditSubmission): Promise<AuditSubmission> {
    const id = randomUUID();
    const result = calculateAuditResult(data.responses);

    const submission: AuditSubmission = {
      id,
      businessInfo: data.businessInfo,
      responses: data.responses,
      result: { ...result, id },
      submittedAt: new Date().toISOString(),
    };

    this.auditSubmissions.set(id, submission);
    return submission;
  }

  async getAuditSubmission(id: string): Promise<AuditSubmission | undefined> {
    return this.auditSubmissions.get(id);
  }
}

export const storage = new MemStorage();
