import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";

export const metadata: Metadata = { title: "Our Impact", description: "Verified training reach and community impact from Nur Al Nisa." };

export default function ImpactPage() {
  return (
    <>
      <PageHero eyebrow="Our Impact" title="Measuring what matters." description="Our impact is grounded in verified reach, practical learning and opportunities for women and girls to participate." image="/g.jpg" imageAlt="Women holding certificates at a community training event" fit="contain" position="center 35%" />
      <section className="metrics section-space"><div className="container-shell metric-grid">
        <article><strong>51</strong><p>girls reached through beauty and livelihood skills training across two cohorts.</p></article>
        <article><strong>31</strong><p>girls reached through sexual and reproductive health and rights training.</p></article>
      </div></section>
      <section className="section-space"><div className="container-shell impact-areas">
        <div className="area-heading"><p className="eyebrow">Areas of Progress</p><h2 className="display-heading">Skills. Confidence. Community.</h2></div>
        <div className="area-list"><article><span>01</span><h3>Skills development</h3><p>Practical learning across livelihood, digital and life-skill areas.</p></article><article><span>02</span><h3>Women’s empowerment</h3><p>Confidence-building, leadership learning and supportive spaces.</p></article><article><span>03</span><h3>Community engagement</h3><p>Awareness, outreach and collaboration with families and partners.</p></article></div>
      </div></section>
      <section className="stories"><div className="container-shell story-grid"><div><p className="eyebrow">Participant Stories</p><h2 className="display-heading">Stories to be shared with care.</h2></div><div className="empty-story"><span>Published participant stories will appear here once approved by the organization.</span></div></div></section>
      <section className="photo-grid section-space"><div className="container-shell">
        <div className="photo-heading"><p className="eyebrow">Training Activities</p><h2 className="display-heading">Learning in community.</h2></div>
        <div className="photos">
          <div><Image src="/f.jpg" alt="Participants displaying certificates together" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/grad.jpg" alt="Women gathered with their training certificates" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/h.jpg" alt="Women seated together in a community space" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/l.jpg" alt="Women and girls taking part in an outdoor group activity" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/b.jpg" alt="Henna designs on a participant's feet" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/r.jpg" alt="Henna designs on a participant's hands" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/ment.jpg" alt="Women learning together with a laptop" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/s.jpg" alt="Women gathered in a community learning discussion" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
          <div><Image src="/learn.jpg" alt="Women attending a learning session in a community space" fill quality={90} sizes="(max-width:800px) 100vw,33vw"/></div>
        </div>
      </div></section>
      <Cta />
      <style>{`
        .metric-grid{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--blush);border-bottom:1px solid var(--blush)}.metric-grid article{min-height:300px;padding:48px}.metric-grid article+article{border-left:1px solid var(--blush)}.metric-grid strong{color:var(--forest);font-family:var(--font-display);font-size:120px;line-height:1}.metric-grid p{max-width:390px;line-height:1.8}
        .impact-areas{display:grid;grid-template-columns:.8fr 1.2fr;gap:80px}.area-heading h2{font-size:68px;margin:16px 0}.area-list{border-top:1px solid var(--blush)}.area-list article{display:grid;grid-template-columns:50px 1fr 1fr;align-items:start;border-bottom:1px solid var(--blush);padding:24px 0}.area-list span{color:var(--taupe);font-size:11px}.area-list h3{color:var(--forest);font-family:var(--font-display);font-size:28px;margin:0}.area-list p{margin:4px 0 0;line-height:1.7}
        .stories{background:var(--blush);padding:90px 0}.story-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px}.story-grid h2{font-size:68px;margin:16px 0}.empty-story{min-height:240px;border:1px solid rgba(88,72,64,.25);display:grid;place-items:center;padding:40px;text-align:center}.empty-story span{max-width:330px;font-size:13px;line-height:1.8}
        .photo-heading{display:flex;justify-content:space-between;align-items:end;margin-bottom:34px}.photo-heading h2{font-size:68px;margin:0}.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.photos div{height:390px;position:relative;overflow:hidden;background:var(--cream)}.photos img{object-fit:contain;object-position:center;transition:transform .35s ease}.photos div:hover img{transform:none}
        @media(max-width:800px){.metric-grid,.impact-areas,.story-grid{grid-template-columns:1fr}.metric-grid article+article{border-left:0;border-top:1px solid var(--blush)}.area-list article{grid-template-columns:40px 1fr}.area-list p{grid-column:2}.photo-heading{display:block}.photos{grid-template-columns:1fr}.photos div{height:320px}}
      `}</style>
    </>
  );
}
