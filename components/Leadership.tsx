import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { leadership } from "@/lib/content";

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 sm:py-28">
      <SectionDivider label="Chain of Command" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Leadership</h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8">
            <h3 className="font-heading text-lg font-semibold text-ink-100 sm:text-xl">{leadership.role}</h3>
            <p className="mt-1 font-mono text-sm text-blueprint-400">{leadership.org}</p>

            <ul className="mt-6 space-y-3">
              {leadership.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-300 sm:text-base">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass-400" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
