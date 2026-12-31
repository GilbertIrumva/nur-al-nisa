import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";
import { programs } from "@/lib/programs";

export const metadata: Metadata = { title: "Our Programs", description: "Explore Nur Al Nisa programs in livelihoods, health education, digital skills, leadership and community outreach." };

export default function ProgramsPage() {
  return (
    <>
      <PageHero eyebrow="Our Programs" title="Learning opens possibility." description="Seven areas of learning and community support help women and girls build practical skills, confidence and meaningful connections." image="/o.png" imageAlt="Women attending a community learning session" fit="contain" position="center" />
      <section className="program-list section-space"><div className="container-shell">
        {programs.map((program)=>(
          <Link href={`/programs/${program.slug}`} className="program-row" key={program.slug}>
            <span className="number">{program.number}</span>
            <h2 className="display-heading">{program.title}</h2>
            <p>{program.short}</p>
            <span className="arrow"><ArrowUpRight size={20}/></span>
          </Link>
        ))}
      </div></section>
      <Cta />
      <style>{`
        .program-list { background:white; } .program-row { min-height:180px; display:grid; grid-template-columns:70px 1.25fr .9fr 44px; align-items:center; gap:30px; border-top:1px solid var(--blush); transition:180ms ease; }
        .program-row:last-child { border-bottom:1px solid var(--blush); } .program-row:hover { background:var(--cream); padding-inline:18px; } .number { color:var(--taupe); font-size:11px; font-weight:800; } .program-row h2 { font-size:42px; margin:0; } .program-row p { line-height:1.75; } .arrow { width:44px;height:44px;border:1px solid var(--blush);border-radius:50%;display:grid;place-items:center; }
        @media(max-width:800px){ .program-row{grid-template-columns:50px 1fr 44px;min-height:150px}.program-row p{display:none}.program-row h2{font-size:34px}}
        @media(max-width:520px){ .program-row{grid-template-columns:40px 1fr 40px}.program-row h2{font-size:28px}}
      `}</style>
    </>
  );
}
