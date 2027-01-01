'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Sparkles,
  ArrowUpRight,
  Lock,
  Cpu,
  Code2,
  Image as ImageIcon,
  Building2,
  Calendar,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileDown,
  Wrench,
  Layers,
  Database,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import ChibiDevCharacter from '@/components/character/ChibiDevCharacter';
import ProjectModal from '@/components/ui/ProjectModal';
import ContactFormCard from '@/components/ui/ContactFormCard';
import type { Profile, Experience, Project, Skill, Achievement } from '@/types/portfolio';

interface PortfolioClientViewProps {
  profile: Profile | null;
  experiences: Experience[];
  projects: Project[];
  skills: Skill[];
  achievements: Achievement[];
}

export default function PortfolioClientView({
  profile,
  experiences,
  projects,
  skills,
  achievements,
}: PortfolioClientViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [activeExpPhotoIdx, setActiveExpPhotoIdx] = useState<number>(0);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const skillCategories = Array.from(new Set(skills.map((s) => s.category)));

  const openExperienceModal = (exp: Experience) => {
    setSelectedExperience(exp);
    setActiveExpPhotoIdx(0);
  };

  const getEmploymentBadgeStyle = (type: string) => {
    const lower = (type || '').toLowerCase();
    if (lower.includes('full')) {
      return 'bg-amber-100 text-amber-900 border-amber-200';
    }
    if (lower.includes('intern')) {
      return 'bg-sky-100 text-sky-900 border-sky-200';
    }
    if (lower.includes('freelance')) {
      return 'bg-emerald-100 text-emerald-900 border-emerald-200';
    }
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  const getSkillCategoryMeta = (category: string) => {
    const lower = (category || '').toLowerCase();
    if (lower.includes('frontend') || lower.includes('mobile')) {
      return {
        icon: Code2,
        badgeBg: 'bg-sky-100 text-sky-700',
        pillHover: 'hover:border-sky-300 hover:bg-sky-50/90 hover:text-sky-800',
      };
    }
    if (lower.includes('backend') || lower.includes('database')) {
      return {
        icon: Database,
        badgeBg: 'bg-indigo-100 text-indigo-700',
        pillHover: 'hover:border-indigo-300 hover:bg-indigo-50/90 hover:text-indigo-800',
      };
    }
    if (lower.includes('hardware') || lower.includes('tool')) {
      return {
        icon: Cpu,
        badgeBg: 'bg-amber-100 text-amber-800',
        pillHover: 'hover:border-amber-300 hover:bg-amber-50/90 hover:text-amber-900',
      };
    }
    return {
      icon: Sparkles,
      badgeBg: 'bg-emerald-100 text-emerald-700',
      pillHover: 'hover:border-emerald-300 hover:bg-emerald-50/90 hover:text-emerald-800',
    };
  };

  return (
    <div className="relative min-h-screen text-slate-900">
      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-40 mx-auto max-w-5xl px-4">
        <nav className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/70 px-5 py-3 shadow-lg backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-600 text-sm font-extrabold text-white shadow-sm">
              DD
            </span>
            <span className="tracking-tight">
              {profile?.full_name || 'Darell Damiri'}
            </span>
          </a>

          <div className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
            <a href="#about" className="transition hover:text-sky-600">
              About
            </a>
            <a href="#experience" className="transition hover:text-sky-600">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-sky-600">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-sky-600">
              Skills
            </a>
            <a href="#contact" className="transition hover:text-sky-600">
              Contact
            </a>
          </div>

          <Link
            href="/admin"
            title="Admin Dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-sky-600 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl space-y-24 px-4 pb-24 pt-12 sm:pt-16">
        {/* 1. HERO SECTION */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/65 bg-white/70 p-7 shadow-xl backdrop-blur-xl sm:p-10 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/90 px-3.5 py-1 text-xs font-bold text-sky-800">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>Open for Software Engineering &amp; Frontend Opportunities</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {profile?.full_name || 'Darell Damiri'}
            </h1>

            <p className="mt-3 text-base font-semibold text-sky-700 sm:text-lg">
              {profile?.headline ||
                'Frontend Developer | Software Engineering & Hardware Systems Enthusiast'}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {profile?.bio}
            </p>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-sm">
                <div className="text-xl font-extrabold text-sky-700 sm:text-2xl">
                  {profile?.gpa?.split('/')[0]?.trim() || '3.88'}
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  Cumulative GPA
                </div>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-sm">
                <div className="text-xl font-extrabold text-sky-700 sm:text-2xl">
                  {experiences.length}
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  Work &amp; Internships
                </div>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-sm">
                <div className="text-xl font-extrabold text-sky-700 sm:text-2xl">
                  {projects.length}+
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  Software Projects
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:bg-sky-700"
              >
                <Code2 className="h-4 w-4" /> Explore Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/80 bg-white/85 px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                Contact Me
              </a>
              {profile?.cv_url ? (
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50/95 px-5 py-3 text-sm font-bold text-amber-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-100"
                >
                  <FileDown className="h-4 w-4 text-amber-700" /> Download CV
                </a>
              ) : (
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50/95 px-5 py-3 text-sm font-bold text-amber-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-100"
                >
                  <FileDown className="h-4 w-4 text-amber-700" /> Download CV
                </Link>
              )}
            </div>
          </motion.div>

          {/* Karakter Chibi IT Islami Interaktif */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex justify-center lg:col-span-5"
          >
            <ChibiDevCharacter />
          </motion.div>
        </section>

        {/* 2. ABOUT & EDUCATION SECTION */}
        <section id="about" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/65 bg-white/75 p-7 shadow-xl backdrop-blur-xl sm:p-9"
          >
            <div className="flex items-center gap-2.5 text-sky-700">
              <GraduationCap className="h-6 w-6" />
              <h2 className="text-2xl font-extrabold text-slate-900">
                Education &amp; Core Focus
              </h2>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                  {profile?.semester || 'Currently Semester 5 (2024–2028)'}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {profile?.university || 'Cakrawala University'}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {profile?.degree ||
                    'Bachelor of Science in Computer Science (Ilmu Komputer)'}
                </p>
                <p className="mt-2 text-sm font-bold text-emerald-700">
                  Cumulative GPA: {profile?.gpa || '3.88 / 4.00'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  <Cpu className="h-3.5 w-3.5" /> Hardware × Software Bridge
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Multidisciplinary Engineering Mindset
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  Combining hands-on precision electronics assembly and electrical system
                  testing at PT Indonesia Epson Industry with modern web &amp; mobile
                  architecture (React, Next.js, Astro, Flutter).
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. WORK EXPERIENCES SECTION */}
        <section id="experience" className="scroll-mt-24">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex w-fit items-center gap-2.5 rounded-2xl border border-white/60 bg-white/75 px-5 py-3.5 shadow-md backdrop-blur-md">
              <Briefcase className="h-5 w-5 text-amber-600" />
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Work Experiences
              </h2>
            </div>

            <span className="rounded-full border border-white/70 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-md">
              Click any role to view full responsibilities &amp; gallery
            </span>
          </div>

          <div className="relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-2.5 top-5 w-0.5 rounded-full bg-gradient-to-b from-amber-400 via-white/80 to-white/30 sm:left-4"
            />

            <div className="space-y-4">
              {experiences.map((exp, idx) => {
                const isCurrent = (exp.end_date || '').toLowerCase().includes('present');
                const photos = exp.photos || [];
                const firstHighlight =
                  exp.highlights && exp.highlights.length > 0 ? exp.highlights[0] : '';

                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="group relative"
                  >
                    <span
                      className={
                        'absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white/85 transition-transform duration-300 group-hover:scale-125 sm:-left-[30px] ' +
                        (isCurrent ? 'bg-emerald-500' : 'bg-sky-600')
                      }
                    >
                      {isCurrent && (
                        <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                      )}
                    </span>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => openExperienceModal(exp)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openExperienceModal(exp);
                        }
                      }}
                      className="cursor-pointer rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-white/95 hover:shadow-xl sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                'rounded-full border px-2.5 py-0.5 text-[11px] font-bold ' +
                                getEmploymentBadgeStyle(exp.employment_type)
                              }
                            >
                              {exp.employment_type}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100/90 px-3 py-0.5 text-xs font-semibold text-slate-600">
                              <Calendar className="h-3 w-3 text-sky-600" />
                              {exp.start_date} — {exp.end_date}
                            </span>
                          </div>

                          <h3 className="text-base font-extrabold text-slate-900 transition-colors group-hover:text-sky-700 sm:text-lg">
                            {exp.role}
                          </h3>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600">
                            <span className="inline-flex items-center gap-1 text-sky-700">
                              <Building2 className="h-3.5 w-3.5" />
                              {exp.company}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-slate-400" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                          {photos.length > 0 && (
                            <div className="flex items-center -space-x-2">
                              {photos.slice(0, 2).map((url, pIdx) => (
                                <img
                                  key={pIdx}
                                  src={url}
                                  alt={exp.company}
                                  className="h-11 w-11 rounded-xl border-2 border-white object-cover shadow-sm"
                                />
                              ))}
                              {photos.length > 2 && (
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-slate-800 text-[11px] font-bold text-white shadow-sm">
                                  +{photos.length - 2}
                                </span>
                              )}
                            </div>
                          )}

                          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                            <span>View Role</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>

                      {firstHighlight && (
                        <p className="mt-3 line-clamp-1 border-t border-slate-200/70 pt-3 text-xs text-slate-600">
                          {firstHighlight}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. SOFTWARE DEVELOPMENT PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex w-fit items-center gap-2.5 rounded-2xl border border-white/60 bg-white/75 px-5 py-3.5 shadow-md backdrop-blur-md">
              <FolderGit2 className="h-5 w-5 text-sky-600" />
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Software Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    'rounded-xl px-3.5 py-1.5 text-xs font-bold transition ' +
                    (selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'border border-white/70 bg-white/75 text-slate-700 backdrop-blur-md hover:bg-white')
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-xl backdrop-blur-xl transition hover:-translate-y-1.5 hover:bg-white/95"
              >
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-sky-500/20 via-amber-400/20 to-rose-400/20">
                  {project.cover_image ? (
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Code2 className="h-10 w-10 text-sky-700/70" />
                      <span className="mt-2 text-xs font-bold text-slate-600">
                        {project.category} • {project.period}
                      </span>
                    </div>
                  )}

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur-sm">
                    {project.period}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-sky-700">
                        {project.category}
                      </span>
                      <h3 className="mt-0.5 text-xl font-extrabold text-slate-900 group-hover:text-sky-700">
                        {project.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-slate-100 p-2 text-slate-600 transition group-hover:bg-sky-600 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech_stack.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-lg bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 5. SKILLS & CERTIFICATIONS SECTION */}
        <section id="skills" className="scroll-mt-24">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex w-fit items-center gap-2.5 rounded-2xl border border-white/60 bg-white/75 px-5 py-3.5 shadow-md backdrop-blur-md">
              <Wrench className="h-5 w-5 text-sky-600" />
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Skills &amp; Certifications
              </h2>
            </div>

            <span className="rounded-full border border-white/70 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-md">
              Core tech stack &amp; verified credentials
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Technical & Soft Skills */}
            <div className="rounded-3xl border border-white/65 bg-white/80 p-7 shadow-xl backdrop-blur-xl lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-sky-600" />
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Technical &amp; Soft Skills
                  </h3>
                </div>
                <span className="rounded-full bg-slate-100/90 px-3 py-1 text-[11px] font-bold text-slate-600">
                  {skills.length} Competencies
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {skillCategories.map((cat) => {
                  const categorySkills = skills.filter((s) => s.category === cat);
                  const meta = getSkillCategoryMeta(cat);
                  const CategoryIcon = meta.icon;

                  return (
                    <div
                      key={cat}
                      className="rounded-2xl border border-white/85 bg-white/75 p-4 shadow-sm transition hover:bg-white/95"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={
                              'flex h-7 w-7 items-center justify-center rounded-lg ' +
                              meta.badgeBg
                            }
                          >
                            <CategoryIcon className="h-3.5 w-3.5" />
                          </span>
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                            {cat}
                          </h4>
                        </div>

                        <span className="text-[11px] font-semibold text-slate-400">
                          {categorySkills.length} items
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {categorySkills.map((skill) => (
                          <span
                            key={skill.id}
                            className={
                              'rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition duration-200 hover:-translate-y-0.5 ' +
                              meta.pillHover
                            }
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div className="rounded-3xl border border-white/65 bg-white/80 p-7 shadow-xl backdrop-blur-xl lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Achievements &amp; Certifications
                  </h3>
                </div>
                <span className="rounded-full bg-amber-100/80 px-3 py-1 text-[11px] font-bold text-amber-900">
                  {achievements.length} Records
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {achievements.map((item) => {
                  const hasCertPhoto = Boolean(item.certificate_image);
                  return (
                    <div
                      key={item.id}
                      role={hasCertPhoto ? 'button' : undefined}
                      tabIndex={hasCertPhoto ? 0 : undefined}
                      onClick={() => {
                        if (hasCertPhoto) setSelectedAchievement(item);
                      }}
                      onKeyDown={(e) => {
                        if (hasCertPhoto && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          setSelectedAchievement(item);
                        }
                      }}
                      className={
                        'group rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm transition ' +
                        (hasCertPhoto
                          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white hover:shadow-md'
                          : '')
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                          {item.type}
                        </span>
                        <div className="flex items-center gap-2">
                          {hasCertPhoto && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700 group-hover:bg-sky-600 group-hover:text-white">
                              <Eye className="h-3 w-3" /> View Certificate
                            </span>
                          )}
                          <span className="text-xs font-bold text-slate-500">
                            {item.year}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700">
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-xs font-medium text-slate-600">
                            {item.issuer}
                          </p>
                        </div>

                        {item.certificate_image && (
                          <img
                            src={item.certificate_image}
                            alt={item.title}
                            className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm transition group-hover:scale-105"
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT & TWILIGHT FOOTER SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl border border-white/50 bg-slate-900/75 p-8 text-white shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="max-w-2xl">
              <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                Let&apos;s Connect
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Ready to build impactful software &amp; hardware solutions together.
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Feel free to reach out for software engineering roles, frontend
                development collaborations, or technical discussions.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={'mailto:' + (profile?.email || 'darelldamiri04@gmail.com')}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/20"
              >
                <Mail className="h-5 w-5 text-amber-300" />
                <div className="overflow-hidden">
                  <div className="text-[11px] text-slate-300">Email</div>
                  <div className="truncate text-xs font-bold">
                    {profile?.email || 'darelldamiri04@gmail.com'}
                  </div>
                </div>
              </a>

              <a
                href={profile?.linkedin_url || 'https://linkedin.com/in/dardam/'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/20"
              >
                <LinkedinIcon className="h-5 w-5 text-sky-300" />
                <div>
                  <div className="text-[11px] text-slate-300">LinkedIn</div>
                  <div className="text-xs font-bold">linkedin.com/in/dardam</div>
                </div>
              </a>

              <a
                href={profile?.github_url || 'https://github.com/darelllien'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/20"
              >
                <GithubIcon className="h-5 w-5 text-white" />
                <div>
                  <div className="text-[11px] text-slate-300">GitHub</div>
                  <div className="text-xs font-bold">github.com/darelllien</div>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                <MapPin className="h-5 w-5 text-rose-300" />
                <div>
                  <div className="text-[11px] text-slate-300">Location &amp; Phone</div>
                  <div className="text-xs font-bold">
                    {profile?.location || 'Cikarang Pusat, IDN'}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-300">
                    <Phone className="h-3 w-3" />
                    {profile?.phone || '+62 813-1158-2032'}
                  </div>
                </div>
              </div>
            </div>
            <ContactFormCard />

            <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} {profile?.full_name || 'Darell Damiri'}. Let’s establish a professional partnership.
            </div>
          </div>
        </section>
      </main>

      {/* Modal Detail & Galeri Foto Proyek */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Modal Detail Pengalaman Kerja (Career Dossier Style) */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExperience(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-amber-50/70 via-white to-sky-50/70 px-6 py-5 backdrop-blur-md">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={
                        'rounded-full border px-2.5 py-0.5 text-[11px] font-bold ' +
                        getEmploymentBadgeStyle(selectedExperience.employment_type)
                      }
                    >
                      {selectedExperience.employment_type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-sky-600" />
                      {selectedExperience.start_date} — {selectedExperience.end_date}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                    {selectedExperience.role}
                  </h3>

                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" />
                      {selectedExperience.company}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {selectedExperience.location}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedExperience(null)}
                  aria-label="Close experience details"
                  className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 p-6">
                {selectedExperience.photos && selectedExperience.photos.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        <ImageIcon className="h-3.5 w-3.5 text-amber-600" />
                        Activity Documentation ({activeExpPhotoIdx + 1}/
                        {selectedExperience.photos.length})
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
                      <img
                        src={selectedExperience.photos[activeExpPhotoIdx]}
                        alt={selectedExperience.company + ' documentation'}
                        className="mx-auto max-h-80 w-full object-contain"
                      />

                      {selectedExperience.photos.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveExpPhotoIdx((prev) =>
                                prev === 0
                                  ? selectedExperience.photos!.length - 1
                                  : prev - 1
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-800 shadow-md transition hover:bg-white"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveExpPhotoIdx((prev) =>
                                prev === selectedExperience.photos!.length - 1
                                  ? 0
                                  : prev + 1
                              )
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-800 shadow-md transition hover:bg-white"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    {selectedExperience.photos.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {selectedExperience.photos.map((url, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveExpPhotoIdx(idx)}
                            className={
                              'h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition ' +
                              (idx === activeExpPhotoIdx
                                ? 'border-sky-600 ring-2 ring-sky-200'
                                : 'border-transparent opacity-60 hover:opacity-100')
                            }
                          >
                            <img src={url} alt="" className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h4 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Key Responsibilities &amp; Contributions
                  </h4>
                  <ul className="space-y-3">
                    {(selectedExperience.highlights || []).map((point, index) => {
                      const colonIndex = point.indexOf(':');
                      const hasPrefix = colonIndex > 0 && colonIndex < 55;
                      const titlePart = hasPrefix ? point.slice(0, colonIndex + 1) : '';
                      const descPart = hasPrefix ? point.slice(colonIndex + 1) : point;

                      return (
                        <li
                          key={index}
                          className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                          <span>
                            {hasPrefix && (
                              <strong className="font-bold text-slate-900">
                                {titlePart}
                              </strong>
                            )}
                            {descPart}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Preview Foto Sertifikat / Penghargaan */}
      <AnimatePresence>
        {selectedAchievement && selectedAchievement.certificate_image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div>
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    {selectedAchievement.type} • {selectedAchievement.year}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900">
                    {selectedAchievement.title}
                  </h3>
                  <p className="text-xs text-slate-500">{selectedAchievement.issuer}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAchievement(null)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="bg-slate-950 p-4">
                <img
                  src={selectedAchievement.certificate_image}
                  alt={selectedAchievement.title}
                  className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}