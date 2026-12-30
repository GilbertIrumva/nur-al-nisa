import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="page-hero">
      <div className="container-shell hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-heading">{title}</h1>
        </div>
        <div className="hero-copy">
          <p>{description}</p>
        </div>
      </div>
      <div className="container-shell hero-image">
        <Image src={image} alt="Women and girls gathered in a learning and community setting" fill sizes="(max-width: 1180px) 100vw, 1180px" priority />
      </div>
      <style>{`
        .page-hero { background: var(--cream); padding: 80px 0 0; }
        .hero-grid { display: grid; grid-template-columns: 1.25fr .75fr; align-items: end; gap: 80px; padding-bottom: 52px; }
        .hero-grid h1 { max-width: 780px; font-size: clamp(58px,7vw,96px); margin: 18px 0 0; }
        .hero-copy { border-left: 1px solid var(--taupe); padding: 8px 0 8px 28px; }
        .hero-copy p { max-width: 380px; margin: 0; line-height: 1.8; }
        .hero-image { height: 440px; position: relative; overflow: hidden; }
        .hero-image :global(img) { object-fit: cover; object-position: center 42%; }
        @media (max-width: 720px) {
          .page-hero { padding-top: 58px; }
          .hero-grid { grid-template-columns: 1fr; gap: 24px; padding-bottom: 36px; }
          .hero-grid h1 { font-size: 56px; }
          .hero-copy { border-left: 0; border-top: 1px solid var(--taupe); padding: 20px 0 0; }
          .hero-image { height: 300px; width: 100%; }
        }
      `}</style>
    </section>
  );
}
