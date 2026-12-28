import Image from "next/image";
import { profile } from "@/lib/content";
import { ArrowDown, Download, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="container-portfolio">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-label mb-5">Portfolio / Mechanical Engineering</p>

            <h1 className="font-heading text-4xl font-semibold leading-[1.08] text-ink-100 sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 max-w-xl font-mono text-sm uppercase tracking-[0.15em] text-blueprint-400 sm:text-base">
              {profile.tagline}
            </p>

            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-500 sm:text-lg">
              Final-year B.Tech Mechanical Engineering (Honours) student, Academic Topper with a 9.32
              CGPA, and one year of hands-on industry experience delivering measurable results on the
              plant floor.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-blueprint-500/60 bg-blueprint-500/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-blueprint-300 transition-colors hover:bg-blueprint-500/20"
              >
                View Work
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-graphite-600 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Contact
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 border border-brass-500/50 bg-brass-500/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-brass-300 transition-colors hover:bg-brass-500/20"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-500 transition-colors hover:text-blueprint-400"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <p className="mt-10 font-mono text-xs text-ink-700">
              {profile.location}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xs lg:max-w-sm">
            <div className="absolute -inset-4 -z-10 bg-blueprint-500/10 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-graphite-600 bg-graphite-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.65)]">
              <span className="pointer-events-none absolute left-0 top-0 z-10 h-5 w-5 border-l-2 border-t-2 border-blueprint-400/70" />
              <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-5 w-5 border-b-2 border-r-2 border-blueprint-400/70" />
              <Image
                src="/images/profile.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(min-width: 1024px) 384px, 320px"
                className="object-cover"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,14,0.55)_100%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/70 via-transparent to-blueprint-400/5"
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-500">
              Fig. 01 — Profile
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
