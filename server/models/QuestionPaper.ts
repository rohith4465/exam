import mongoose from "mongoose";

const QuestionPaperSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  moduleId: { type: String, required: true },
  order: { type: Number },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export const QuestionPaperModel = mongoose.model("QuestionPaper", QuestionPaperSchema);
