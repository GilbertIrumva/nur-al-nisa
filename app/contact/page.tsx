import type { Metadata } from "next";
import { Mail, MapPin, Phone, Link as LinkIcon } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Nur Al Nisa by email, phone or WhatsApp." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Start a conversation." description="We welcome questions, partnership enquiries and opportunities to connect with our community." image="/u.jpg" imageAlt="Community members meeting around a table with laptops" fit="contain" position="center" />
      <section className="section-space"><div className="container-shell contact-grid">
        <div className="contact-details">
          <p className="eyebrow">Get in Touch</p>
          <h2 className="display-heading">We would be glad to hear from you.</h2>
          <div className="detail-list">
            <a href="mailto:nuralnisa890@gmail.com"><Mail size={18}/><div><span>Email</span><strong>nuralnisa890@gmail.com</strong></div></a>
            <a href="tel:+254769458066"><Phone size={18}/><div><span>Telephone / WhatsApp</span><strong>+254 769 458 066</strong></div></a>
            <a href="https://wa.me/254769458066" target="_blank" rel="noreferrer"><Phone size={18}/><div><span>WhatsApp</span><strong>Send a message</strong></div></a>
            <a href="https://www.linkedin.com/company/nur-al-nisa/" target="_blank" rel="noreferrer"><LinkIcon size={18}/><div><span>LinkedIn</span><strong>Nur Al Nisa</strong></div></a>
            <div className="address"><MapPin size={18}/><div><span>Physical Address</span><strong>Kakuma 3, Zone 1, Block 12<br/>Kakuma, Turkana County, Kenya</strong></div></div>
            <div className="address"><Mail size={18}/><div><span>Postal Address</span><strong>01-30501</strong></div></div>
          </div>
        </div>
        <div className="form-panel"><p className="eyebrow">Send a Message</p><ContactForm/></div>
      </div></section>
      <style>{`
        .contact-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:90px}.contact-details h2{font-size:64px;margin:16px 0 36px}.detail-list{border-top:1px solid var(--blush)}.detail-list>a,.detail-list>.address{display:flex;gap:16px;border-bottom:1px solid var(--blush);padding:18px 0}.detail-list svg{color:var(--taupe);margin-top:4px}.detail-list div{display:grid}.detail-list span{color:var(--taupe);font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.detail-list strong{color:var(--forest);font-size:13px;line-height:1.7;margin-top:4px}.form-panel{background:var(--cream);padding:48px}.form-panel>.eyebrow{margin:0 0 28px}@media(max-width:800px){.contact-grid{grid-template-columns:1fr;gap:50px}.contact-details h2{font-size:52px}.form-panel{padding:32px 24px}}
      `}</style>
    </>
  );
}
