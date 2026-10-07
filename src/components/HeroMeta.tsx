import { ArrowDown } from "lucide-react";

/** Hero bottom meta bar: scroll cue left, system note center, location/year right. */
export default function HeroMeta() {
  return (
    <div className="hero-meta hero-anim mt-10 flex items-center justify-between border-t border-black px-4 py-4 md:px-6">
      <span className="label flex items-center gap-2">
        SCROLL
        <ArrowDown aria-hidden size={13} strokeWidth={2} />
      </span>
      <span className="label hidden opacity-50 md:inline">
        BUILT AS A SYSTEM — NOT A TEMPLATE
      </span>
      <span className="label">DHAKA / BD — 2026</span>
    </div>
  );
}
