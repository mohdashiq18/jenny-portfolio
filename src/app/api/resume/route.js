import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import path from 'path';
import dbConnect from '@/lib/mongodb';
import Profile from '@/models/Profile';
import Skill from '@/models/Skill';
import Experience from '@/models/Experience';
import Project from '@/models/Project';

export const dynamic = 'force-dynamic';

function escapePdfText(str = '') {
  return String(str)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildFallbackPdf({ profile, skills, experiences, projects }) {
  const lines = [];
  const name = profile?.name || 'Jinita Ramchiary';
  const headline = profile?.headline || 'Agentic AI Engineer & Data Analyst';
  const email = profile?.email || '';
  const location = profile?.location || '';

  lines.push({ text: name.toUpperCase(), size: 18, bold: true });
  lines.push({ text: headline, size: 12, bold: false });
  lines.push({ text: [email, location].filter(Boolean).join('  |  '), size: 9, bold: false });
  lines.push({ text: '', size: 8 });
  lines.push({ text: 'SUMMARY', size: 11, bold: true });
  if (profile?.bio) {
    lines.push({ text: profile.bio.slice(0, 110), size: 9 });
    if (profile.bio.length > 110) {
      lines.push({ text: profile.bio.slice(110, 220), size: 9 });
    }
  }

  if (skills?.length) {
    lines.push({ text: '', size: 8 });
    lines.push({ text: 'TECHNICAL SKILLS', size: 11, bold: true });
    const skillNames = skills.map((s) => `${s.name} (${s.proficiency}%)`);
    for (let i = 0; i < skillNames.length; i += 3) {
      lines.push({ text: skillNames.slice(i, i + 3).join('  |  '), size: 9 });
    }
  }

  if (experiences?.length) {
    lines.push({ text: '', size: 8 });
    lines.push({ text: 'EXPERIENCE & EDUCATION', size: 11, bold: true });
    for (const exp of experiences.slice(0, 4)) {
      lines.push({
        text: `${exp.title} - ${exp.organization} (${exp.startDate} - ${exp.current ? 'Present' : exp.endDate})`,
        size: 9,
        bold: true,
      });
      if (exp.description) {
        lines.push({ text: exp.description.slice(0, 105), size: 8 });
      }
    }
  }

  if (projects?.length) {
    lines.push({ text: '', size: 8 });
    lines.push({ text: 'KEY PROJECTS', size: 11, bold: true });
    for (const proj of projects.slice(0, 4)) {
      lines.push({
        text: `${proj.title} [${(proj.tools || []).join(', ')}]`,
        size: 9,
        bold: true,
      });
      if (proj.summary) {
        lines.push({ text: proj.summary.slice(0, 105), size: 8 });
      }
    }
  }

  let y = 760;
  const contentOps = ['BT'];
  for (const line of lines) {
    if (y < 50) break;
    if (!line.text) {
      y -= 8;
      continue;
    }
    const font = line.bold ? '/F2' : '/F1';
    contentOps.push(`${font} ${line.size} Tf`);
    contentOps.push(`1 0 0 1 48 ${y} Tm`);
    contentOps.push(`(${escapePdfText(line.text)}) Tj`);
    y -= line.size + 5;
  }
  contentOps.push('ET');
  const stream = contentOps.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return Buffer.from(pdf, 'utf8');
}

export async function GET() {
  try {
    await dbConnect();
    const profile = await Profile.findOne().lean();
    const safeName = (profile?.name || 'Resume')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_|_$/g, '');
    const filename = `${safeName || 'Resume'}_Resume.pdf`;

    if (profile?.resumeUrl) {
      if (profile.resumeUrl.startsWith('/uploads/')) {
        const filePath = path.join(process.cwd(), 'public', profile.resumeUrl);
        try {
          const fileBuffer = await readFile(filePath);
          return new NextResponse(fileBuffer, {
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `attachment; filename="${filename}"`,
            },
          });
        } catch {
          // Fall through to generated PDF if local file was removed
        }
      } else if (/^https?:\/\//i.test(profile.resumeUrl)) {
        const upstream = await fetch(profile.resumeUrl);
        if (upstream.ok) {
          const arrayBuffer = await upstream.arrayBuffer();
          return new NextResponse(arrayBuffer, {
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `attachment; filename="${filename}"`,
            },
          });
        }
      }
    }

    const [skills, experiences, projects] = await Promise.all([
      Skill.find().sort({ order: 1, proficiency: -1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    const pdfBuffer = buildFallbackPdf({ profile, skills, experiences, projects });
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    console.error('Resume download error:', err);
    return NextResponse.json(
      { error: 'Failed to generate resume download' },
      { status: 500 }
    );
  }
}

