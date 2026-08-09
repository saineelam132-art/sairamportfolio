import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { experience, trainings } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <SectionDivider label="Field Record" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Experience</h2>
          </div>
        </Reveal>

        {experience.map((job) => (
          <Reveal key={job.org}>
            <div className="relative border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink-100 sm:text-xl">{job.role}</h3>
                  <p className="mt-1 font-mono text-sm text-blueprint-400">{job.org}</p>
                </div>
                <div className="text-right font-mono text-xs uppercase tracking-[0.1em] text-ink-500">
                  <p>{job.period}</p>
                  <p className="mt-0.5 text-ink-700">{job.location}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-ink-300 sm:text-base">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass-400" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.1}>
          <p className="section-label mb-5 mt-14">Additional Internships &amp; Training</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {trainings.map((t) => (
              <div key={t.org} className="border border-graphite-600 bg-graphite-800/30 p-5">
                <p className="font-heading text-sm font-semibold text-ink-100">{t.org}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-brass-400">{t.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{t.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
