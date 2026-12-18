import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { ExperienceSection } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Research } from "@/components/sections/research";
import { EducationSection } from "@/components/sections/education";
import { Achievements } from "@/components/sections/achievements";
import { ResumeSection } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";
import { TechMarquee } from "@/components/sections/tech-marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <div>
        <About />
        <Skills />
        <ExperienceSection />
        <Projects />
        <Research />
        <EducationSection />
        <Achievements />
        <ResumeSection />
        <Contact />
      </div>
    </>
  );
}
