import { Contact } from "./_components/contact";
import { Hero } from "./_components/hero";
import { Projects } from "./_components/projects";
import { SiteFooter } from "./_components/site-footer";
import { SiteNav } from "./_components/site-nav";
import { Skills } from "./_components/skills";
import { TechMarquee } from "./_components/tech-marquee";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <section id="about">
          <Hero />
        </section>
        <TechMarquee />
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
