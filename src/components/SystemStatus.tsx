const availability = [
  "AVAILABLE",
  "ACCEPTING PROJECTS",
  "AI / FULL-STACK",
  "REMOTE",
];

/**
 * System diagnostics panel — a technical readout, not a services section.
 */
export default function SystemStatus() {
  return (
    <section
      aria-label="System status"
      className="dark-panel border-b border-black bg-black text-white"
    >
      <div className="px-4 py-14 md:px-6 md:py-20">
        <div className="flex items-center justify-between border-b border-white/25 pb-4">
          <h2 className="label">SYSTEM STATUS</h2>
          <span className="label opacity-60">
            <span aria-hidden>●</span> LIVE DIAGNOSTICS
          </span>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <div
            data-reveal
            className="border-b border-white/25 py-7 pr-6 md:border-r lg:border-b-0"
          >
            <dt className="label opacity-50">AVAILABILITY</dt>
            <dd className="mt-4 flex flex-col gap-2">
              {availability.map((item) => (
                <span key={item} className="label flex items-center gap-2">
                  <span aria-hidden>●</span> {item}
                </span>
              ))}
            </dd>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.08"
            className="border-b border-white/25 px-0 py-7 md:pl-8 lg:border-r lg:border-b-0 lg:pl-6"
          >
            <dt className="label opacity-50">LOCATION</dt>
            <dd className="mt-4 text-xl font-bold tracking-[-0.03em] md:text-2xl">
              DHAKA / BANGLADESH
            </dd>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.16"
            className="border-b border-white/25 py-7 pr-6 md:border-r lg:border-b-0"
          >
            <dt className="label opacity-50">CURRENT MODE</dt>
            <dd className="mt-4 text-xl font-bold tracking-[-0.03em] md:text-2xl">
              BUILDING
            </dd>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.24"
            className="py-7 md:pl-8 lg:pl-6"
          >
            <dt className="label opacity-50">SYSTEM CLOCK</dt>
            <dd className="mt-4 text-xl font-bold tracking-[-0.03em] md:text-2xl">
              06.10.2026
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
