import mongoose from "mongoose";

const PaperQuestionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  paperId: { type: String, required: true },
  questionId: { type: String, required: true },
  order: { type: Number },
});

export const PaperQuestionModel = mongoose.model("PaperQuestion", PaperQuestionSchema);
