import { z } from "zod";

export const industryOptions = [
  "Technology",
  "Healthcare",
  "Finance",
  "Retail",
  "Manufacturing",
  "Education",
  "Government",
  "Other",
] as const;

export const companySizeOptions = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
] as const;

export const auditCategories = [
  "security",
  "compliance",
  "infrastructure",
  "dataManagement",
] as const;

export type AuditCategory = (typeof auditCategories)[number];

export interface AuditQuestion {
  id: string;
  category: AuditCategory;
  question: string;
  options: {
    value: number;
    label: string;
  }[];
  weight: number;
}

export interface AuditResponse {
  questionId: string;
  value: number;
}

export interface CategoryScore {
  category: AuditCategory;
  score: number;
  maxScore: number;
  percentage: number;
  riskLevel: "low" | "medium" | "high" | "critical";
}

export interface AuditResult {
  id: string;
  overallScore: number;
  overallPercentage: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  categoryScores: CategoryScore[];
  recommendations: {
    category: AuditCategory;
    priority: "high" | "medium" | "low";
    title: string;
    description: string;
  }[];
}

export const businessInfoSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  industry: z.enum(industryOptions, {
    required_error: "Please select an industry",
  }),
  companySize: z.enum(companySizeOptions, {
    required_error: "Please select company size",
  }),
  email: z.string().email("Please enter a valid email address"),
});

export type BusinessInfo = z.infer<typeof businessInfoSchema>;

export interface AuditSubmission {
  id: string;
  businessInfo: BusinessInfo;
  responses: AuditResponse[];
  result: AuditResult;
  submittedAt: string;
}

export const insertAuditSubmissionSchema = z.object({
  businessInfo: businessInfoSchema,
  responses: z.array(
    z.object({
      questionId: z.string(),
      value: z.number(),
    })
  ),
});

export type InsertAuditSubmission = z.infer<typeof insertAuditSubmissionSchema>;

export const users = {
  id: "",
  username: "",
  password: "",
};

export type InsertUser = { username: string; password: string };
export type User = { id: string; username: string; password: string };
