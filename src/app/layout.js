import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
  title: 'Agentic AI Engineer & Data Analyst | Autonomous Agents & RAG Systems',
  description:
    'Agentic AI Engineer portfolio showcasing LangGraph, CrewAI, MCP, RAG pipelines, and foundational Python & SQL data analysis.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
