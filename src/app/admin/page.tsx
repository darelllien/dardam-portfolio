import { redirect } from 'next/navigation';
import { createServerSupabase } from '@/lib/supabase/server';
import { getPortfolioData } from '@/lib/supabase/queries';
import AdminDashboardClient from '@/components/sections/AdminDashboardClient';

export const revalidate = 0;

export default async function AdminPage() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const { profile, experiences, projects, skills, achievements } =
    await getPortfolioData();

  return (
    <AdminDashboardClient
      initialProfile={profile}
      initialExperiences={experiences}
      initialProjects={projects}
      initialSkills={skills}
      initialAchievements={achievements}
    />
  );
}