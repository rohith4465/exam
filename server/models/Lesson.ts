import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  moduleId: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  content: String,
  videoUrl: String,
  videoDuration: Number,
  order: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
});

export const LessonModel = mongoose.model("Lesson", LessonSchema);
