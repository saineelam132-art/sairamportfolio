import BallBearing from "@/components/BallBearing";

export default function PersistentBearing() {
  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-30 opacity-70 sm:bottom-6 sm:right-6 lg:bottom-auto lg:right-[-56px] lg:top-1/2 lg:-translate-y-1/2 lg:opacity-40 xl:right-[-10px] xl:opacity-60 2xl:right-8 2xl:opacity-90"
      aria-hidden="true"
    >
      <div className="hidden lg:block">
        <BallBearing size={220} />
      </div>
      <div className="lg:hidden">
        <BallBearing size={84} />
      </div>
    </div>
  );
}
