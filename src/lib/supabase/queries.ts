import { createServerSupabase } from './server';
import type { Profile, Experience, Project, Skill, Achievement } from '@/types/portfolio';

export async function getPortfolioData() {
  const supabase = await createServerSupabase();

  const [
    profileRes,
    experiencesRes,
    projectsRes,
    skillsRes,
    achievementsRes,
  ] = await Promise.all([
    supabase.from('profile').select('*').limit(1).maybeSingle(),
    supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
    supabase.from('projects').select('*').order('sort_order', { ascending: true }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    supabase.from('achievements').select('*').order('year', { ascending: false }),
  ]);

  if (experiencesRes.error || projectsRes.error || profileRes.error) {
    console.error('SUPABASE FETCH ERROR:', {
      profileError: profileRes.error?.message,
      expError: experiencesRes.error?.message,
      projError: projectsRes.error?.message,
    });
  } else {
    console.log('SUPABASE FETCH SUCCESS:', {
      experiencesCount: experiencesRes.data?.length ?? 0,
      projectsCount: projectsRes.data?.length ?? 0,
    });
  }

  return {
    profile: (profileRes.data as Profile) ?? null,
    experiences: (experiencesRes.data as Experience[]) ?? [],
    projects: (projectsRes.data as Project[]) ?? [],
    skills: (skillsRes.data as Skill[]) ?? [],
    achievements: (achievementsRes.data as Achievement[]) ?? [],
  };
}