import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";

export const metadata: Metadata = { title: "News & Updates", description: "Organizational announcements and community updates from Nur Al Nisa." };

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & Updates" title="Stories from our community." description="Updates, announcements and learning moments from Nur Al Nisa." image="/team.jpg" imageAlt="Nur Al Nisa community team members gathered together" fit="contain" position="center" />
      <section className="section-space"><div className="container-shell empty-state">
        <Newspaper size={42} strokeWidth={1.4}/>
        <p className="eyebrow">No published updates</p>
        <h2 className="display-heading">Our next chapter is taking shape.</h2>
        <p>There are no published articles yet. Please check back for organizational announcements, training updates and community stories.</p>
        <Link className="button-secondary" href="/contact">Contact Our Team</Link>
      </div></section>
      <Cta />
      <style>{`
        .empty-state{min-height:520px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid var(--blush);background:var(--cream);padding:60px}.empty-state svg{color:var(--taupe);margin-bottom:22px}.empty-state h2{font-size:64px;max-width:700px;margin:14px 0}.empty-state>p:not(.eyebrow){max-width:560px;line-height:1.8;margin:0 0 28px}@media(max-width:620px){.empty-state{min-height:480px;padding:40px 24px}.empty-state h2{font-size:46px}}
      `}</style>
    </>
  );
}
