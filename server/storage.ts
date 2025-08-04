// File deleted
// File removed: Storage logic deleted.
import {
  users,
  modules,
  lessons,
  userProgress,
  quizzes,
  questions,
  quizAttempts,
  questionPapers,
  paperQuestions,
  bookmarks,
  playgroundSaves,
  chatConversations,
  chatMessages,
  type User,
  type UpsertUser,
  type Module,
  type InsertModule,
  type Lesson,
  type InsertLesson,
  type UserProgress,
  type InsertUserProgress,
  type Quiz,
  type InsertQuiz,
  type Question,
  type InsertQuestion,
  type QuizAttempt,
  type InsertQuizAttempt,
  type QuestionPaper,
  type InsertQuestionPaper,
  type PaperQuestion,
  type InsertPaperQuestion,
  type Bookmark,
  type InsertBookmark,
  type PlaygroundSave,
  type InsertPlaygroundSave,
  type ChatConversation,
  type InsertChatConversation,
  type ChatMessage,
  type InsertChatMessage,
} from "@shared/schema";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Module operations
  getModules(): Promise<Module[]>;
  getModule(id: string): Promise<Module | undefined>;
  createModule(module: InsertModule): Promise<Module>;

  // Lesson operations
  getLessonsByModule(moduleId: string): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;

  // User progress operations
  getUserProgress(userId: string, lessonId: string): Promise<UserProgress | undefined>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserOverallProgress(userId: string): Promise<{ completed: number; total: number }>;

  // Quiz operations
  getQuizzesByModule(moduleId: string): Promise<Quiz[]>;
  getQuiz(id: string): Promise<Quiz | undefined>;
  getQuizQuestions(quizId: string): Promise<Question[]>;
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;
  getUserQuizAttempts(userId: string, quizId: string): Promise<QuizAttempt[]>;

  // Question paper operations
  getQuestionPapers(): Promise<QuestionPaper[]>;
  getQuestionPaper(id: string): Promise<QuestionPaper | undefined>;
  getPaperQuestions(paperId: string): Promise<PaperQuestion[]>;

  // Bookmark operations
  getUserBookmarks(userId: string): Promise<Bookmark[]>;
  createBookmark(bookmark: InsertBookmark): Promise<Bookmark>;
  deleteBookmark(id: string): Promise<void>;

  // Playground operations
  getUserPlaygroundSaves(userId: string): Promise<PlaygroundSave[]>;
  getPlaygroundSave(id: string): Promise<PlaygroundSave | undefined>;
  createPlaygroundSave(save: InsertPlaygroundSave): Promise<PlaygroundSave>;
  updatePlaygroundSave(id: string, save: Partial<InsertPlaygroundSave>): Promise<PlaygroundSave>;

  // Chat operations
  getUserChatConversations(userId: string): Promise<ChatConversation[]>;
  getChatConversation(id: string): Promise<ChatConversation | undefined>;
  createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation>;
  getChatMessages(conversationId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Module operations
  async getModules(): Promise<Module[]> {
    return await db.select().from(modules).where(eq(modules.isActive, true)).orderBy(modules.order);
  }

  async getModule(id: string): Promise<Module | undefined> {
    const [module] = await db.select().from(modules).where(eq(modules.id, id));
    return module;
  }

  async createModule(module: InsertModule): Promise<Module> {
    const [newModule] = await db.insert(modules).values(module).returning();
    return newModule;
  }

  // Lesson operations
  async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
    return await db
      .select()
      .from(lessons)
      .where(and(eq(lessons.moduleId, moduleId), eq(lessons.isActive, true)))
      .orderBy(lessons.order);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id));
    return lesson;
  }

  async createLesson(lesson: InsertLesson): Promise<Lesson> {
    const [newLesson] = await db.insert(lessons).values(lesson).returning();
    return newLesson;
  }

  // User progress operations
  async getUserProgress(userId: string, lessonId: string): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.lessonId, lessonId)));
    return progress;
  }

  async updateUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const [updatedProgress] = await db
      .insert(userProgress)
      .values(progress)
      .onConflictDoUpdate({
        target: [userProgress.userId, userProgress.lessonId],
        set: {
          ...progress,
          updatedAt: new Date(),
        },
      })
      .returning();
    return updatedProgress;
  }

  async getUserOverallProgress(userId: string): Promise<{ completed: number; total: number }> {
    const totalLessons = await db
      .select({ count: sql<number>`count(*)` })
      .from(lessons)
      .where(eq(lessons.isActive, true));

    const completedLessons = await db
      .select({ count: sql<number>`count(*)` })
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.completed, true)));

    return {
      completed: completedLessons[0]?.count || 0,
      total: totalLessons[0]?.count || 0,
    };
  }

  // Quiz operations
  async getQuizzesByModule(moduleId: string): Promise<Quiz[]> {
    return await db
      .select()
      .from(quizzes)
      .where(and(eq(quizzes.moduleId, moduleId), eq(quizzes.isActive, true)));
  }

  async getQuiz(id: string): Promise<Quiz | undefined> {
    const [quiz] = await db.select().from(quizzes).where(eq(quizzes.id, id));
    return quiz;
  }

  async getQuizQuestions(quizId: string): Promise<Question[]> {
    return await db
      .select()
      .from(questions)
      .where(eq(questions.quizId, quizId))
      .orderBy(questions.order);
  }

  async createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const [newAttempt] = await db.insert(quizAttempts).values(attempt).returning();
    return newAttempt;
  }

  async getUserQuizAttempts(userId: string, quizId: string): Promise<QuizAttempt[]> {
    return await db
      .select()
      .from(quizAttempts)
      .where(and(eq(quizAttempts.userId, userId), eq(quizAttempts.quizId, quizId)))
      .orderBy(desc(quizAttempts.startedAt));
  }

  // Question paper operations
  async getQuestionPapers(): Promise<QuestionPaper[]> {
    return await db.select().from(questionPapers).orderBy(desc(questionPapers.year), desc(questionPapers.month));
  }

  async getQuestionPaper(id: string): Promise<QuestionPaper | undefined> {
    const [paper] = await db.select().from(questionPapers).where(eq(questionPapers.id, id));
    return paper;
  }

  async getPaperQuestions(paperId: string): Promise<PaperQuestion[]> {
    return await db
      .select()
      .from(paperQuestions)
      .where(eq(paperQuestions.paperId, paperId))
      .orderBy(paperQuestions.order);
  }

  // Bookmark operations
  async getUserBookmarks(userId: string): Promise<Bookmark[]> {
    return await db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));
  }

  async createBookmark(bookmark: InsertBookmark): Promise<Bookmark> {
    const [newBookmark] = await db.insert(bookmarks).values(bookmark).returning();
    return newBookmark;
  }

  async deleteBookmark(id: string): Promise<void> {
    await db.delete(bookmarks).where(eq(bookmarks.id, id));
  }

  // Playground operations
  async getUserPlaygroundSaves(userId: string): Promise<PlaygroundSave[]> {
    return await db
      .select()
      .from(playgroundSaves)
      .where(eq(playgroundSaves.userId, userId))
      .orderBy(desc(playgroundSaves.updatedAt));
  }

  async getPlaygroundSave(id: string): Promise<PlaygroundSave | undefined> {
    const [save] = await db.select().from(playgroundSaves).where(eq(playgroundSaves.id, id));
    return save;
  }

  async createPlaygroundSave(save: InsertPlaygroundSave): Promise<PlaygroundSave> {
    const [newSave] = await db.insert(playgroundSaves).values(save).returning();
    return newSave;
  }

  async updatePlaygroundSave(id: string, save: Partial<InsertPlaygroundSave>): Promise<PlaygroundSave> {
    const [updatedSave] = await db
      .update(playgroundSaves)
      .set({ ...save, updatedAt: new Date() })
      .where(eq(playgroundSaves.id, id))
      .returning();
    return updatedSave;
  }

  // Chat operations
  async getUserChatConversations(userId: string): Promise<ChatConversation[]> {
    return await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.userId, userId))
      .orderBy(desc(chatConversations.createdAt));
  }

  async getChatConversation(id: string): Promise<ChatConversation | undefined> {
    const [conversation] = await db.select().from(chatConversations).where(eq(chatConversations.id, id));
    return conversation;
  }

  async createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation> {
    const [newConversation] = await db.insert(chatConversations).values(conversation).returning();
    return newConversation;
  }

  async getChatMessages(conversationId: string): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.conversationId, conversationId))
      .orderBy(chatMessages.createdAt);
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [newMessage] = await db.insert(chatMessages).values(message).returning();
    return newMessage;
  }
}

export const storage = new DatabaseStorage();
