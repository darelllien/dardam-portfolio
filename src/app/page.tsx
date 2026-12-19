import GhibliSkyCanvas from '@/components/canvas/GhibliSkyCanvas';
import PortfolioClientView from '@/components/sections/PortfolioClientView';
import { getPortfolioData } from '@/lib/supabase/queries';

export const revalidate = 0;

export default async function HomePage() {
  const { profile, experiences, projects, skills, achievements } =
    await getPortfolioData();

  return (
    <>
      <GhibliSkyCanvas />
      <PortfolioClientView
        profile={profile}
        experiences={experiences}
        projects={projects}
        skills={skills}
        achievements={achievements}
      />
    </>
  );
}