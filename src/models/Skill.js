import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Agentic AI', 'Data Visualization', 'Programming', 'Tools', 'Core'],
      default: 'Core',
    },
    proficiency: { type: Number, required: true, min: 0, max: 100, default: 80 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Skill || mongoose.model('Skill', SkillSchema);

