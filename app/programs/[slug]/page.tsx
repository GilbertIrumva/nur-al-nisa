import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { programs } from "@/lib/programs";
import { Cta } from "@/components/cta";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  return { title: program ? program.title : "Program", description: program?.description };
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  if (!program) notFound();
  return (
    <>
      <section className="detail-hero"><div className="container-shell"><Link className="back" href="/programs"><ArrowLeft size={16}/> All Programs</Link><p className="eyebrow">Program {program.number}</p><h1 className="display-heading">{program.title}</h1></div><Image src="/learn.jpg" alt="Women attending a community learning session" fill priority quality={90} sizes="100vw"/></section>
      <section className="section-space"><div className="container-shell detail-grid">
        <div><p className="eyebrow">The Program</p><p className="description">{program.description}</p></div>
        <div className="activities"><h2>Areas of learning</h2>{program.activities.map((activity)=><div key={activity}><Check size={16}/><span>{activity}</span></div>)}</div>
      </div></section>
      {program.slug==="livelihood-economic-empowerment" && <section className="verified"><div className="container-shell verified-grid"><div><p className="eyebrow">Verified Reach</p><h2 className="display-heading">Approximately 51 girls reached</h2></div><div className="cohorts"><div><strong>4 months</strong><span>First beauty training cohort</span></div><div><strong>≈2 months</strong><span>Second beauty training cohort, subject to organizational confirmation</span></div></div></div></section>}
      {program.slug==="srhr" && <section className="verified"><div className="container-shell verified-grid"><div><p className="eyebrow">Verified Reach</p><h2 className="display-heading">Approximately 31 girls reached</h2></div><div className="cohorts"><div><strong>6 weeks</strong><span>SRHR training duration</span></div></div></div></section>}
      <Cta />
      <style>{`
        .detail-hero { background:var(--cream); padding:70px 0 92px; position:relative; overflow:hidden; }.detail-hero img{object-fit:cover;object-position:center 40%;opacity:.2}.detail-hero .container-shell{position:relative;z-index:1}.back{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;margin-bottom:58px}.detail-hero h1{font-size:clamp(62px,8vw,106px);max-width:1000px;margin:16px 0 0}.detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:100px}.description{max-width:560px;font-family:var(--font-display);color:var(--forest);font-size:38px;line-height:1.25}.activities{border-top:1px solid var(--blush)}.activities h2{color:var(--forest);font-size:12px;text-transform:uppercase;letter-spacing:.12em;margin:22px 0}.activities div{display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--blush);padding:16px 0}.activities svg{color:var(--taupe)}.verified{background:var(--forest);color:white;padding:80px 0}.verified-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px}.verified h2{color:white;font-size:62px;margin:16px 0}.verified .eyebrow{color:var(--blush)}.cohorts{display:grid;grid-template-columns:1fr 1fr;gap:20px}.cohorts div{border-left:1px solid var(--blush);padding-left:24px}.cohorts strong{display:block;font-family:var(--font-display);font-size:44px}.cohorts span{display:block;font-size:12px;line-height:1.7;margin-top:8px}@media(max-width:800px){.detail-grid,.verified-grid{grid-template-columns:1fr;gap:40px}.description{font-size:32px}.detail-hero h1{font-size:58px}}
      `}</style>
    </>
  );
}
