export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  bio: string;
  location: string;
  phone: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  university: string;
  degree: string;
  semester: string;
  gpa: string;
  cv_url?: string | null;
  avatar_url?: string;
  updated_at?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employment_type: 'Full-time' | 'Internship' | 'Freelance' | 'Contract' | string;
  location: string;
  start_date: string;
  end_date: string; // Gunakan "Present" jika masih aktif
  highlights: string[]; // Poin-poin pencapaian dari CV
  photos: string[]; // URL foto dokumentasi kegiatan kerja/magang
  sort_order: number;
  created_at?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Mobile App' | 'Fullstack Web' | 'Frontend Web' | 'Database & UI/UX' | string;
  period: string;
  description: string;
  highlights: string[];
  tech_stack: string[];
  cover_image: string;
  gallery_images: string[]; // Banyak foto screenshot/dokumentasi proyek
  live_url?: string;
  github_url?: string;
  featured: boolean;
  sort_order: number;
  created_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend & Mobile' | 'Backend & Database' | 'Hardware & Tools' | 'Soft Skills' | string;
  sort_order: number;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: 'Achievement' | 'Certification';
  certificate_url?: string;
  certificate_image?: string | null;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}