import mongoose from "mongoose";

const ModuleSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  icon: String,
  color: String,
  order: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export const ModuleModel = mongoose.model("Module", ModuleSchema);
