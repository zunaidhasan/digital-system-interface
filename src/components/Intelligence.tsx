const stages = ["LLM", "ORCHESTRATION", "TOOLS", "MEMORY", "AUTOMATION", "OUTPUT"];

/**
 * 03 / INTELLIGENCE — the statement of how AI systems get built,
 * followed by the pipeline as a thin animated stack.
 */
export default function Intelligence() {
  return (
    <section className="dark-panel border-b border-white/25 bg-black px-4 py-20 text-white md:px-6 md:py-28">
      <p className="label opacity-50" data-reveal>
        03 / INTELLIGENCE
      </p>

      <h2 className="mt-8 max-w-[1200px] display-lg">
        <span className="mask-line" data-reveal-mask>
          <span className="mask-inner block text-white/40">
            I DON&apos;T JUST INTEGRATE AI.
          </span>
        </span>
        <span className="mask-line" data-reveal-mask>
          <span className="mask-inner block">I BUILD SYSTEMS AROUND IT.</span>
        </span>
      </h2>

      <ol className="mt-16 max-w-md">
        {stages.map((stage, i) => (
          <li key={stage} data-reveal data-reveal-delay={(i * 0.05).toFixed(2)}>
            <div className="flex items-baseline gap-6">
              <span className="label w-8 shrink-0 opacity-40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-2xl font-bold tracking-[-0.03em] md:text-4xl">
                {stage}
              </span>
            </div>
            {i < stages.length - 1 ? (
              <span
                aria-hidden
                data-reveal-line
                className="mt-3 mb-3 ml-[26px] block h-10 w-px bg-white/30"
              />
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
