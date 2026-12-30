import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Cta({ dark = false }: { dark?: boolean }) {
  return (
    <section className={dark ? "cta cta-dark" : "cta"}>
      <div className="container-shell cta-inner">
        <div>
          <p className="eyebrow">Become part of the mission</p>
          <h2 className="display-heading">A stronger future begins with collective action.</h2>
        </div>
        <Link className={dark ? "button-light" : "button-primary"} href="/get-involved">
          Get Involved <ArrowUpRight size={17} />
        </Link>
      </div>
      <style>{`
        .cta { background: var(--blush); }
        .cta-dark { background: var(--forest); }
        .cta-inner { min-height: 300px; display: flex; align-items: center; justify-content: space-between; gap: 60px; }
        .cta h2 { max-width: 760px; font-size: clamp(48px,6vw,78px); margin: 16px 0 0; }
        .cta-dark h2 { color: white; }
        .cta-dark .eyebrow { color: var(--blush); }
        @media (max-width: 720px) { .cta-inner { min-height: 360px; align-items: flex-start; justify-content: center; flex-direction: column; gap: 32px; } .cta h2 { font-size: 48px; } }
      `}</style>
    </section>
  );
}
