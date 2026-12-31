import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";

export const metadata: Metadata = { title: "About Us", description: "Learn about Nur Al Nisa, its mission, vision, values and leadership." };

const leaders = [
  ["Darasalem Yakub Musa", "Chairperson"],
  ["Malua Chimosa Lugazo", "Vice-Chairperson"],
  ["Amina Yakub Musa", "Secretary"],
  ["Asma Ahmed Abubakar", "Treasurer"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Knowledge. Confidence. Purpose." description="Nur Al Nisa means 'The Light of Women.' It reflects our commitment to helping women and girls access knowledge, build confidence and participate meaningfully in their communities." image="/d.jpg" imageAlt="Community members and organization colleagues gathered in Kakuma" fit="contain" position="center 35%" />
      <section className="section-space"><div className="container-shell about-grid">
        <div><p className="eyebrow">Who We Are</p><h2 className="display-heading">A community organization rooted in dignity.</h2></div>
        <div className="copy"><p>Nur Al Nisa is a community-based organization established in 2025 in Kakuma, Turkana County, Kenya.</p><p>We work to empower women and girls, particularly in refugee and host communities, through skills development, livelihood activities, health education, leadership, mentorship and supportive community spaces.</p></div>
      </div></section>
      <section className="statement"><div className="container-shell statement-grid">
        <article><p className="eyebrow">Our Mission</p><h2 className="display-heading">Empowerment through inclusive opportunity.</h2><p>To empower women and girls in refugee and host communities through education, skills development, leadership opportunities and inclusive support systems that promote dignity, equality and self-reliance.</p></article>
        <article><p className="eyebrow">Our Vision</p><h2 className="display-heading">A confident sisterhood driving positive change.</h2><p>To build a strong, confident sisterhood rooted in knowledge and purpose, driving positive change.</p></article>
      </div></section>
      <section className="section-space"><div className="container-shell values-grid">
        <div><p className="eyebrow">Our Values</p><h2 className="display-heading">What guides our work.</h2></div>
        <div className="value-list">{["Faith","Integrity","Equality","Empowerment","Unity","Respect","Modesty"].map((value,i)=><div key={value}><span>0{i+1}</span><strong>{value}</strong></div>)}</div>
      </div></section>
      <section className="objectives"><div className="container-shell objectives-grid">
        <div><p className="eyebrow">Our Objectives</p><h2 className="display-heading">Building pathways for participation.</h2></div>
        <ol>{["Build confidence, life skills and leadership capacity among women and girls.","Support access to practical digital, technical and livelihood skills.","Provide guidance, counselling, mentorship and personal-development opportunities.","Create safe spaces for learning, discussion and mutual support.","Promote health awareness, including sexual and reproductive health and rights education.","Develop partnerships with organizations supporting the organization's mission."].map((item)=><li key={item}>{item}</li>)}</ol>
      </div></section>
      <section className="section-space"><div className="container-shell leadership">
        <div className="leader-heading"><p className="eyebrow">Leadership</p><h2 className="display-heading">Organization leadership.</h2></div>
        <div className="leader-grid">{leaders.map(([name,role])=><article key={name}><div className="portrait"><span>{name.split(" ").map(w=>w[0]).slice(0,2).join("")}</span></div><h3>{name}</h3><p>{role}</p></article>)}</div>
      </div></section>
      <Cta />
      <style>{`
        .about-grid,.values-grid,.objectives-grid { display:grid; grid-template-columns:1fr 1fr; gap:80px; } h2 { font-size:clamp(52px,6vw,78px); margin:16px 0 0; } .copy { padding-top:36px; } .copy p { font-size:16px; line-height:1.9; }
        .statement { background:var(--forest); color:white; padding:100px 0; } .statement-grid { display:grid; grid-template-columns:1fr 1fr; gap:80px; } .statement article { border-top:1px solid rgba(224,200,192,.35); padding-top:28px; } .statement h2 { color:white; font-size:58px; } .statement article p:last-child { line-height:1.85; } .statement .eyebrow { color:var(--blush); }
        .value-list { border-top:1px solid var(--blush); } .value-list div { display:grid; grid-template-columns:70px 1fr; align-items:center; border-bottom:1px solid var(--blush); padding:17px 0; } .value-list span { color:var(--taupe); font-size:11px; } .value-list strong { color:var(--forest); font-family:var(--font-display); font-size:30px; }
        .objectives { background:var(--cream); padding:100px 0; } .objectives ol { counter-reset:item; list-style:none; margin:0; padding:0; } .objectives li { counter-increment:item; display:grid; grid-template-columns:44px 1fr; gap:12px; border-bottom:1px solid var(--blush); padding:18px 0; line-height:1.7; } .objectives li::before { content:"0" counter(item); color:var(--taupe); font-size:11px; font-weight:800; }
        .leader-heading { display:flex; align-items:end; justify-content:space-between; border-bottom:1px solid var(--blush); padding-bottom:24px; } .leader-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-top:32px; } .leader-grid article { border-bottom:1px solid var(--blush); } .portrait { height:260px; background:var(--blush); display:grid; place-items:center; } .portrait span { width:90px; height:90px; border:1px solid var(--forest); border-radius:50%; display:grid; place-items:center; color:var(--forest); font-family:var(--font-display); font-size:36px; } .leader-grid h3 { color:var(--forest); font-family:var(--font-display); font-size:24px; line-height:1.1; margin:18px 0 6px; } .leader-grid p { color:var(--taupe); font-size:11px; font-weight:800; margin-bottom:18px; }
        @media(max-width:800px){ .about-grid,.values-grid,.objectives-grid,.statement-grid{grid-template-columns:1fr;gap:36px}.leader-grid{grid-template-columns:1fr 1fr}.portrait{height:220px}}
        @media(max-width:520px){ .leader-grid{grid-template-columns:1fr}.portrait{height:260px}.statement h2{font-size:48px}}
      `}</style>
    </>
  );
}
