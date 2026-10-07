import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

/**
 * 02 / SELECTED SYSTEMS — editorial case-study spreads, one per row.
 */
export default function Projects() {
  return (
    <section id="work" className="border-b border-black px-4 py-20 md:px-6 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black pb-6">
        <div>
          <p className="label mb-3 opacity-50" data-reveal>
            02 / SELECTED SYSTEMS
          </p>
          <h2 className="mask-line display-md" data-reveal-mask>
            <span className="mask-inner">SELECTED SYSTEMS</span>
          </h2>
        </div>
        <p className="label opacity-50" data-reveal>
          {String(projects.length).padStart(2, "0")} CASE STUDIES / 2026
        </p>
      </div>

      <div className="border-b border-black">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
