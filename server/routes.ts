import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAuditSubmissionSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/audit/submit", async (req, res) => {
    try {
      const parsed = insertAuditSubmissionSchema.safeParse(req.body);

      if (!parsed.success) {
        const validationError = fromError(parsed.error);
        return res.status(400).json({ error: validationError.message });
      }

      const submission = await storage.createAuditSubmission(parsed.data);

      return res.status(201).json({
        id: submission.id,
        result: submission.result,
      });
    } catch (error) {
      console.error("Error creating audit submission:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/audit/results/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const submission = await storage.getAuditSubmission(id);

      if (!submission) {
        return res.status(404).json({ error: "Audit results not found" });
      }

      return res.json({
        result: submission.result,
        businessInfo: {
          companyName: submission.businessInfo.companyName,
          industry: submission.businessInfo.industry,
          companySize: submission.businessInfo.companySize,
        },
        submittedAt: submission.submittedAt,
      });
    } catch (error) {
      console.error("Error fetching audit results:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
