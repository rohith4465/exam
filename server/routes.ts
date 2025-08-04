import type { Express } from "express";
import { createServer, type Server } from "http";
// Auth and storage removed
import { generateAIResponse } from "./gemini";
import { insertQuizAttemptSchema, insertBookmarkSchema, insertPlaygroundSaveSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // All auth and storage routes removed

  const httpServer = createServer(app);
  return httpServer;
}
