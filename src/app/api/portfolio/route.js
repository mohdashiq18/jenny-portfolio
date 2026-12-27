import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Profile from '@/models/Profile';
import Project from '@/models/Project';
import Skill from '@/models/Skill';
import Experience from '@/models/Experience';
import Certification from '@/models/Certification';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const [profile, projects, skills, experiences, certifications] =
      await Promise.all([
        Profile.findOne().lean(),
        Project.find().sort({ order: 1, createdAt: -1 }).lean(),
        Skill.find().sort({ order: 1, proficiency: -1 }).lean(),
        Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
        Certification.find().sort({ order: 1, createdAt: -1 }).lean(),
      ]);

    return NextResponse.json({
      profile: profile || null,
      projects,
      skills,
      experiences,
      certifications,
    });
  } catch (err) {
    console.error('Portfolio fetch error:', err);
    return NextResponse.json(
      { error: 'Failed to load portfolio data' },
      { status: 500 }
    );
  }
}

