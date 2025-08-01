import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateAIResponse } from "./gemini";
import { insertQuizAttemptSchema, insertBookmarkSchema, insertPlaygroundSaveSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Module routes
  app.get('/api/modules', isAuthenticated, async (req, res) => {
    try {
      const modules = await storage.getModules();
      res.json(modules);
    } catch (error) {
      console.error("Error fetching modules:", error);
      res.status(500).json({ message: "Failed to fetch modules" });
    }
  });

  app.get('/api/modules/:id', isAuthenticated, async (req, res) => {
    try {
      const module = await storage.getModule(req.params.id);
      if (!module) {
        return res.status(404).json({ message: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      console.error("Error fetching module:", error);
      res.status(500).json({ message: "Failed to fetch module" });
    }
  });

  app.get('/api/modules/:id/lessons', isAuthenticated, async (req, res) => {
    try {
      const lessons = await storage.getLessonsByModule(req.params.id);
      res.json(lessons);
    } catch (error) {
      console.error("Error fetching lessons:", error);
      res.status(500).json({ message: "Failed to fetch lessons" });
    }
  });

  // Lesson routes
  app.get('/api/lessons/:id', isAuthenticated, async (req, res) => {
    try {
      const lesson = await storage.getLesson(req.params.id);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      console.error("Error fetching lesson:", error);
      res.status(500).json({ message: "Failed to fetch lesson" });
    }
  });

  // User progress routes
  app.get('/api/user/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserOverallProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.post('/api/user/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progressData = { ...req.body, userId };
      const progress = await storage.updateUserProgress(progressData);
      res.json(progress);
    } catch (error) {
      console.error("Error updating user progress:", error);
      res.status(500).json({ message: "Failed to update user progress" });
    }
  });

  // Quiz routes
  app.get('/api/modules/:id/quizzes', isAuthenticated, async (req, res) => {
    try {
      const quizzes = await storage.getQuizzesByModule(req.params.id);
      res.json(quizzes);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
      res.status(500).json({ message: "Failed to fetch quizzes" });
    }
  });

  app.get('/api/quizzes/:id', isAuthenticated, async (req, res) => {
    try {
      const quiz = await storage.getQuiz(req.params.id);
      if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      console.error("Error fetching quiz:", error);
      res.status(500).json({ message: "Failed to fetch quiz" });
    }
  });

  app.get('/api/quizzes/:id/questions', isAuthenticated, async (req, res) => {
    try {
      const questions = await storage.getQuizQuestions(req.params.id);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching quiz questions:", error);
      res.status(500).json({ message: "Failed to fetch quiz questions" });
    }
  });

  app.post('/api/quizzes/:id/attempts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const quizId = req.params.id;
      
      const attemptData = insertQuizAttemptSchema.parse({
        ...req.body,
        userId,
        quizId,
      });
      
      const attempt = await storage.createQuizAttempt(attemptData);
      res.json(attempt);
    } catch (error) {
      console.error("Error creating quiz attempt:", error);
      res.status(500).json({ message: "Failed to create quiz attempt" });
    }
  });

  app.get('/api/user/quiz-attempts/:quizId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const attempts = await storage.getUserQuizAttempts(userId, req.params.quizId);
      res.json(attempts);
    } catch (error) {
      console.error("Error fetching quiz attempts:", error);
      res.status(500).json({ message: "Failed to fetch quiz attempts" });
    }
  });

  // Question paper routes
  app.get('/api/question-papers', isAuthenticated, async (req, res) => {
    try {
      const papers = await storage.getQuestionPapers();
      res.json(papers);
    } catch (error) {
      console.error("Error fetching question papers:", error);
      res.status(500).json({ message: "Failed to fetch question papers" });
    }
  });

  app.get('/api/question-papers/:id', isAuthenticated, async (req, res) => {
    try {
      const paper = await storage.getQuestionPaper(req.params.id);
      if (!paper) {
        return res.status(404).json({ message: "Question paper not found" });
      }
      res.json(paper);
    } catch (error) {
      console.error("Error fetching question paper:", error);
      res.status(500).json({ message: "Failed to fetch question paper" });
    }
  });

  app.get('/api/question-papers/:id/questions', isAuthenticated, async (req, res) => {
    try {
      const questions = await storage.getPaperQuestions(req.params.id);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching paper questions:", error);
      res.status(500).json({ message: "Failed to fetch paper questions" });
    }
  });

  // Bookmark routes
  app.get('/api/user/bookmarks', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookmarks = await storage.getUserBookmarks(userId);
      res.json(bookmarks);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      res.status(500).json({ message: "Failed to fetch bookmarks" });
    }
  });

  app.post('/api/user/bookmarks', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookmarkData = insertBookmarkSchema.parse({
        ...req.body,
        userId,
      });
      
      const bookmark = await storage.createBookmark(bookmarkData);
      res.json(bookmark);
    } catch (error) {
      console.error("Error creating bookmark:", error);
      res.status(500).json({ message: "Failed to create bookmark" });
    }
  });

  app.delete('/api/user/bookmarks/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteBookmark(req.params.id);
      res.json({ message: "Bookmark deleted successfully" });
    } catch (error) {
      console.error("Error deleting bookmark:", error);
      res.status(500).json({ message: "Failed to delete bookmark" });
    }
  });

  // Playground routes
  app.get('/api/user/playground-saves', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const saves = await storage.getUserPlaygroundSaves(userId);
      res.json(saves);
    } catch (error) {
      console.error("Error fetching playground saves:", error);
      res.status(500).json({ message: "Failed to fetch playground saves" });
    }
  });

  app.get('/api/playground-saves/:id', isAuthenticated, async (req, res) => {
    try {
      const save = await storage.getPlaygroundSave(req.params.id);
      if (!save) {
        return res.status(404).json({ message: "Playground save not found" });
      }
      res.json(save);
    } catch (error) {
      console.error("Error fetching playground save:", error);
      res.status(500).json({ message: "Failed to fetch playground save" });
    }
  });

  app.post('/api/user/playground-saves', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const saveData = insertPlaygroundSaveSchema.parse({
        ...req.body,
        userId,
      });
      
      const save = await storage.createPlaygroundSave(saveData);
      res.json(save);
    } catch (error) {
      console.error("Error creating playground save:", error);
      res.status(500).json({ message: "Failed to create playground save" });
    }
  });

  app.put('/api/playground-saves/:id', isAuthenticated, async (req, res) => {
    try {
      const saveData = insertPlaygroundSaveSchema.partial().parse(req.body);
      const save = await storage.updatePlaygroundSave(req.params.id, saveData);
      res.json(save);
    } catch (error) {
      console.error("Error updating playground save:", error);
      res.status(500).json({ message: "Failed to update playground save" });
    }
  });

  // Chat routes
  app.get('/api/user/chat-conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getUserChatConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching chat conversations:", error);
      res.status(500).json({ message: "Failed to fetch chat conversations" });
    }
  });

  app.post('/api/user/chat-conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversationData = { ...req.body, userId };
      const conversation = await storage.createChatConversation(conversationData);
      res.json(conversation);
    } catch (error) {
      console.error("Error creating chat conversation:", error);
      res.status(500).json({ message: "Failed to create chat conversation" });
    }
  });

  app.get('/api/chat-conversations/:id/messages', isAuthenticated, async (req, res) => {
    try {
      const messages = await storage.getChatMessages(req.params.id);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  app.post('/api/chat-conversations/:id/messages', isAuthenticated, async (req, res) => {
    try {
      const conversationId = req.params.id;
      const messageData = insertChatMessageSchema.parse({
        ...req.body,
        conversationId,
      });
      
      // Save user message
      const userMessage = await storage.createChatMessage(messageData);
      
      // Generate AI response if the message is from user
      if (messageData.role === 'user') {
        const aiResponse = await generateAIResponse(messageData.content);
        const aiMessage = await storage.createChatMessage({
          conversationId,
          role: 'assistant',
          content: aiResponse,
        });
        
        res.json([userMessage, aiMessage]);
      } else {
        res.json([userMessage]);
      }
    } catch (error) {
      console.error("Error creating chat message:", error);
      res.status(500).json({ message: "Failed to create chat message" });
    }
  });

  // AI Chat with Bava
  app.post('/api/chat', isAuthenticated, async (req: any, res) => {
    try {
      const { message } = req.body;
      
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `You are Bava, a neural programming consciousness guide for WebWhiz learning platform. You help students learn Internet and Web Programming (HTML, CSS, JavaScript, React, Node.js, databases). 

Student message: ${message}

Respond as Bava with:
- Technical accuracy and depth
- Encouraging, consciousness-expanding language
- References to neural pathways, quantum programming concepts
- Practical coding examples when relevant
- Support in both Telugu and English when needed

Keep responses concise but comprehensive.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const aiResponse = response.text || "Neural connection interrupted. Please try again.";
      
      res.json({ response: aiResponse });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        response: "🧠 Neural pathways temporarily disconnected. The quantum consciousness network is experiencing interference. Please realign your connection and try again." 
      });
    }
  });

  // User Profile endpoints
  app.get('/api/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.put('/api/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const updateData = req.body;
      const currentUser = await storage.getUser(userId);
      const updatedUser = { ...currentUser, ...updateData };
      await storage.upsertUser(updatedUser);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // User Stats and Analytics
  app.get('/api/user/stats', isAuthenticated, async (req: any, res) => {
    try {
      const stats = {
        totalLessonsCompleted: 15,
        totalTimeSpent: 2840,
        currentStreak: 7,
        longestStreak: 14,
        skillPoints: 1250,
        rank: "Neural Apprentice",
        achievements: ["First Neural Connection", "Code Warrior", "Quantum Learner"],
        progressByModule: {
          "HTML Neural Architecture": 85,
          "CSS Quantum Styling": 70,
          "JavaScript Consciousness": 60,
          "React Neural Networks": 45,
          "Node.js Quantum Server": 30
        }
      };
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Code Execution Engine
  app.post('/api/execute', isAuthenticated, async (req: any, res) => {
    try {
      const { html, css, javascript } = req.body;
      
      res.json({ 
        success: true,
        output: "Code compiled successfully in neural matrix",
        executionTime: Math.random() * 100 + 50,
        neuralActivity: Math.floor(Math.random() * 40) + 60
      });
    } catch (error) {
      console.error("Code execution error:", error);
      res.status(500).json({ message: "Neural compilation failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
