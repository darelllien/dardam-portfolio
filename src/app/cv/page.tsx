import React from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import type { Profile, Experience, Project, Skill, Achievement } from '@/types/portfolio';
import PrintCvButton from '@/components/ui/PrintCvButton';

export const revalidate = 0;

export default async function PrintableCvPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [profileRes, expRes, projRes, skillRes, achRes] = await Promise.all([
    supabase.from('profile').select('*').limit(1).maybeSingle(),
    supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
    supabase.from('projects').select('*').order('sort_order', { ascending: true }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    supabase.from('achievements').select('*').order('year', { ascending: false }),
  ]);

  const profile = profileRes.data as Profile | null;
  const experiences = (expRes.data || []) as Experience[];
  const projects = (projRes.data || []) as Project[];
  const skills = (skillRes.data || []) as Skill[];
  const achievements = (achRes.data || []) as Achievement[];

  const skillCategories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="min-h-screen bg-slate-200 py-8 px-4 print:bg-white print:p-0">
      {/* Toolbar Atas (Otomatis hilang saat di-Print / Save as PDF) */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 shadow-sm print:hidden">
        <Link
          href="/"
          className="text-xs font-bold text-slate-600 transition hover:text-sky-700"
        >
          ← Kembali ke Portfolio
        </Link>

        <div className="flex items-center gap-2.5">
          {profile?.cv_url && (
            <a
              href={profile.cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100"
            >
              Buka File PDF Upload
            </a>
          )}
          <PrintCvButton />
        </div>
      </div>

      {/* Kertas CV A4 ATS-Friendly */}
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-8 text-slate-900 shadow-xl sm:p-12 print:max-w-none print:rounded-none print:p-6 print:shadow-none">
        {/* Header Nama & Kontak */}
        <header className="border-b-2 border-slate-900 pb-4">
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-3xl">
            {profile?.full_name || 'Darell Damiri'}
          </h1>
          <p className="mt-1 text-sm font-bold text-sky-800">
            {profile?.headline ||
              'Frontend Developer | Software Engineering & Hardware Systems Enthusiast'}
          </p>

          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-700">
            <span>{profile?.location || 'Cikarang Pusat, Bekasi, Indonesia'}</span>
            <span>•</span>
            <span>{profile?.phone || '+62 813-1158-2032'}</span>
            <span>•</span>
            <span>{profile?.email || 'darelldamiri04@gmail.com'}</span>
            <span>•</span>
            <span>{profile?.linkedin_url || 'linkedin.com/in/dardam'}</span>
            <span>•</span>
            <span>{profile?.github_url || 'github.com/darelllien'}</span>
          </div>
        </header>

        {/* Ringkasan Profesional */}
        {profile?.bio && (
          <section className="mt-4">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Professional Summary
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{profile.bio}</p>
          </section>
        )}

        {/* Pendidikan */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {profile?.university || 'Universitas Cakrawala'}
              </h3>
              <p className="text-xs text-slate-700">
                {profile?.degree || 'Bachelor of Science in Computer Science'} — GPA:{' '}
                <strong className="font-bold">{profile?.gpa || '3.88 / 4.00'}</strong>
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-600">
              {profile?.semester || '2024 – 2028'}
            </span>
          </div>
        </section>

        {/* Pengalaman Kerja */}
        {experiences.length > 0 && (
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Work Experience
            </h2>
            <div className="mt-2.5 space-y-3.5">
              {experiences.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {exp.role}{' '}
                        <span className="font-normal text-slate-600">
                          ({exp.employment_type})
                        </span>
                      </h3>
                      <p className="text-xs font-semibold text-slate-700">
                        {exp.company} • {exp.location}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      {exp.start_date} – {exp.end_date}
                    </span>
                  </div>

                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                    {(exp.highlights || []).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Proyek Software */}
        {projects.length > 0 && (
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Selected Software Projects
            </h2>
            <div className="mt-2.5 space-y-3">
              {projects.slice(0, 5).map((proj) => (
                <div key={proj.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-slate-900">
                      {proj.title}{' '}
                      <span className="font-normal text-slate-600">
                        | {(proj.tech_stack || []).join(', ')}
                      </span>
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-600">
                      {proj.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Skills */}
        {skills.length > 0 && (
          <section className="mt-5 break-inside-avoid">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Skills & Competencies
            </h2>
            <div className="mt-2 space-y-1 text-xs text-slate-700">
              {skillCategories.map((cat) => (
                <p key={cat}>
                  <strong className="font-bold text-slate-900">{cat}:</strong>{' '}
                  {skills
                    .filter((s) => s.category === cat)
                    .map((s) => s.name)
                    .join(', ')}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Achievements */}
        {achievements.length > 0 && (
          <section className="mt-5 break-inside-avoid">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Certifications & Achievements
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
              {achievements.map((ach) => (
                <li key={ach.id}>
                  <strong className="font-bold text-slate-900">{ach.title}</strong> —{' '}
                  {ach.issuer} ({ach.year})
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}