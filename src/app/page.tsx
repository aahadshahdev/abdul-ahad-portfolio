import { GsapBlueprintDivider } from "@/components/animations/gsap-blueprint-divider";
import { GsapVelocityRibbon } from "@/components/animations/gsap-velocity-ribbon";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { SelectedWorkSection } from "@/components/sections/selected-work";
import { SkillsSection } from "@/components/sections/skills";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <GsapVelocityRibbon />
      <AboutSection />
      <GsapBlueprintDivider />
      <ExperienceSection />
      <GsapBlueprintDivider />
      <SelectedWorkSection />
      <GsapBlueprintDivider />
      <SkillsSection />
      <GsapBlueprintDivider />
      <EducationSection />
      <GsapBlueprintDivider />
      <ContactSection />
    </main>
  );
}
