import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  quizId: { type: String, required: true },
  text: { type: String, required: true },
  options: [String],
  answer: String,
  order: { type: Number },
  isActive: { type: Boolean, default: true },
});

export const QuestionModel = mongoose.model("Question", QuestionSchema);
