import IDCard from "./IDCard";

const profileMeta = [
  ["DISCIPLINE", "AI ENGINEERING"],
  ["STACK", "FULL STACK / AUTOMATION / QA"],
  ["FOCUS", "PRODUCTS / SYSTEMS / INFRASTRUCTURE"],
  ["OPERATING MODE", "REMOTE / GLOBAL"],
] as const;

/**
 * 01 / SYSTEM PROFILE — the statement of intent beside the ID credential.
 */
export default function Profile() {
  return (
    <section
      id="about"
      className="border-b border-black px-4 py-20 md:px-6 md:py-28"
    >
      <p className="label opacity-50" data-reveal>
        01 / SYSTEM PROFILE
      </p>

      <div className="mt-8 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <h2
            className="mask-line display-lg"
            data-reveal-mask
            aria-label="I design and build digital systems that connect software, automation and intelligent interfaces."
          >
            <span className="mask-inner" aria-hidden>
              I DESIGN AND BUILD DIGITAL SYSTEMS THAT CONNECT SOFTWARE,
              AUTOMATION AND INTELLIGENT INTERFACES.
            </span>
          </h2>

          <p
            className="mt-8 max-w-[680px] text-base leading-relaxed text-black/70 md:text-lg"
            data-reveal
          >
            AI Engineer and Full-Stack Developer focused on building
            intelligent web applications, automation systems, scalable
            interfaces and digital infrastructure.
          </p>

          <dl className="mt-12 border-b border-black">
            {profileMeta.map(([term, value], i) => (
              <div
                key={term}
                data-reveal
                data-reveal-delay={(i * 0.07).toFixed(2)}
                className="grid grid-cols-1 gap-1 border-t border-black py-5 md:grid-cols-[240px_1fr] md:gap-6"
              >
                <dt className="label opacity-50">{term}</dt>
                <dd className="font-bold tracking-[-0.02em] md:text-lg">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="label mb-4 opacity-50">CREDENTIAL / ZH-001</p>
            <IDCard />
            <p className="label mt-4 hidden opacity-50 lg:block">
              HOVER TO FLIP — TAP ON MOBILE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
