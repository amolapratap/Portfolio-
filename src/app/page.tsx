import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AlphaResultShowcase } from "@/components/AlphaResultShowcase";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceEducationSection } from "@/components/ExperienceEducationSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090b] text-[#f4f5f7]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AlphaResultShowcase />
        <ProjectsGrid />
        <AboutSection />
        <SkillsSection />
        <ExperienceEducationSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
