import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-graphite-700 py-8">
      <div className="container-portfolio flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-xs text-ink-700">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-500">
          Drawn to Scale · Built with Precision
        </p>
      </div>
    </footer>
  );
}
