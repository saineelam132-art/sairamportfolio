import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { profile } from "@/lib/content";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <SectionDivider label="Terminal" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-8 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Contact</h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="border border-graphite-600 bg-graphite-800/40 p-8 sm:p-12">
            <p className="max-w-lg text-balance text-lg leading-relaxed text-ink-300 sm:text-xl">
              Open to opportunities in mechanical engineering, plant operations, and research
              collaboration. Reach out directly.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 border border-graphite-600 px-4 py-3 text-sm text-ink-100 transition-colors hover:border-blueprint-400 hover:text-blueprint-300"
              >
                <Mail className="h-4 w-4 text-blueprint-400" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={`tel:+91${profile.phone}`}
                className="flex items-center gap-3 border border-graphite-600 px-4 py-3 text-sm text-ink-100 transition-colors hover:border-blueprint-400 hover:text-blueprint-300"
              >
                <Phone className="h-4 w-4 text-blueprint-400" aria-hidden="true" />
                +91 {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-graphite-600 px-4 py-3 text-sm text-ink-100 transition-colors hover:border-blueprint-400 hover:text-blueprint-300"
              >
                <Linkedin className="h-4 w-4 text-blueprint-400" aria-hidden="true" />
                LinkedIn Profile
              </a>
              <div className="flex items-center gap-3 border border-graphite-600 px-4 py-3 text-sm text-ink-500">
                <MapPin className="h-4 w-4 text-blueprint-400" aria-hidden="true" />
                {profile.location}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
