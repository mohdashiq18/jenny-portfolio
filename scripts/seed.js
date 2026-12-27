import dns from 'dns';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import User from '../src/models/User.js';
import Profile from '../src/models/Profile.js';
import Project from '../src/models/Project.js';
import Skill from '../src/models/Skill.js';
import Experience from '../src/models/Experience.js';
import Certification from '../src/models/Certification.js';
import Message from '../src/models/Message.js';

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/data_analyst_portfolio';

async function seed() {
  console.log('Connecting to MongoDB:', MONGODB_URI);
  await mongoose.connect(MONGODB_URI);

  await Promise.all([
    User.deleteMany({}),
    Profile.deleteMany({}),
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Certification.deleteMany({}),
    Message.deleteMany({}),
  ]);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

  await User.create({
    name: 'Jenny Admin',
    email: adminEmail,
    password: adminPassword,
    role: 'admin',
  });

  await Profile.create({
    name: 'Jenny',
    headline: 'Agentic AI Engineer & Data Analyst',
    bio: 'Designing autonomous multi-agent systems, LLM tool-use pipelines, and RAG workflows—backed by foundational Python & SQL data analysis.',
    aboutExtended:
      'My core strength is building production Agentic AI systems (LangGraph, CrewAI, MCP, tool-calling, RAG, and agent evaluations), complemented by working knowledge of Python data analysis and SQL querying.',
    email: 'jenny.ai@example.com',
    location: 'Remote / Available Worldwide',
    availability: 'Open to Agentic AI Engineer & AI Analyst Roles',
    profileImage: '',
    resumeUrl: '',
    socialLinks: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      email: 'mailto:jenny.ai@example.com',
    },
    stats: [
      { label: 'AI Agents Built', value: '24+' },
      { label: 'Multi-Agent Flows', value: '15+' },
      { label: 'RAG Pipelines', value: '30+' },
    ],
  });

  await Project.insertMany([
    {
      title: 'Multi-Agent Deep Research & Synthesis System',
      slug: 'multi-agent-deep-research-system',
      category: 'Agentic AI',
      summary:
        'Stateful LangGraph multi-agent architecture with Planner, Web Researcher, Fact-Checker, and Executive Report Writer nodes.',
      tools: ['Agentic AI', 'LangGraph', 'Python'],
      problemStatement:
        'Product and strategy teams spent 6+ hours manually gathering competitor intelligence, verifying sources, and formatting research briefs.',
      datasetOverview:
        'Live web search streams, internal PDF knowledge base (14K+ indexed chunks in Pinecone), and structured JSON citation schemas.',
      methodology:
        '1. Designed a cyclic LangGraph state machine with human-in-the-loop approval checkpoints.\n2. Implemented parallel sub-agent tool calling with automatic source deduplication and hallucination grading.\n3. Built an automated eval suite tracking faithfulness and citation accuracy.',
      keyInsights: [
        'Cut competitive research turnaround from 6 hours to under 4 minutes.',
        'Achieved 95.8% citation faithfulness across 200+ benchmarked research runs.',
        'Adopted weekly by 40+ product managers and analysts.',
      ],
      metrics: [
        { label: 'Faithfulness', value: '95.8%' },
        { label: 'Time Saved', value: '92%' },
        { label: 'Avg Runtime', value: '3.5 min' },
        { label: 'Weekly Runs', value: '350+' },
      ],
      githubUrl: 'https://github.com',
      liveDashboardUrl: '',
      featured: true,
      order: 0,
    },
    {
      title: 'MCP-Powered Autonomous Ops & Triage Copilot',
      slug: 'mcp-autonomous-ops-triage-copilot',
      category: 'Agentic AI',
      summary:
        'Model Context Protocol (MCP) agent integrating GitHub, Slack, and ticketing APIs to autonomously triage bugs and draft root-cause summaries.',
      tools: ['Agentic AI', 'Python', 'LangGraph'],
      problemStatement:
        'Engineering and support teams faced 150+ weekly triage tickets requiring manual log correlation and context switching.',
      datasetOverview:
        'Real-time webhook events, GitHub issue threads, and historical incident resolution playbooks.',
      methodology:
        '1. Built custom MCP servers exposing read/write tools with strict role-based guardrails.\n2. Orchestrated a Router Agent that classifies severity, fetches logs, and drafts reproduction steps.\n3. Added LangSmith tracing for latency and token-cost monitoring.',
      keyInsights: [
        'Automated 68% of L1/L2 ticket classification and context gathering.',
        'Reduced mean time to triage (MTTT) by 61%.',
        'Kept average cost per triage run under $0.03 via smart model routing.',
      ],
      metrics: [
        { label: 'MTTT Reduction', value: '-61%' },
        { label: 'Auto-Triaged', value: '68%' },
        { label: 'Cost / Run', value: '$0.03' },
        { label: 'Tool Calls / Day', value: '1,200+' },
      ],
      githubUrl: 'https://github.com',
      liveDashboardUrl: '',
      featured: true,
      order: 1,
    },
    {
      title: 'Enterprise RAG & Contract Intelligence Agent',
      slug: 'enterprise-rag-contract-agent',
      category: 'Agentic AI',
      summary:
        'Hybrid vector + keyword RAG agent that extracts clauses, flags compliance risks, and answers multi-hop questions across enterprise PDFs.',
      tools: ['Agentic AI', 'Python', 'LangGraph'],
      problemStatement:
        'Legal and operations teams struggled to search thousands of vendor contracts for renewal clauses and SLA penalties.',
      datasetOverview:
        '3,400+ multi-page vendor agreements, addendums, and compliance policies.',
      methodology:
        '1. Built a semantic chunking + hybrid BM25/vector retrieval pipeline with reranking.\n2. Added an Agentic Query Rewriter and Self-RAG relevance grader to eliminate stale answers.\n3. Exposed a clean FastAPI + Next.js review UI.',
      keyInsights: [
        'Improved multi-hop retrieval recall@5 from 71% to 93%.',
        'Flagged $340K in auto-renewing unused vendor contracts in the first audit.',
      ],
      metrics: [
        { label: 'Recall@5', value: '93%' },
        { label: 'Savings Found', value: '$340K' },
        { label: 'Docs Indexed', value: '3,400+' },
        { label: 'Avg Latency', value: '1.8 sec' },
      ],
      githubUrl: 'https://github.com',
      liveDashboardUrl: '',
      featured: true,
      order: 2,
    },
    {
      title: 'AI-Assisted CSV & Business Insights Agent',
      slug: 'ai-assisted-csv-insights-agent',
      category: 'AI & Data Analysis',
      summary:
        'Lightweight Python & LLM code-interpreter agent that cleans uploaded CSV/Excel sheets, runs basic aggregations, and summarizes trends.',
      tools: ['Agentic AI', 'Python', 'Excel'],
      problemStatement:
        'Non-technical team members needed quick summaries from weekly CSV/Excel exports without waiting for manual spreadsheet cleanup.',
      datasetOverview:
        'Weekly marketing spend CSVs and Excel sales exports (10K–100K rows).',
      methodology:
        '1. Built a sandboxed Python/Pandas execution tool controlled by an LLM agent.\n2. Added automatic schema inspection, null-handling, and basic SQL/Pandas aggregations.\n3. Generated plain-English executive takeaways.',
      keyInsights: [
        'Enabled self-serve CSV exploration for 25+ non-technical staff.',
        'Cut routine Excel cleanup time by 75%.',
      ],
      metrics: [
        { label: 'Self-Serve Users', value: '25+' },
        { label: 'Cleanup Saved', value: '75%' },
        { label: 'Supported Formats', value: 'CSV / XLSX' },
      ],
      githubUrl: 'https://github.com',
      liveDashboardUrl: '',
      featured: false,
      order: 3,
    },
  ]);

  await Skill.insertMany([
    { name: 'LangGraph & Multi-Agent Systems', category: 'Agentic AI', proficiency: 96, order: 0 },
    { name: 'LLM Tool-Use, Function Calling & MCP', category: 'Agentic AI', proficiency: 95, order: 1 },
    { name: 'RAG & Vector DBs (Pinecone / Chroma)', category: 'Agentic AI', proficiency: 93, order: 2 },
    { name: 'CrewAI / AutoGen Orchestration', category: 'Agentic AI', proficiency: 91, order: 3 },
    { name: 'Agent Evals & Guardrails', category: 'Agentic AI', proficiency: 94, order: 4 },
    { name: 'Python (FastAPI / Asyncio / Pandas)', category: 'Programming', proficiency: 92, order: 5 },
    { name: 'SQL (Foundational Querying & Joins)', category: 'Programming', proficiency: 68, order: 6 },
    { name: 'OpenAI / Gemini / Anthropic APIs', category: 'Tools', proficiency: 95, order: 7 },
    { name: 'LangSmith & Agent Observability', category: 'Tools', proficiency: 88, order: 8 },
    { name: 'Excel (Basic Reporting & Pivots)', category: 'Tools', proficiency: 65, order: 9 },
    { name: 'Autonomous Workflow Automation', category: 'Core', proficiency: 94, order: 10 },
    { name: 'Exploratory Data Analysis (Foundational)', category: 'Core', proficiency: 64, order: 11 },
  ]);

  await Experience.insertMany([
    {
      title: 'Agentic AI Engineer',
      organization: 'MetricFlow AI',
      type: 'work',
      location: 'Remote',
      startDate: 'Mar 2024',
      endDate: 'Present',
      current: true,
      description:
        'Architect production multi-agent workflows, MCP tool integrations, and RAG pipelines with automated evaluation suites.',
      highlights: [
        'Built a LangGraph deep-research & ops triage agent saving 40+ team hours per week.',
        'Designed hybrid RAG pipelines with 93%+ retrieval precision and LangSmith observability.',
      ],
      order: 0,
    },
    {
      title: 'AI & Junior Data Analyst',
      organization: 'FinPulse Labs',
      type: 'work',
      location: 'New York, NY',
      startDate: 'Jun 2022',
      endDate: 'Feb 2024',
      current: false,
      description:
        'Developed LLM automation scripts alongside foundational SQL and Python data analysis for internal operations.',
      highlights: [
        'Created internal LLM document-extraction agents cutting manual review by 65%.',
        'Wrote foundational SQL queries and Python scripts for weekly KPI summaries.',
      ],
      order: 1,
    },
    {
      title: 'AI Engineering Intern',
      organization: 'CloudScale Tech',
      type: 'internship',
      location: 'Chicago, IL',
      startDate: 'May 2021',
      endDate: 'Aug 2021',
      current: false,
      description:
        'Prototyped prompt-chaining workflows, basic data cleaning scripts, and vector search demos.',
      highlights: [
        'Built an internal Q&A prototype over 5,000+ engineering wiki pages.',
      ],
      order: 2,
    },
    {
      title: 'B.S. in Computer Science & AI',
      organization: 'State University of Technology',
      type: 'education',
      location: 'USA',
      startDate: '2018',
      endDate: '2022',
      current: false,
      description:
        'Focused on Artificial Intelligence, NLP, Machine Learning, and foundational Database Systems.',
      highlights: ['GPA: 3.87 / 4.0', 'President of Campus AI Agents & Robotics Club'],
      order: 3,
    },
  ]);

  await Certification.insertMany([
    {
      title: 'Building AI Agents with LangGraph',
      issuer: 'DeepLearning.AI',
      issueDate: 'Nov 2024',
      credentialId: 'DLAI-LG-55120',
      credentialUrl: 'https://deeplearning.ai',
      order: 0,
    },
    {
      title: 'Multi-AI Agent Systems with CrewAI',
      issuer: 'DeepLearning.AI',
      issueDate: 'Sep 2024',
      credentialId: 'DLAI-CR-88210',
      credentialUrl: 'https://deeplearning.ai',
      order: 1,
    },
    {
      title: 'Building & Evaluating Advanced RAG Applications',
      issuer: 'DeepLearning.AI / TruLens',
      issueDate: 'May 2024',
      credentialId: 'DLAI-RAG-44108',
      credentialUrl: 'https://deeplearning.ai',
      order: 2,
    },
    {
      title: 'Python & SQL Foundations for Data Analysis',
      issuer: 'Coursera',
      issueDate: 'Jan 2023',
      credentialId: 'CR-DATA-77219',
      credentialUrl: 'https://coursera.org',
      order: 3,
    },
  ]);

  await Message.insertMany([
    {
      name: 'Sarah Jenkins',
      email: 'sarah.j@fintechcorp.com',
      subject: 'Agentic AI Engineer Role — Remote',
      message:
        'Hi Jenny! Loved your Multi-Agent Deep Research System and MCP Copilot projects. Would you be open to a quick 20-minute intro chat this week?',
      read: false,
    },
    {
      name: 'David Chen',
      email: 'dchen@retailgrowth.io',
      subject: 'LangGraph & RAG Workflow Consultation',
      message:
        'We are building an internal multi-agent triage assistant and would love your help designing the LangGraph architecture.',
      read: true,
    },
  ]);

  console.log('Seed completed successfully!');
  console.log(`Admin Login -> Email: ${adminEmail} | Password: ${adminPassword}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
