import { skillElements } from "@/data/skills";
import SkillElement from "./SkillElement";

/**
 * 19. Technical elements — skills as a periodic-table interface.
 */
export default function Skills() {
  return (
    <section
      aria-label="Technical elements"
      className="border-b border-black px-4 py-20 md:px-6 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black pb-6">
        <h2 className="mask-line display-md" data-reveal-mask>
          <span className="mask-inner">TECHNICAL ELEMENTS</span>
        </h2>
        <p className="label opacity-50" data-reveal>
          15 SYSTEMS / INDEXED / MONOGRID
        </p>
      </div>

      <div
        className="mt-8 grid grid-cols-2 gap-px bg-black sm:grid-cols-3 md:grid-cols-5"
        data-reveal
      >
        {skillElements.map((element) => (
          <SkillElement key={element.index} element={element} />
        ))}
      </div>
    </section>
  );
}
