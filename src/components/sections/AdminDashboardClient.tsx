'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LogOut,
  Plus,
  Trash2,
  Save,
  Upload,
  Briefcase,
  FolderGit2,
  User,
  Wrench,
  Award,
  Inbox,
  Mail,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Image as ImageIcon,
  Pencil,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type {
  Profile,
  Experience,
  Project,
  Skill,
  Achievement,
  ContactMessage,
} from '@/types/portfolio';

interface AdminDashboardClientProps {
  initialProfile: Profile | null;
  initialExperiences: Experience[];
  initialProjects: Project[];
  initialSkills: Skill[];
  initialAchievements: Achievement[];
  initialMessages: ContactMessage[];
}

type TabKey =
  | 'profile'
  | 'experiences'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'inbox';

function buildStorageFilePath(folder: string, fileName: string): string {
  const ext = fileName.split('.').pop() || 'jpg';
  const uniqueId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : String(Date.now()) + '-' + Math.random().toString(36).slice(2);
  return folder + '/' + uniqueId + '.' + ext;
}

function extractStoragePathFromUrl(publicUrl: string): string | null {
  const marker = '/portfolio-media/';
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(publicUrl.slice(idx + marker.length));
}

export default function AdminDashboardClient({
  initialProfile,
  initialExperiences,
  initialProjects,
  initialSkills,
  initialAchievements,
  initialMessages,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const supabase = createClient();

  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState<Profile>(
    initialProfile || {
      id: '',
      full_name: 'Darell Damiri',
      headline: '',
      bio: '',
      location: '',
      phone: '',
      email: '',
      linkedin_url: '',
      github_url: '',
      university: '',
      degree: '',
      semester: '',
      gpa: '',
      cv_url: '',
    }
  );
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages || []);

  // State Form Tambah Baru
  const [newExp, setNewExp] = useState({
    company: '',
    role: '',
    employment_type: 'Full-time',
    location: '',
    start_date: '',
    end_date: 'Present',
    highlightsText: '',
    photos: [] as string[],
  });

  const [newProj, setNewProj] = useState({
    title: '',
    subtitle: '',
    category: 'Fullstack Web',
    period: '',
    description: '',
    highlightsText: '',
    techText: '',
    cover_image: '',
    gallery_images: [] as string[],
    live_url: '',
    github_url: '',
  });

  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend & Mobile' });
  const [newAch, setNewAch] = useState({
    title: '',
    issuer: '',
    year: '2026',
    type: 'Certification' as 'Achievement' | 'Certification',
    certificate_image: '',
  });

  // State In-Place Edit
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [editExpForm, setEditExpForm] = useState({
    company: '',
    role: '',
    employment_type: 'Full-time',
    location: '',
    start_date: '',
    end_date: '',
    highlightsText: '',
  });

  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [editProjForm, setEditProjForm] = useState({
    title: '',
    subtitle: '',
    category: 'Fullstack Web',
    period: '',
    description: '',
    highlightsText: '',
    techText: '',
    live_url: '',
    github_url: '',
  });

  const [editingAchId, setEditingAchId] = useState<string | null>(null);
  const [editAchForm, setEditAchForm] = useState({
    title: '',
    issuer: '',
    year: '',
    type: 'Certification' as 'Achievement' | 'Certification',
  });

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const notify = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 5000);
  };

  const uploadFilesToStorage = async (files: FileList | null, folder: string) => {
    if (!files || files.length === 0) return [];
    setUploading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const filePath = buildStorageFilePath(folder, file.name);

      const { error } = await supabase.storage
        .from('portfolio-media')
        .upload(filePath, file, { upsert: false });

      if (error) {
        console.error('Upload error:', error);
        notify('Gagal upload ' + file.name + ': ' + error.message, 'error');
      } else {
        const { data } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);
        uploadedUrls.push(data.publicUrl);
      }
    }

    setUploading(false);
    return uploadedUrls;
  };

  const removeFileFromStorageIfManaged = async (url: string) => {
    const storagePath = extractStoragePathFromUrl(url);
    if (storagePath) {
      await supabase.storage.from('portfolio-media').remove([storagePath]);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  // --- PROFILE ---
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      full_name: profile.full_name,
      headline: profile.headline,
      bio: profile.bio,
      location: profile.location,
      phone: profile.phone,
      email: profile.email,
      linkedin_url: profile.linkedin_url,
      github_url: profile.github_url,
      university: profile.university,
      degree: profile.degree,
      semester: profile.semester,
      gpa: profile.gpa,
      cv_url: profile.cv_url || null,
      updated_at: new Date().toISOString(),
    };

    if (profile.id) {
      const { data, error } = await supabase
        .from('profile')
        .update(payload)
        .eq('id', profile.id)
        .select();

      setSaving(false);

      if (error) {
        notify('Gagal menyimpan profil: ' + error.message, 'error');
        return;
      }
      if (!data || data.length === 0) {
        notify('Perubahan ditolak database (0 baris terupdate).', 'error');
        return;
      }

      setProfile(data[0] as Profile);
      notify('Profil berhasil diperbarui!');
      router.refresh();
    } else {
      const { data, error } = await supabase
        .from('profile')
        .insert(payload)
        .select()
        .single();

      setSaving(false);

      if (error) {
        notify('Gagal membuat profil: ' + error.message, 'error');
        return;
      }
      if (data) {
        setProfile(data as Profile);
        notify('Profil berhasil disimpan!');
        router.refresh();
      }
    }
  };

  // --- EXPERIENCES ---
  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = newExp.highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const { data, error } = await supabase
      .from('experiences')
      .insert({
        company: newExp.company,
        role: newExp.role,
        employment_type: newExp.employment_type,
        location: newExp.location,
        start_date: newExp.start_date,
        end_date: newExp.end_date,
        highlights,
        photos: newExp.photos,
        sort_order: 0,
      })
      .select()
      .single();

    if (error) {
      notify('Gagal menambah pengalaman: ' + error.message, 'error');
      return;
    }

    if (data) {
      setExperiences([data as Experience, ...experiences]);
      setNewExp({
        company: '',
        role: '',
        employment_type: 'Full-time',
        location: '',
        start_date: '',
        end_date: 'Present',
        highlightsText: '',
        photos: [],
      });
      notify('Pengalaman kerja baru berhasil ditambahkan!');
      router.refresh();
    }
  };

  const startEditExperience = (exp: Experience) => {
    setEditingExpId(exp.id);
    setEditExpForm({
      company: exp.company,
      role: exp.role,
      employment_type: exp.employment_type,
      location: exp.location,
      start_date: exp.start_date,
      end_date: exp.end_date,
      highlightsText: (exp.highlights || []).join('\n'),
    });
  };

  const handleUpdateExperience = async (expId: string) => {
    setSaving(true);
    const highlights = editExpForm.highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      company: editExpForm.company,
      role: editExpForm.role,
      employment_type: editExpForm.employment_type,
      location: editExpForm.location,
      start_date: editExpForm.start_date,
      end_date: editExpForm.end_date,
      highlights,
    };

    const { data, error } = await supabase
      .from('experiences')
      .update(payload)
      .eq('id', expId)
      .select();

    setSaving(false);

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Perubahan ditolak database';
      notify('Gagal memperbarui pengalaman: ' + msg, 'error');
      return;
    }

    setExperiences(
      experiences.map((item) => (item.id === expId ? (data[0] as Experience) : item))
    );
    setEditingExpId(null);
    notify('Pengalaman kerja berhasil diperbarui!');
    router.refresh();
  };

  const handleUploadPhotoToExistingExp = async (exp: Experience, files: FileList | null) => {
    const urls = await uploadFilesToStorage(files, 'experiences');
    if (urls.length === 0) return;

    const updatedPhotos = [...(exp.photos || []), ...urls];
    const { data, error } = await supabase
      .from('experiences')
      .update({ photos: updatedPhotos })
      .eq('id', exp.id)
      .select();

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Akses ditolak';
      notify('Foto terupload, tapi gagal disimpan ke tabel: ' + msg, 'error');
      return;
    }

    setExperiences(
      experiences.map((item) =>
        item.id === exp.id ? { ...item, photos: updatedPhotos } : item
      )
    );
    notify(String(urls.length) + ' foto dokumentasi berhasil ditambahkan!');
    router.refresh();
  };

  const handleDeletePhotoFromExp = async (exp: Experience, photoUrlToRemove: string) => {
    if (!confirm('Hapus foto dokumentasi ini?')) return;

    const updatedPhotos = (exp.photos || []).filter((url) => url !== photoUrlToRemove);
    const { error } = await supabase
      .from('experiences')
      .update({ photos: updatedPhotos })
      .eq('id', exp.id);

    if (error) {
      notify('Gagal menghapus foto: ' + error.message, 'error');
      return;
    }

    await removeFileFromStorageIfManaged(photoUrlToRemove);
    setExperiences(
      experiences.map((item) =>
        item.id === exp.id ? { ...item, photos: updatedPhotos } : item
      )
    );
    notify('Foto dokumentasi dihapus.');
    router.refresh();
  };

  const handleDeleteExperience = async (id: string) => {
    if (!confirm('Hapus pengalaman kerja ini?')) return;
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) {
      notify('Gagal menghapus: ' + error.message, 'error');
      return;
    }
    if (editingExpId === id) setEditingExpId(null);
    setExperiences(experiences.filter((e) => e.id !== id));
    notify('Pengalaman berhasil dihapus.');
    router.refresh();
  };

  // --- PROJECTS ---
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = newProj.highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const tech_stack = newProj.techText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const { data, error } = await supabase
      .from('projects')
      .insert({
        title: newProj.title,
        subtitle: newProj.subtitle,
        category: newProj.category,
        period: newProj.period,
        description: newProj.description,
        highlights,
        tech_stack,
        cover_image: newProj.cover_image || newProj.gallery_images[0] || '',
        gallery_images: newProj.gallery_images,
        live_url: newProj.live_url || null,
        github_url: newProj.github_url || null,
        featured: true,
        sort_order: 0,
      })
      .select()
      .single();

    if (error) {
      notify('Gagal menambah proyek: ' + error.message, 'error');
      return;
    }

    if (data) {
      setProjects([data as Project, ...projects]);
      setNewProj({
        title: '',
        subtitle: '',
        category: 'Fullstack Web',
        period: '',
        description: '',
        highlightsText: '',
        techText: '',
        cover_image: '',
        gallery_images: [],
        live_url: '',
        github_url: '',
      });
      notify('Proyek baru berhasil diterbitkan!');
      router.refresh();
    }
  };

  const startEditProject = (proj: Project) => {
    setEditingProjId(proj.id);
    setEditProjForm({
      title: proj.title,
      subtitle: proj.subtitle,
      category: proj.category,
      period: proj.period,
      description: proj.description,
      highlightsText: (proj.highlights || []).join('\n'),
      techText: (proj.tech_stack || []).join(', '),
      live_url: proj.live_url || '',
      github_url: proj.github_url || '',
    });
  };

  const handleUpdateProject = async (projId: string) => {
    setSaving(true);
    const highlights = editProjForm.highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const tech_stack = editProjForm.techText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: editProjForm.title,
      subtitle: editProjForm.subtitle,
      category: editProjForm.category,
      period: editProjForm.period,
      description: editProjForm.description,
      highlights,
      tech_stack,
      live_url: editProjForm.live_url || null,
      github_url: editProjForm.github_url || null,
    };

    const { data, error } = await supabase
      .from('projects')
      .update(payload)
      .eq('id', projId)
      .select();

    setSaving(false);

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Perubahan ditolak database';
      notify('Gagal memperbarui proyek: ' + msg, 'error');
      return;
    }

    setProjects(projects.map((p) => (p.id === projId ? (data[0] as Project) : p)));
    setEditingProjId(null);
    notify('Detail proyek berhasil diperbarui!');
    router.refresh();
  };

  const handleUploadPhotoToExistingProject = async (
    proj: Project,
    files: FileList | null
  ) => {
    const urls = await uploadFilesToStorage(files, 'projects');
    if (urls.length === 0) return;

    const updatedGallery = [...(proj.gallery_images || []), ...urls];
    const updatedCover = proj.cover_image || urls[0];

    const { data, error } = await supabase
      .from('projects')
      .update({ gallery_images: updatedGallery, cover_image: updatedCover })
      .eq('id', proj.id)
      .select();

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Akses ditolak';
      notify('Foto terupload, tapi gagal disimpan ke proyek: ' + msg, 'error');
      return;
    }

    setProjects(
      projects.map((p) =>
        p.id === proj.id
          ? { ...p, gallery_images: updatedGallery, cover_image: updatedCover }
          : p
      )
    );
    notify(String(urls.length) + ' foto proyek berhasil diupload!');
    router.refresh();
  };

  const handleDeletePhotoFromProject = async (proj: Project, photoUrlToRemove: string) => {
    if (!confirm('Hapus foto proyek ini?')) return;

    const updatedGallery = (proj.gallery_images || []).filter(
      (url) => url !== photoUrlToRemove
    );
    const updatedCover =
      proj.cover_image === photoUrlToRemove ? updatedGallery[0] || '' : proj.cover_image;

    const { error } = await supabase
      .from('projects')
      .update({ gallery_images: updatedGallery, cover_image: updatedCover })
      .eq('id', proj.id);

    if (error) {
      notify('Gagal menghapus foto proyek: ' + error.message, 'error');
      return;
    }

    await removeFileFromStorageIfManaged(photoUrlToRemove);
    setProjects(
      projects.map((p) =>
        p.id === proj.id
          ? { ...p, gallery_images: updatedGallery, cover_image: updatedCover }
          : p
      )
    );
    notify('Foto proyek dihapus.');
    router.refresh();
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Hapus proyek ini secara permanen?')) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      notify('Gagal menghapus proyek: ' + error.message, 'error');
      return;
    }
    if (editingProjId === id) setEditingProjId(null);
    setProjects(projects.filter((p) => p.id !== id));
    notify('Proyek dihapus.');
    router.refresh();
  };

  // --- SKILLS ---
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('skills')
      .insert({
        name: newSkill.name,
        category: newSkill.category,
        sort_order: skills.length + 1,
      })
      .select()
      .single();

    if (error) {
      notify('Gagal menambah skill: ' + error.message, 'error');
      return;
    }
    if (data) {
      setSkills([...skills, data as Skill]);
      setNewSkill({ ...newSkill, name: '' });
      notify('Skill ditambahkan!');
      router.refresh();
    }
  };

  const handleDeleteSkill = async (id: string) => {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) {
      notify('Gagal menghapus skill: ' + error.message, 'error');
      return;
    }
    setSkills(skills.filter((s) => s.id !== id));
    router.refresh();
  };

  // --- ACHIEVEMENTS & CERTIFICATIONS ---
  const handleAddAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('achievements')
      .insert({
        title: newAch.title,
        issuer: newAch.issuer,
        year: newAch.year,
        type: newAch.type,
        certificate_image: newAch.certificate_image || null,
      })
      .select()
      .single();

    if (error) {
      notify('Gagal menambah sertifikat: ' + error.message, 'error');
      return;
    }
    if (data) {
      setAchievements([data as Achievement, ...achievements]);
      setNewAch({
        title: '',
        issuer: '',
        year: '2026',
        type: 'Certification',
        certificate_image: '',
      });
      notify('Sertifikat / Pencapaian ditambahkan!');
      router.refresh();
    }
  };

  const startEditAchievement = (ach: Achievement) => {
    setEditingAchId(ach.id);
    setEditAchForm({
      title: ach.title,
      issuer: ach.issuer,
      year: ach.year,
      type: ach.type,
    });
  };

  const handleUpdateAchievement = async (achId: string) => {
    setSaving(true);
    const payload = {
      title: editAchForm.title,
      issuer: editAchForm.issuer,
      year: editAchForm.year,
      type: editAchForm.type,
    };

    const { data, error } = await supabase
      .from('achievements')
      .update(payload)
      .eq('id', achId)
      .select();

    setSaving(false);

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Perubahan ditolak database';
      notify('Gagal memperbarui sertifikat: ' + msg, 'error');
      return;
    }

    setAchievements(
      achievements.map((item) => (item.id === achId ? (data[0] as Achievement) : item))
    );
    setEditingAchId(null);
    notify('Data sertifikat berhasil diperbarui!');
    router.refresh();
  };

  const handleUploadCertificatePhoto = async (
    ach: Achievement,
    files: FileList | null
  ) => {
    const urls = await uploadFilesToStorage(files, 'certificates');
    if (urls.length === 0) return;

    const newUrl = urls[0];
    const oldUrl = ach.certificate_image;

    const { data, error } = await supabase
      .from('achievements')
      .update({ certificate_image: newUrl })
      .eq('id', ach.id)
      .select();

    if (error || !data || data.length === 0) {
      const msg = error ? error.message : 'Akses ditolak';
      notify('Gagal menyimpan foto sertifikat: ' + msg, 'error');
      return;
    }

    if (oldUrl) {
      await removeFileFromStorageIfManaged(oldUrl);
    }

    setAchievements(
      achievements.map((item) =>
        item.id === ach.id ? { ...item, certificate_image: newUrl } : item
      )
    );
    notify('Foto sertifikat berhasil diperbarui!');
    router.refresh();
  };

  const handleDeleteCertificatePhoto = async (ach: Achievement) => {
    if (!ach.certificate_image) return;
    if (!confirm('Hapus foto sertifikat ini?')) return;

    const oldUrl = ach.certificate_image;
    const { error } = await supabase
      .from('achievements')
      .update({ certificate_image: null })
      .eq('id', ach.id);

    if (error) {
      notify('Gagal menghapus foto sertifikat: ' + error.message, 'error');
      return;
    }

    await removeFileFromStorageIfManaged(oldUrl);
    setAchievements(
      achievements.map((item) =>
        item.id === ach.id ? { ...item, certificate_image: null } : item
      )
    );
    notify('Foto sertifikat dihapus.');
    router.refresh();
  };

  const handleDeleteAchievement = async (ach: Achievement) => {
    if (!confirm('Hapus sertifikat / pencapaian ini?')) return;
    const { error } = await supabase.from('achievements').delete().eq('id', ach.id);
    if (error) {
      notify('Gagal menghapus: ' + error.message, 'error');
      return;
    }
    if (ach.certificate_image) {
      await removeFileFromStorageIfManaged(ach.certificate_image);
    }
    if (editingAchId === ach.id) setEditingAchId(null);
    setAchievements(achievements.filter((a) => a.id !== ach.id));
    notify('Item sertifikat dihapus.');
    router.refresh();
  };

  // --- INBOX MESSAGES ---
  const handleMarkMessageRead = async (msgId: string) => {
    const { error } = await supabase
      .from('contact_messages')
      .update({ is_read: true })
      .eq('id', msgId);

    if (error) {
      notify('Gagal memperbarui status pesan: ' + error.message, 'error');
      return;
    }

    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, is_read: true } : m))
    );
    notify('Pesan ditandai sudah dibaca.');
    router.refresh();
  };

  const handleDeleteMessage = async (msgId: string) => {
    if (!confirm('Hapus pesan ini secara permanen?')) return;
    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', msgId);

    if (error) {
      notify('Gagal menghapus pesan: ' + error.message, 'error');
      return;
    }

    setMessages((prev) => prev.filter((m) => m.id !== msgId));
    notify('Pesan dihapus dari Inbox.');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">
              Portfolio Content Manager
            </h1>
            <p className="text-xs text-slate-500">
              Update CV, pengalaman, proyek, sertifikat, inbox &amp; kelola foto langsung
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div
          className={
            'fixed bottom-6 right-6 z-50 flex max-w-md items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-bold text-white shadow-2xl ' +
            (toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600')
          }
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-5 w-5 shrink-0" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {uploading && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-xl">
          <Loader2 className="h-4 w-4 animate-spin" /> Mengupload file ke cloud...
        </div>
      )}

      <main className="mx-auto mt-8 max-w-6xl px-4">
        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          {[
            { key: 'profile', label: 'Profile & Education', icon: User },
            { key: 'experiences', label: 'Work Experiences', icon: Briefcase },
            { key: 'projects', label: 'Projects & Photos', icon: FolderGit2 },
            { key: 'skills', label: 'Skills', icon: Wrench },
            { key: 'achievements', label: 'Certifications', icon: Award },
            { key: 'inbox', label: 'Inbox', icon: Inbox, badge: unreadCount },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={
                  'flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ' +
                  (activeTab === tab.key
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100')
                }
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span
                    className={
                      'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ' +
                      (activeTab === tab.key
                        ? 'bg-white text-sky-700'
                        : 'bg-rose-500 text-white')
                    }
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB: PROFILE & EDUCATION */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 max-w-3xl space-y-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Edit Profil Utama &amp; Akademik
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">Nama Lengkap</label>
                <input
                  value={profile.full_name}
                  onChange={(e) =>
                    setProfile({ ...profile, full_name: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Lokasi</label>
                <input
                  value={profile.location}
                  onChange={(e) =>
                    setProfile({ ...profile, location: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">Headline</label>
              <input
                value={profile.headline}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">Bio Ringkas</label>
              <textarea
                rows={4}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 p-3.5 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">
                  Status Semester
                </label>
                <input
                  value={profile.semester}
                  onChange={(e) =>
                    setProfile({ ...profile, semester: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">IPK / GPA</label>
                <input
                  value={profile.gpa}
                  onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            {/* Upload / Ganti File CV PDF Resmi */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <label className="block text-xs font-extrabold text-slate-700">
                File CV PDF Resmi (Opsional — untuk tombol Download CV)
              </label>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Jika kosong, pengunjung tetap bisa mencetak CV otomatis lewat halaman /cv.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-100">
                  <Upload className="h-3.5 w-3.5 text-sky-600" />
                  <span>{profile.cv_url ? 'Ganti File CV PDF' : 'Upload CV PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={async (e) => {
                      const urls = await uploadFilesToStorage(e.target.files, 'cv');
                      if (urls.length > 0) {
                        if (profile.cv_url) {
                          await removeFileFromStorageIfManaged(profile.cv_url);
                        }
                        setProfile({ ...profile, cv_url: urls[0] });
                        notify('File CV PDF siap! Klik Simpan Perubahan Profil.');
                      }
                    }}
                  />
                </label>

                {profile.cv_url && (
                  <>
                    <a
                      href={profile.cv_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Lihat PDF Terpasang
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        if (profile.cv_url) {
                          await removeFileFromStorageIfManaged(profile.cv_url);
                        }
                        setProfile({ ...profile, cv_url: null });
                        notify('File CV dihapus. Klik Simpan Perubahan Profil.');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100"
                    >
                      <X className="h-3.5 w-3.5" /> Hapus CV
                    </button>
                  </>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Menyimpan...' : 'Simpan Perubahan Profil'}
            </button>
          </form>
        )}

        {/* TAB: WORK EXPERIENCES */}
        {activeTab === 'experiences' && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddExperience}
              className="h-fit space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="text-base font-extrabold text-slate-900">
                + Tambah Pengalaman Kerja / Magang
              </h2>

              <input
                required
                placeholder="Nama Perusahaan"
                value={newExp.company}
                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <input
                required
                placeholder="Posisi / Role"
                value={newExp.role}
                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newExp.employment_type}
                  onChange={(e) =>
                    setNewExp({ ...newExp, employment_type: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>Full-time</option>
                  <option>Internship</option>
                  <option>Freelance</option>
                  <option>Contract</option>
                </select>
                <input
                  required
                  placeholder="Lokasi"
                  value={newExp.location}
                  onChange={(e) => setNewExp({ ...newExp, location: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Mulai (mis: Jan 2027)"
                  value={newExp.start_date}
                  onChange={(e) => setNewExp({ ...newExp, start_date: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Selesai (atau Present)"
                  value={newExp.end_date}
                  onChange={(e) => setNewExp({ ...newExp, end_date: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <textarea
                required
                rows={4}
                placeholder="Deskripsi pencapaian (pisahkan tiap poin dengan Enter)"
                value={newExp.highlightsText}
                onChange={(e) =>
                  setNewExp({ ...newExp, highlightsText: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm"
              />

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  Upload Foto Dokumentasi (Bisa pilih banyak foto sekaligus)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={async (e) => {
                    const urls = await uploadFilesToStorage(
                      e.target.files,
                      'experiences'
                    );
                    if (urls.length > 0) {
                      setNewExp({ ...newExp, photos: [...newExp.photos, ...urls] });
                      notify(String(urls.length) + ' foto siap disimpan!');
                    }
                  }}
                  className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-2 file:font-bold file:text-sky-700"
                />
                {newExp.photos.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {newExp.photos.map((url, idx) => (
                      <div key={idx} className="relative h-14 w-14">
                        <img
                          src={url}
                          alt="Preview"
                          className="h-full w-full rounded-lg border border-slate-200 object-cover"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            await removeFileFromStorageIfManaged(url);
                            setNewExp({
                              ...newExp,
                              photos: newExp.photos.filter((_, i) => i !== idx),
                            });
                          }}
                          title="Hapus foto ini"
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" /> Simpan Pengalaman
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {experiences.map((exp) => {
                const isEditing = editingExpId === exp.id;

                return (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                            Edit Pengalaman Kerja
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingExpId(null)}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Perusahaan
                            </label>
                            <input
                              value={editExpForm.company}
                              onChange={(e) =>
                                setEditExpForm({ ...editExpForm, company: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Posisi / Role
                            </label>
                            <input
                              value={editExpForm.role}
                              onChange={(e) =>
                                setEditExpForm({ ...editExpForm, role: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Tipe Kerja
                            </label>
                            <select
                              value={editExpForm.employment_type}
                              onChange={(e) =>
                                setEditExpForm({
                                  ...editExpForm,
                                  employment_type: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            >
                              <option>Full-time</option>
                              <option>Internship</option>
                              <option>Freelance</option>
                              <option>Contract</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Lokasi
                            </label>
                            <input
                              value={editExpForm.location}
                              onChange={(e) =>
                                setEditExpForm({
                                  ...editExpForm,
                                  location: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Mulai
                            </label>
                            <input
                              value={editExpForm.start_date}
                              onChange={(e) =>
                                setEditExpForm({
                                  ...editExpForm,
                                  start_date: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Selesai
                            </label>
                            <input
                              value={editExpForm.end_date}
                              onChange={(e) =>
                                setEditExpForm({
                                  ...editExpForm,
                                  end_date: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-500">
                            Poin Kontribusi (pisahkan dengan Enter)
                          </label>
                          <textarea
                            rows={5}
                            value={editExpForm.highlightsText}
                            onChange={(e) =>
                              setEditExpForm({
                                ...editExpForm,
                                highlightsText: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleUpdateExperience(exp.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-60"
                          >
                            <Save className="h-3.5 w-3.5" />
                            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingExpId(null)}
                            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-bold text-slate-900">{exp.role}</h3>
                              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                {exp.employment_type}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs font-semibold text-sky-700">
                              {exp.company} • {exp.location} • {exp.start_date} -{' '}
                              {exp.end_date}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEditExperience(exp)}
                              className="rounded-lg p-2 text-sky-600 hover:bg-sky-50"
                              title="Edit pengalaman"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteExperience(exp.id)}
                              className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                              title="Hapus pengalaman"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {exp.highlights && exp.highlights.length > 0 && (
                          <ul className="mt-2.5 space-y-1 text-xs text-slate-600">
                            {exp.highlights.slice(0, 2).map((h, i) => (
                              <li key={i} className="line-clamp-1">
                                - {h}
                              </li>
                            ))}
                            {exp.highlights.length > 2 && (
                              <li className="text-[11px] font-semibold text-slate-400">
                                +{exp.highlights.length - 2} poin lainnya...
                              </li>
                            )}
                          </ul>
                        )}

                        {exp.photos && exp.photos.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            {exp.photos.map((photoUrl, pIdx) => (
                              <div key={pIdx} className="group relative h-16 w-20">
                                <img
                                  src={photoUrl}
                                  alt={exp.company}
                                  className="h-full w-full rounded-xl border border-slate-200 object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleDeletePhotoFromExp(exp, photoUrl)}
                                  title="Hapus foto ini"
                                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow-md transition hover:scale-110 hover:bg-rose-700"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200">
                            <Upload className="h-3.5 w-3.5" /> + Upload Foto Dokumentasi
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUploadPhotoToExistingExp(exp, e.target.files)
                              }
                            />
                          </label>
                          <span className="text-xs text-slate-500">
                            {exp.photos?.length || 0} foto tersimpan
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddProject}
              className="h-fit space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="text-base font-extrabold text-slate-900">
                + Tambah Proyek Baru
              </h2>

              <input
                required
                placeholder="Judul Proyek"
                value={newProj.title}
                onChange={(e) => setNewProj({ ...newProj, title: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <input
                required
                placeholder="Subjudul singkat"
                value={newProj.subtitle}
                onChange={(e) => setNewProj({ ...newProj, subtitle: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newProj.category}
                  onChange={(e) => setNewProj({ ...newProj, category: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>Fullstack Web</option>
                  <option>Frontend Web</option>
                  <option>Mobile App</option>
                  <option>Database &amp; UI/UX</option>
                </select>
                <input
                  required
                  placeholder="Periode (mis: Semester 5)"
                  value={newProj.period}
                  onChange={(e) => setNewProj({ ...newProj, period: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <textarea
                required
                rows={3}
                placeholder="Deskripsi umum proyek"
                value={newProj.description}
                onChange={(e) =>
                  setNewProj({ ...newProj, description: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 p-3 text-sm"
              />

              <textarea
                rows={3}
                placeholder="Poin fitur utama (pisahkan dengan Enter)"
                value={newProj.highlightsText}
                onChange={(e) =>
                  setNewProj({ ...newProj, highlightsText: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 p-3 text-sm"
              />

              <input
                required
                placeholder="Tech Stack (pisahkan koma: Next.js, TypeScript, Supabase)"
                value={newProj.techText}
                onChange={(e) => setNewProj({ ...newProj, techText: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="URL Live Demo (opsional)"
                  value={newProj.live_url}
                  onChange={(e) => setNewProj({ ...newProj, live_url: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  placeholder="URL GitHub (opsional)"
                  value={newProj.github_url}
                  onChange={(e) =>
                    setNewProj({ ...newProj, github_url: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  Upload Screenshot / Dokumentasi Proyek (Bisa banyak foto)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={async (e) => {
                    const urls = await uploadFilesToStorage(e.target.files, 'projects');
                    if (urls.length > 0) {
                      setNewProj({
                        ...newProj,
                        cover_image: newProj.cover_image || urls[0] || '',
                        gallery_images: [...newProj.gallery_images, ...urls],
                      });
                      notify(String(urls.length) + ' foto proyek siap diterbitkan!');
                    }
                  }}
                  className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-2 file:font-bold file:text-sky-700"
                />
                {newProj.gallery_images.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {newProj.gallery_images.map((url, idx) => (
                      <div key={idx} className="relative h-14 w-14">
                        <img
                          src={url}
                          alt="Preview"
                          className="h-full w-full rounded-lg border border-slate-200 object-cover"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            await removeFileFromStorageIfManaged(url);
                            const nextImgs = newProj.gallery_images.filter(
                              (_, i) => i !== idx
                            );
                            setNewProj({
                              ...newProj,
                              cover_image: nextImgs[0] || '',
                              gallery_images: nextImgs,
                            });
                          }}
                          title="Hapus foto ini"
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" /> Terbitkan Proyek
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {projects.map((proj) => {
                const isEditing = editingProjId === proj.id;

                return (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                            Edit Detail Proyek
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingProjId(null)}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Judul Proyek
                            </label>
                            <input
                              value={editProjForm.title}
                              onChange={(e) =>
                                setEditProjForm({ ...editProjForm, title: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Subjudul
                            </label>
                            <input
                              value={editProjForm.subtitle}
                              onChange={(e) =>
                                setEditProjForm({
                                  ...editProjForm,
                                  subtitle: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Kategori
                            </label>
                            <select
                              value={editProjForm.category}
                              onChange={(e) =>
                                setEditProjForm({
                                  ...editProjForm,
                                  category: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            >
                              <option>Fullstack Web</option>
                              <option>Frontend Web</option>
                              <option>Mobile App</option>
                              <option>Database &amp; UI/UX</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Periode
                            </label>
                            <input
                              value={editProjForm.period}
                              onChange={(e) =>
                                setEditProjForm({
                                  ...editProjForm,
                                  period: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-500">
                            Deskripsi Umum
                          </label>
                          <textarea
                            rows={3}
                            value={editProjForm.description}
                            onChange={(e) =>
                              setEditProjForm({
                                ...editProjForm,
                                description: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-500">
                            Poin Fitur Utama (pisahkan dengan Enter)
                          </label>
                          <textarea
                            rows={4}
                            value={editProjForm.highlightsText}
                            onChange={(e) =>
                              setEditProjForm({
                                ...editProjForm,
                                highlightsText: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-500">
                            Tech Stack (pisahkan dengan koma)
                          </label>
                          <input
                            value={editProjForm.techText}
                            onChange={(e) =>
                              setEditProjForm({
                                ...editProjForm,
                                techText: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              URL Live Demo
                            </label>
                            <input
                              value={editProjForm.live_url}
                              onChange={(e) =>
                                setEditProjForm({
                                  ...editProjForm,
                                  live_url: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              URL GitHub
                            </label>
                            <input
                              value={editProjForm.github_url}
                              onChange={(e) =>
                                setEditProjForm({
                                  ...editProjForm,
                                  github_url: e.target.value,
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleUpdateProject(proj.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-60"
                          >
                            <Save className="h-3.5 w-3.5" />
                            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingProjId(null)}
                            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="rounded bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">
                              {proj.category} • {proj.period}
                            </span>
                            <h3 className="mt-1 font-bold text-slate-900">
                              {proj.title}
                            </h3>
                            <p className="text-xs text-slate-600">{proj.subtitle}</p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEditProject(proj)}
                              className="rounded-lg p-2 text-sky-600 hover:bg-sky-50"
                              title="Edit proyek"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(proj.id)}
                              className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                              title="Hapus proyek"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {proj.gallery_images && proj.gallery_images.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            {proj.gallery_images.map((photoUrl, gIdx) => (
                              <div key={gIdx} className="group relative h-16 w-20">
                                <img
                                  src={photoUrl}
                                  alt={proj.title}
                                  className="h-full w-full rounded-xl border border-slate-200 object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeletePhotoFromProject(proj, photoUrl)
                                  }
                                  title="Hapus foto ini"
                                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow-md transition hover:scale-110 hover:bg-rose-700"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200">
                            <Upload className="h-3.5 w-3.5" /> + Tambah Foto Galeri
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUploadPhotoToExistingProject(proj, e.target.files)
                              }
                            />
                          </label>
                          <span className="text-xs text-slate-500">
                            {proj.gallery_images?.length || 0} foto terpasang
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: SKILLS */}
        {activeTab === 'skills' && (
          <div className="mt-6 max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">Kelola Skills</h2>

            <form onSubmit={handleAddSkill} className="mt-4 flex flex-wrap gap-3">
              <input
                required
                placeholder="Nama skill (mis: Docker)"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <select
                value={newSkill.category}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, category: e.target.value })
                }
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option>Frontend &amp; Mobile</option>
                <option>Backend &amp; Database</option>
                <option>Hardware &amp; Tools</option>
                <option>Soft Skills</option>
              </select>
              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-bold text-white hover:bg-sky-700"
              >
                + Tambah
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold"
                >
                  {skill.name}
                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(skill.id)}
                    className="text-rose-500 hover:text-rose-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* TAB: ACHIEVEMENTS & CERTIFICATIONS */}
        {activeTab === 'achievements' && (
          <div className="mt-6 max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              Kelola Sertifikat &amp; Penghargaan
            </h2>

            <form onSubmit={handleAddAchievement} className="mt-4 space-y-3">
              <input
                required
                placeholder="Judul Sertifikat / Kompetisi"
                value={newAch.title}
                onChange={(e) => setNewAch({ ...newAch, title: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  required
                  placeholder="Penerbit"
                  value={newAch.issuer}
                  onChange={(e) => setNewAch({ ...newAch, issuer: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Tahun"
                  value={newAch.year}
                  onChange={(e) => setNewAch({ ...newAch, year: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <select
                  value={newAch.type}
                  onChange={(e) =>
                    setNewAch({
                      ...newAch,
                      type: e.target.value as 'Achievement' | 'Certification',
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Certification">Certification</option>
                  <option value="Achievement">Achievement</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  Upload Foto / Scan Sertifikat (Opsional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const urls = await uploadFilesToStorage(
                      e.target.files,
                      'certificates'
                    );
                    if (urls.length > 0) {
                      if (newAch.certificate_image) {
                        await removeFileFromStorageIfManaged(newAch.certificate_image);
                      }
                      setNewAch({ ...newAch, certificate_image: urls[0] });
                      notify('Foto sertifikat siap disimpan!');
                    }
                  }}
                  className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-2 file:font-bold file:text-sky-700"
                />
                {newAch.certificate_image && (
                  <div className="relative mt-2.5 inline-block h-20 w-28">
                    <img
                      src={newAch.certificate_image}
                      alt="Preview Sertifikat"
                      className="h-full w-full rounded-xl border border-slate-200 object-cover"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        await removeFileFromStorageIfManaged(newAch.certificate_image);
                        setNewAch({ ...newAch, certificate_image: '' });
                      }}
                      title="Hapus foto sertifikat"
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
              >
                + Tambah Sertifikat
              </button>
            </form>

            {/* Daftar Sertifikat + In-Place Edit + Kelola Foto */}
            <div className="mt-6 space-y-3">
              {achievements.map((ach) => {
                const isEditing = editingAchId === ach.id;

                return (
                  <div
                    key={ach.id}
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                            Edit Sertifikat / Penghargaan
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingAchId(null)}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-500">
                            Judul Sertifikat / Kompetisi
                          </label>
                          <input
                            value={editAchForm.title}
                            onChange={(e) =>
                              setEditAchForm({ ...editAchForm, title: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Penerbit
                            </label>
                            <input
                              value={editAchForm.issuer}
                              onChange={(e) =>
                                setEditAchForm({ ...editAchForm, issuer: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Tahun
                            </label>
                            <input
                              value={editAchForm.year}
                              onChange={(e) =>
                                setEditAchForm({ ...editAchForm, year: e.target.value })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-500">
                              Kategori
                            </label>
                            <select
                              value={editAchForm.type}
                              onChange={(e) =>
                                setEditAchForm({
                                  ...editAchForm,
                                  type: e.target.value as 'Achievement' | 'Certification',
                                })
                              }
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                            >
                              <option value="Certification">Certification</option>
                              <option value="Achievement">Achievement</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleUpdateAchievement(ach.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-60"
                          >
                            <Save className="h-3.5 w-3.5" />
                            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingAchId(null)}
                            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          {ach.certificate_image ? (
                            <div className="relative h-16 w-24 shrink-0">
                              <img
                                src={ach.certificate_image}
                                alt={ach.title}
                                className="h-full w-full rounded-xl border border-slate-200 object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleDeleteCertificatePhoto(ach)}
                                title="Hapus foto sertifikat"
                                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow-md transition hover:scale-110 hover:bg-rose-700"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex h-16 w-24 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[10px] font-semibold text-slate-400">
                              <ImageIcon className="mb-0.5 h-4 w-4" />
                              Belum ada foto
                            </div>
                          )}

                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              {ach.title}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {ach.issuer} • {ach.year} ({ach.type})
                            </p>

                            <div className="mt-2.5">
                              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200">
                                <Upload className="h-3.5 w-3.5" />
                                {ach.certificate_image
                                  ? 'Ganti Foto Sertifikat'
                                  : '+ Upload Foto Sertifikat'}
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleUploadCertificatePhoto(ach, e.target.files)
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditAchievement(ach)}
                            className="rounded-lg p-2 text-sky-600 hover:bg-sky-50"
                            title="Edit sertifikat"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteAchievement(ach)}
                            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                            title="Hapus sertifikat"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: VISITOR INBOX */}
        {activeTab === 'inbox' && (
          <div className="mt-6 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Visitor Inbox ({messages.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Pesan langsung dari pengunjung, HR, atau kolaborator lewat form portofolio
                </p>
              </div>
              {unreadCount > 0 && (
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                  {unreadCount} pesan belum dibaca
                </span>
              )}
            </div>

            {messages.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <Mail className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-600">
                  Belum ada pesan masuk dari pengunjung portofolio.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    'rounded-2xl border p-5 shadow-sm transition ' +
                    (msg.is_read
                      ? 'border-slate-200 bg-white'
                      : 'border-sky-300 bg-sky-50/60')
                  }
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          {msg.subject}
                        </span>
                        {!msg.is_read && (
                          <span className="rounded-md bg-sky-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                            NEW
                          </span>
                        )}
                        <span className="text-xs text-slate-500">
                          {new Date(msg.created_at).toLocaleString('id-ID')}
                        </span>
                      </div>

                      <h3 className="mt-2 text-sm font-extrabold text-slate-900">
                        {msg.sender_name}{' '}
                        <span className="font-medium text-slate-500">
                          ({msg.sender_email})
                        </span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={
                          'mailto:' +
                          msg.sender_email +
                          '?subject=' +
                          encodeURIComponent('Re: ' + msg.subject)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
                      >
                        <Mail className="h-3.5 w-3.5" /> Reply Email
                      </a>
                      {!msg.is_read && (
                        <button
                          type="button"
                          onClick={() => handleMarkMessageRead(msg.id)}
                          className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          Mark Read
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 whitespace-pre-line rounded-xl border border-slate-100 bg-white/90 p-3.5 text-sm leading-relaxed text-slate-700">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}