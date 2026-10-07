import { ArrowRight, ArrowUpRight } from "lucide-react";

type Channel = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

const channels: Channel[] = [
  { label: "EMAIL", value: "connect.zunaid@gmail.com", href: "mailto:connect.zunaid@gmail.com" },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/zunaid-ishan",
    href: "https://linkedin.com/in/zunaid-ishan",
    external: true,
  },
  {
    label: "GITHUB",
    value: "github.com/zunaidhasan",
    href: "https://github.com/zunaidhasan",
    external: true,
  },
];

/**
 * Contact — black closing statement with fully clickable channel rows.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      className="dark-panel bg-black px-4 py-20 text-white md:px-6 md:py-28"
    >
      <p className="label opacity-50" data-reveal>
        06 / CONTACT
      </p>

      <h2 className="mt-8 max-w-[1100px]">
        <span className="mask-line" data-reveal-mask>
          <span className="mask-inner block display-lg">HAVE A SYSTEM</span>
        </span>
        <span className="mask-line" data-reveal-mask>
          <span className="mask-inner block display-lg">TO BUILD?</span>
        </span>
      </h2>

      <a
        href="mailto:connect.zunaid@gmail.com"
        className="mt-10 inline-flex items-center gap-4 border-b-2 border-white pb-2 text-3xl font-bold tracking-[-0.04em] transition-opacity duration-150 hover:opacity-70 md:text-5xl"
      >
        LET&apos;S TALK
        <ArrowRight aria-hidden size={34} strokeWidth={2} />
      </a>

      <div className="mt-16 border-b border-white/30">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            {...(channel.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="contact-row flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-white/30 px-2 py-6 md:px-4 md:py-8"
          >
            <span className="label opacity-60">{channel.label}</span>
            <span className="flex items-center gap-2 text-lg font-bold tracking-[-0.03em] break-all md:text-3xl">
              {channel.value}
              <ArrowUpRight aria-hidden size={20} strokeWidth={2} className="shrink-0" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
