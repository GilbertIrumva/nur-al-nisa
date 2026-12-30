import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { programs } from "@/lib/programs";
import { Cta } from "@/components/cta";

export const metadata: Metadata = {
  title: "Empowering Women. Illuminating Futures.",
  description:
    "Nur Al Nisa builds confident women and girls in Kakuma through education, practical skills, leadership and community support.",
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1800&q=88" alt="Woman representing confidence and community leadership" fill priority sizes="100vw" className="hero-photo" />
        <div className="hero-shade" />
        <div className="container-shell hero-content">
          <p className="hero-eyebrow">NUR AL NISA · KAKUMA, KENYA</p>
          <h1 className="display-heading">Empowering Women.<br /><em>Illuminating Futures.</em></h1>
          <p className="hero-lead">Building a confident generation of women and girls through knowledge, practical skills, leadership and community support.</p>
          <div className="hero-actions">
            <Link className="button-light" href="/programs">Explore Our Programs <ArrowRight size={17} /></Link>
            <Link className="button-hero" href="/get-involved">Get Involved</Link>
          </div>
        </div>
        <div className="hero-caption"><span>EST. 2025</span><span>KAKUMA · TURKANA COUNTY</span></div>
      </section>

      <section className="intro section-space">
        <div className="container-shell intro-grid">
          <div>
            <p className="eyebrow">About Nur Al Nisa</p>
            <h2 className="display-heading">A light for women to learn, lead and thrive.</h2>
          </div>
          <div className="intro-copy">
            <p>Nur Al Nisa is a community-based organization established in 2025 in Kakuma, Turkana County, Kenya. We work with women and girls in refugee and host communities to strengthen confidence, practical ability and participation.</p>
            <p>Our mission is to expand access to education, skills development, leadership opportunities and inclusive support systems that promote dignity, equality and self-reliance.</p>
            <Link className="text-link" href="/about">Discover our story <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="programs-section section-space">
        <div className="container-shell">
          <div className="section-heading"><div><p className="eyebrow">Our Programs</p><h2 className="display-heading">Spaces to grow.<br />Skills to carry forward.</h2></div><Link className="text-link" href="/programs">View all programs <ArrowRight size={16} /></Link></div>
          <div className="program-grid">
            {programs.map((program) => (
              <Link href={`/programs/${program.slug}`} className="program-card" key={program.slug}>
                <span className="program-number">{program.number}</span>
                <h3>{program.title}</h3>
                <p>{program.short}</p>
                <span className="program-arrow"><ArrowUpRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="impact-preview section-space">
        <div className="container-shell impact-grid">
          <div className="impact-image">
            <Image src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85" alt="Women sharing a supportive community moment" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="impact-content">
            <p className="eyebrow">Our Impact</p>
            <h2 className="display-heading">Progress that begins with access.</h2>
            <div className="stats">
              <div><strong>51</strong><span>girls reached through beauty and livelihood skills training across two cohorts</span></div>
              <div><strong>31</strong><span>girls reached through sexual and reproductive health and rights training</span></div>
            </div>
            <Link className="text-link" href="/impact">Explore our impact <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="philosophy section-space">
        <div className="container-shell philosophy-grid">
          <p className="eyebrow">Our Philosophy</p>
          <blockquote className="display-heading">“We envision a strong, confident sisterhood rooted in knowledge and purpose, driving positive change.”</blockquote>
          <div className="values"><span>Faith</span><span>Integrity</span><span>Equality</span><span>Empowerment</span><span>Unity</span><span>Respect</span><span>Modesty</span></div>
        </div>
      </section>

      <section className="partner">
        <div className="container-shell partner-grid">
          <p className="eyebrow">Community Partnership</p>
          <div><span>Our partner</span><strong>BLOSSOMS<br />OF HOPE</strong></div>
        </div>
      </section>
      <Cta />

      <style>{`
        .hero { height: 720px; min-height: 650px; position: relative; overflow: hidden; color: white; }
        .hero :global(.hero-photo) { object-fit: cover; object-position: center 32%; }
        .hero-shade { position:absolute; inset:0; background: linear-gradient(90deg,rgba(32,48,24,.92) 0%,rgba(32,48,24,.56) 48%,rgba(32,48,24,.12) 75%); }
        .hero-content { position: relative; z-index: 2; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; }
        .hero-eyebrow { font-size:11px; font-weight:800; letter-spacing:.18em; margin:0 0 22px; }
        .hero h1 { color:white; font-size:clamp(72px,8.2vw,118px); max-width:850px; margin:0; }
        .hero h1 em { color:var(--blush); font-style:italic; font-weight:500; }
        .hero-lead { max-width:590px; font-size:18px; line-height:1.75; margin:28px 0 34px; }
        .hero-actions { display:flex; gap:12px; }
        .button-hero { align-items:center; border:1px solid rgba(255,255,255,.7); display:inline-flex; font-size:.82rem; font-weight:800; min-height:48px; padding:0 22px; }
        .button-hero:hover { background:white; color:var(--forest); }
        .hero-caption { position:absolute; z-index:3; right:38px; bottom:28px; display:flex; gap:24px; font-size:9px; font-weight:800; letter-spacing:.14em; }
        .intro { background:var(--cream); } .intro-grid { display:grid; grid-template-columns:1fr 1fr; gap:100px; }
        .intro h2 { font-size:clamp(54px,6vw,82px); margin:16px 0 0; } .intro-copy { padding-top:36px; } .intro-copy p { font-size:16px; line-height:1.9; }
        .text-link { display:inline-flex; align-items:center; gap:8px; color:var(--forest); font-size:12px; font-weight:850; border-bottom:1px solid var(--taupe); padding-bottom:8px; margin-top:12px; }
        .programs-section { background:white; } .section-heading { display:flex; align-items:end; justify-content:space-between; margin-bottom:48px; } .section-heading h2 { font-size:clamp(52px,6vw,78px); margin:14px 0 0; }
        .program-grid { display:grid; grid-template-columns:repeat(4,1fr); border-top:1px solid var(--blush); border-left:1px solid var(--blush); }
        .program-card { min-height:310px; padding:28px; border-right:1px solid var(--blush); border-bottom:1px solid var(--blush); position:relative; transition:200ms ease; }
        .program-card:nth-child(n+5) { border-top:0; }
        .program-card:hover { background:var(--forest); color:white; } .program-card:hover h3,.program-card:hover p,.program-card:hover .program-number { color:white; }
        .program-number { color:var(--taupe); font-size:11px; font-weight:800; } .program-card h3 { color:var(--forest); font-family:var(--font-display); font-size:28px; line-height:1.05; margin:64px 0 14px; } .program-card p { color:var(--brown); font-size:13px; line-height:1.7; } .program-arrow { position:absolute; right:24px; top:24px; }
        .impact-preview { background:var(--forest); color:white; } .impact-grid { display:grid; grid-template-columns:1fr 1fr; gap:76px; align-items:center; }
        .impact-image { height:520px; position:relative; } .impact-image :global(img) { object-fit:cover; } .impact-content h2 { color:white; font-size:clamp(52px,6vw,76px); margin:16px 0 36px; }
        .impact-preview .eyebrow { color:var(--blush); } .stats { border-top:1px solid rgba(224,200,192,.35); } .stats div { display:grid; grid-template-columns:120px 1fr; align-items:center; border-bottom:1px solid rgba(224,200,192,.35); padding:20px 0; } .stats strong { font-family:var(--font-display); font-size:68px; } .stats span { max-width:280px; font-size:12px; line-height:1.7; } .impact-content .text-link { color:white; border-color:var(--blush); margin-top:30px; }
        .philosophy { background:var(--blush); } .philosophy-grid { display:grid; grid-template-columns:.35fr 1fr; gap:30px 60px; } .philosophy blockquote { margin:0; font-size:clamp(48px,6vw,78px); } .values { grid-column:2; display:flex; flex-wrap:wrap; gap:8px; } .values span { border:1px solid rgba(88,72,64,.35); border-radius:99px; padding:9px 14px; font-size:11px; font-weight:800; }
        .partner { background:white; } .partner-grid { height:220px; display:grid; grid-template-columns:1fr 1fr; align-items:center; } .partner-grid div { border-left:1px solid var(--blush); height:120px; display:flex; align-items:center; gap:40px; padding-left:60px; } .partner-grid div span { color:var(--taupe); font-size:11px; } .partner-grid strong { color:var(--forest); font-family:var(--font-display); font-size:34px; line-height:.9; letter-spacing:.04em; }
        @media(max-width:900px){ .hero{height:660px}.program-grid{grid-template-columns:repeat(2,1fr)}.impact-grid{grid-template-columns:1fr}.impact-image{height:420px}.philosophy-grid{grid-template-columns:1fr}.values{grid-column:1}.partner-grid{grid-template-columns:1fr}.partner-grid div{border-left:0;padding-left:0}.intro-grid{gap:40px}}
        @media(max-width:620px){ .hero{height:680px}.hero h1{font-size:60px}.hero-lead{font-size:15px}.hero-actions{flex-direction:column}.hero-caption{display:none}.intro-grid{grid-template-columns:1fr}.intro h2{font-size:52px}.section-heading{align-items:flex-start;flex-direction:column}.program-grid{grid-template-columns:1fr}.program-card{min-height:250px}.impact-image{height:330px}.stats div{grid-template-columns:90px 1fr}.stats strong{font-size:56px}.partner-grid{height:260px}.partner-grid div{gap:24px}.hero-shade{background:linear-gradient(90deg,rgba(32,48,24,.9),rgba(32,48,24,.45))}}
      `}</style>
    </>
  );
}
