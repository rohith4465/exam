import mongoose from "mongoose";

const QuizSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  moduleId: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  order: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export const QuizModel = mongoose.model("Quiz", QuizSchema);
