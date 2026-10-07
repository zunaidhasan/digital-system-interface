import { experience } from "@/data/experience";

/**
 * 04 / EXPERIENCE — a timeline of system states, not a resume.
 */
export default function Experience() {
  return (
    <section
      aria-label="Experience"
      className="border-b border-black px-4 py-20 md:px-6 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black pb-6">
        <div>
          <p className="label mb-3 opacity-50" data-reveal>
            04 / EXPERIENCE
          </p>
          <h2 className="mask-line display-md" data-reveal-mask>
            <span className="mask-inner">SYSTEM STATES</span>
          </h2>
        </div>
        <p className="label opacity-50" data-reveal>
          TIMELINE / DESCENDING
        </p>
      </div>

      <div>
        {experience.map((entry, i) => (
          <article
            key={entry.org}
            data-reveal
            data-reveal-delay={(i * 0.08).toFixed(2)}
            className="grid gap-5 border-b border-black py-10 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="display-md">{entry.period}</p>
              <p className="label mt-2 opacity-50">{entry.location}</p>
            </div>

            <div className="md:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold tracking-[-0.035em] md:text-4xl">
                  {entry.org}
                </h3>
                <span className="label border border-black px-2.5 py-1 font-semibold">
                  {entry.state} <span aria-hidden>●</span>
                </span>
              </div>

              <p className="label mt-3 opacity-70">{entry.role}</p>

              <ul className="mt-5 grid gap-2 md:grid-cols-2">
                {entry.duties.map((duty) => (
                  <li key={duty} className="label flex gap-3">
                    <span aria-hidden className="opacity-40">
                      —
                    </span>
                    {duty}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
