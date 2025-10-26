import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/consultation", async (req, res) => {
    try {
      const result = insertConsultationRequestSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: "Validation failed", 
          message: validationError.message 
        });
      }

      const consultationRequest = await storage.createConsultationRequest(result.data);
      
      return res.status(201).json(consultationRequest);
    } catch (error) {
      console.error("Error creating consultation request:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        message: "Failed to submit consultation request" 
      });
    }
  });

  app.get("/api/consultation", async (req, res) => {
    try {
      const consultationRequests = await storage.getConsultationRequests();
      return res.status(200).json(consultationRequests);
    } catch (error) {
      console.error("Error fetching consultation requests:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        message: "Failed to fetch consultation requests" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
