export default function GearIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      className={`text-blueprint-400 transition-transform duration-700 ease-out group-hover:rotate-90 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 8a4 4 0 100 8 4 4 0 000-8z"
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.6 5.4l-1.55 1.55M6.95 17.05L5.4 18.6M18.6 18.6l-1.55-1.55M6.95 6.95L5.4 5.4"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </svg>
  );
}
