const disciplines = [
  "PRODUCT",
  "ENGINEERING",
  "AUTOMATION",
  "COMMUNICATION",
  "QUALITY",
];

const modes = ["GLOBAL CLIENTS", "REMOTE DELIVERY", "CROSS-FUNCTIONAL COMMUNICATION"];

/**
 * Client-facing capability statement — a broader professional identity
 * than "developer".
 */
export default function Capabilities() {
  return (
    <section
      aria-label="Capabilities"
      className="border-b border-black px-4 py-20 md:px-6 md:py-28"
    >
      <p className="label opacity-50" data-reveal>
        05 / CAPABILITIES
      </p>
      <h2 className="mt-3 mb-10 text-xl font-bold tracking-[-0.03em] md:text-3xl" data-reveal>
        I WORK ACROSS
      </h2>

      <div className="border-t border-black">
        {disciplines.map((word, i) => (
          <div
            key={word}
            data-reveal
            data-reveal-delay={(i * 0.05).toFixed(2)}
            className="group flex items-baseline justify-between border-b border-black py-4 transition-colors duration-150 hover:bg-black hover:text-white md:py-6"
          >
            <span className="text-4xl leading-none font-bold tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              {word}
            </span>
            <span className="label opacity-40">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {modes.map((mode) => (
          <span key={mode} className="label system-border px-4 py-2" data-reveal>
            {mode}
          </span>
        ))}
      </div>
    </section>
  );
}
