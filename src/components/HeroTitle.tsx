/** Giant ZUNAID / HASAN display type — each line reveals behind a clip mask. */
export default function HeroTitle() {
  return (
    <h1 className="hero-title">
      <span className="mask-line">
        <span className="mask-inner hero-anim hero-rise hero-title-line">
          ZUNAID
        </span>
      </span>
      <span className="mask-line">
        <span className="mask-inner hero-anim hero-rise hero-title-line">
          HASAN
        </span>
      </span>
    </h1>
  );
}
