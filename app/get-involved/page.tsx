import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Handshake, HeartHandshake, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";

export const metadata: Metadata = { title: "Get Involved", description: "Volunteer, partner and collaborate with Nur Al Nisa." };

const options = [
  {icon: Users,title:"Volunteer with us",copy:"Share time, skills or guidance with a community-based organization committed to women's empowerment.",link:"/contact",action:"Discuss volunteering"},
  {icon: Handshake,title:"Become a partner",copy:"Explore partnership opportunities that advance learning, leadership and community collaboration.",link:"/contact",action:"Start a conversation"},
  {icon: HeartHandshake,title:"Support our programs",copy:"Connect with the organization to understand ways of supporting the mission and program priorities.",link:"/contact",action:"Contact our team"},
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero eyebrow="Get Involved" title="Make possibility collective." description="Whether you volunteer, partner or collaborate, your engagement can help create stronger pathways for women and girls." image="/a.jpg" imageAlt="Women and girls taking part in a group activity outdoors" fit="contain" position="center" />
      <section className="section-space"><div className="container-shell options">{options.map(({icon:Icon,title,copy,link,action})=>(
        <article key={title}><Icon size={34} strokeWidth={1.4}/><h2>{title}</h2><p>{copy}</p><Link className="text-link" href={link}>{action}<ArrowUpRight size={16}/></Link></article>
      ))}</div></section>
      <section className="principles"><div className="container-shell principles-grid"><div><p className="eyebrow">How We Collaborate</p><h2 className="display-heading">Respect. Purpose. Shared progress.</h2></div><div><p>We welcome conversations grounded in mutual respect and a clear commitment to the dignity and empowerment of women and girls.</p><Link className="button-light" href="/contact">Partner With Us</Link></div></div></section>
      <Cta dark />
      <style>{`
        .options{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--blush);border-left:1px solid var(--blush)}.options article{min-height:390px;padding:36px;border-right:1px solid var(--blush);border-bottom:1px solid var(--blush)}.options svg{color:var(--taupe)}.options h2{color:var(--forest);font-family:var(--font-display);font-size:38px;line-height:1.05;margin:70px 0 18px}.options p{line-height:1.8}.principles{background:var(--cream);padding:100px 0}.principles-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:100px}.principles h2{font-size:72px;margin:16px 0}.principles-grid>div:last-child{border-left:1px solid var(--taupe);padding-left:40px}.principles-grid p{line-height:1.9;margin-bottom:28px}@media(max-width:800px){.options{grid-template-columns:1fr}.options article{min-height:300px}.principles-grid{grid-template-columns:1fr;gap:30px}.principles-grid>div:last-child{border-left:0;padding-left:0}}
      `}</style>
    </>
  );
}
