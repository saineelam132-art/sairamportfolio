import GearIcon from "@/components/GearIcon";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <SectionDivider label="Assembly Log" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Projects</h2>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
