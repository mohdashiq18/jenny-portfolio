import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, default: 'Jenny' },
    headline: {
      type: String,
      required: true,
      default: 'Agentic AI Engineer & Data Analyst',
    },
    bio: {
      type: String,
      required: true,
      default:
        'Designing autonomous multi-agent systems, LLM tool-use pipelines, and RAG workflows—backed by foundational Python & SQL data analysis.',
    },
    aboutExtended: {
      type: String,
      default:
        'My core focus is building production Agentic AI systems (LangGraph, CrewAI, MCP, tool-calling, RAG, and agent evaluations), complemented by working knowledge of Python data analysis and SQL querying.',
    },
    email: { type: String, default: 'jenny.ai@example.com' },
    location: { type: String, default: 'Remote / Available Worldwide' },
    availability: {
      type: String,
      default: 'Open to Agentic AI Engineer & AI Analyst Roles',
    },
    profileImage: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    socialLinks: {
      linkedin: { type: String, default: 'https://linkedin.com' },
      github: { type: String, default: 'https://github.com' },
      email: { type: String, default: 'mailto:jenny.analytics@example.com' },
    },
    stats: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);

