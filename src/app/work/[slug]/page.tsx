import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

// This route consumes `params` synchronously in a static page — allow a
// blocking route so Next.js doesn't warn about non-instant navigation.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.category}`,
    description: project.blurb,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.blurb,
      images: [project.image],
    },
  };
}

const sections = [
  "OVERVIEW",
  "PROBLEM",
  "SYSTEM",
  "TECHNOLOGY",
  "PROCESS",
  "RESULT",
] as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const cs = project.caseStudy;

  return (
    <article className="pt-14 md:pt-16">
      {/* header */}
      <header className="border-b border-black px-4 pt-12 pb-10 md:px-6 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="label opacity-50">PROJECT {project.id} / CASE STUDY</span>
          <span className="label border border-black px-2.5 py-1 font-semibold">
            {project.status}
          </span>
        </div>

        <h1 className="mt-8 text-5xl leading-[0.9] font-bold tracking-[-0.05em] break-words md:text-8xl">
          {project.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
          <p className="text-lg font-bold tracking-[-0.02em] md:text-2xl">
            {project.category}
          </p>
          <p className="label opacity-50">
            {project.year} — DHAKA / BD
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="label border border-black px-2.5 py-1">
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* hero image */}
      <div className="border-b border-black bg-fog px-4 py-8 md:px-6 md:py-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-black">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            unoptimized={project.image.endsWith(".svg")}
            sizes="(min-width: 1024px) 92vw, 100vw"
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* case-study body */}
      <div className="px-4 md:px-6">
        {sections.map((section) => (
          <section
            key={section}
            data-reveal
            className="grid gap-4 border-b border-black py-10 md:grid-cols-12 md:gap-8 md:py-14"
          >
            <h2 className="label opacity-50 md:col-span-3">{section}</h2>

            <div className="md:col-span-9">
              {section === "OVERVIEW" || section === "PROBLEM" || section === "SYSTEM" || section === "RESULT" ? (
                <p className="max-w-[760px] text-base leading-relaxed text-black/80 md:text-lg">
                  {section === "OVERVIEW"
                    ? cs.overview
                    : section === "PROBLEM"
                      ? cs.problem
                      : section === "SYSTEM"
                        ? cs.system
                        : cs.result}
                </p>
              ) : null}

              {section === "TECHNOLOGY" ? (
                <ul className="flex flex-wrap gap-2">
                  {cs.technology.map((tech) => (
                    <li key={tech} className="label system-border px-3 py-1.5">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section === "PROCESS" ? (
                <ol className="max-w-[760px] space-y-4">
                  {cs.process.map((step, i) => (
                    <li key={step} className="flex gap-5">
                      <span className="label pt-1 opacity-40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base leading-relaxed text-black/80 md:text-lg">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          </section>
        ))}

        {/* screenshots */}
        <section className="border-b border-black py-10 md:py-14">
          <h2 className="label opacity-50" data-reveal>
            SCREENSHOTS
          </h2>
          <div className="mt-6 space-y-10">
            {cs.screenshots.map((shot) => (
              <figure key={shot.src} data-reveal>
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-black bg-fog">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    unoptimized={shot.src.endsWith(".svg")}
                    sizes="(min-width: 1024px) 92vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="label mt-3 opacity-60">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* architecture */}
        <section className="border-b border-black py-10 md:py-14">
          <h2 className="label opacity-50" data-reveal>
            ARCHITECTURE
          </h2>
          <dl className="mt-6 border-t border-black">
            {cs.architecture.map((row) => (
              <div
                key={row.node}
                className="grid grid-cols-1 gap-1 border-b border-black py-4 md:grid-cols-[260px_1fr] md:gap-6"
              >
                <dt className="label font-semibold">{row.node}</dt>
                <dd className="label opacity-70">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* back to systems */}
        <div className="flex flex-wrap items-center justify-between gap-6 py-12">
          <Link
            href="/"
            className="label flex items-center gap-2 opacity-60 transition-opacity hover:opacity-100"
          >
            <ArrowLeft aria-hidden size={14} strokeWidth={2} />
            HOME
          </Link>
          <Link
            href="/#work"
            className="group flex items-center gap-3 text-2xl font-bold tracking-[-0.03em] md:text-4xl"
          >
            BACK TO SYSTEMS
            <ArrowRight
              aria-hidden
              size={28}
              strokeWidth={2}
              className="transition-transform duration-150 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
