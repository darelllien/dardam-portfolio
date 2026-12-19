'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ChevronLeft, ChevronRight, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '@/types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  if (!project) return null;

  // Gabungkan cover_image dan gallery_images tanpa duplikat
  const allPhotos = Array.from(
    new Set([project.cover_image, ...(project.gallery_images || [])].filter(Boolean))
  );

  const handlePrev = () => {
    setActivePhotoIndex((prev) => (prev === 0 ? allPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) => (prev === allPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 24, stiffness: 260 }}
          className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          {/* Tombol Tutup */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute right-5 top-5 rounded-full border border-slate-200 bg-white/80 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Header Modal */}
          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-800">
                {project.category}
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
                {project.period}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-600">{project.subtitle}</p>
          </div>

          {/* Galeri Foto Dokumentasi (Jika Ada) */}
          {allPhotos.length > 0 && (
            <div className="mt-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                <img
                  src={allPhotos[activePhotoIndex]}
                  alt={`${project.title} dokumentasi ${activePhotoIndex + 1}`}
                  className="h-full w-full object-cover"
                />

                {allPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-slate-800 shadow-md backdrop-blur-sm transition hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-slate-800 shadow-md backdrop-blur-sm transition hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-3 right-3 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white">
                      {activePhotoIndex + 1} / {allPhotos.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {allPhotos.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {allPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                        idx === activePhotoIndex
                          ? 'border-sky-600 ring-2 ring-sky-400/40'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={photo} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Deskripsi */}
          <div className="mt-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Overview
            </h4>
            <p className="mt-2 leading-relaxed text-slate-700">{project.description}</p>
          </div>

          {/* Highlights / Fitur Utama */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Key Implementations
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-6">
            <h4 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-slate-500">
              <Layers className="h-4 w-4" /> Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.tech_stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="rounded-xl border border-sky-200 bg-sky-50/90 px-3 py-1 text-xs font-semibold text-sky-900"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          {(project.live_url || project.github_url) && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-sky-700"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <GithubIcon className="h-4 w-4" /> Source Code
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}