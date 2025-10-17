import Header from '@/components/layout/header';
import AchievementsSection from '@/components/portfolio/achievements';
import EducationSection from '@/components/portfolio/education';
import ExperienceSection from '@/components/portfolio/experience';
import HeroSection from '@/components/portfolio/hero';
import SkillsSection from '@/components/portfolio/skills';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-8 md:py-12">
          <div className="grid gap-12 lg:gap-16">
            <HeroSection />
            <SkillsSection />
            <ExperienceSection />
            <EducationSection />
            <AchievementsSection />
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} My Portfolio Pal. All rights reserved.
      </footer>
    </div>
  );
}
