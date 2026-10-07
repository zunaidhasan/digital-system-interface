/** Hero top system label row: portfolio ID left, auth status right. */
export default function HeroSystemLabel() {
  return (
    <div className="flex items-center justify-between px-4 pt-20 pb-4 md:px-6 md:pt-24">
      <span className="label hero-anim hero-topline">ZH/001 — PORTFOLIO</span>
      <span className="label hero-anim hero-topline">
        SYS_AUTH <span aria-hidden>●</span> ACTIVE
      </span>
    </div>
  );
}
