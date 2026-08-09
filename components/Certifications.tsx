import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { certifications, education } from "@/lib/content";
import { GraduationCap } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28">
      <SectionDivider label="Verification" />
      <div className="container-portfolio mt-12">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="group mb-8 flex items-center gap-3">
                <GearIcon />
                <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Education</h2>
              </div>
            </Reveal>
            <div className="space-y-5">
              {education.map((edu) => (
                <Reveal key={edu.degree}>
                  <div className="flex gap-4 border-l-2 border-graphite-600 pl-4">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blueprint-400" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-ink-100 sm:text-base">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-500">{edu.school}</p>
                      <p className="mt-1 font-mono text-xs text-ink-700">
                        {edu.period ? `${edu.period} · ` : ""}
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <p className="section-label mb-8">Certifications</p>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {certifications.map((cert, i) => (
                <Reveal key={cert} delay={i * 0.03}>
                  <li className="border border-graphite-600 bg-graphite-800/30 px-4 py-3 text-sm text-ink-300">
                    {cert}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
