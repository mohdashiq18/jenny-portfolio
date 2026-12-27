import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    summary: { type: String, required: true },
    tools: [{ type: String, trim: true }],
    category: { type: String, default: 'Business Intelligence' },
    thumbnail: { type: String, default: '' },
    screenshots: [{ type: String }],
    problemStatement: { type: String, required: true },
    datasetOverview: { type: String, required: true },
    methodology: { type: String, required: true },
    keyInsights: [{ type: String }],
    metrics: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
    githubUrl: { type: String, default: '' },
    liveDashboardUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);

