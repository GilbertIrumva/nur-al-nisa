import Link from "next/link";
import { Link as LinkIcon, Mail, MapPin, Phone } from "lucide-react";
import { connection } from "next/server";
import { Suspense } from "react";
import { programs } from "@/lib/programs";

async function CopyrightYear() {
  await connection();

  return <>© {new Date().getFullYear()} Nur Al Nisa. All rights reserved.</>;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container-shell footer-grid">
        <div>
          <Link href="/" className="footer-brand" aria-label="Nur Al Nisa home">
            <span>N</span>
            <div><strong>NUR AL NISA</strong><small>LIGHT OF THE WOMEN</small></div>
          </Link>
          <p>Empowering women and girls through knowledge, practical skills, leadership and community support.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/about">About Us</Link>
          <Link href="/impact">Our Impact</Link>
          <Link href="/news">News & Updates</Link>
          <Link href="/get-involved">Get Involved</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h2>Programs</h2>
          {programs.slice(0, 5).map((program) => (
            <Link key={program.slug} href={`/programs/${program.slug}`}>{program.title}</Link>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <a href="mailto:nuralnisa890@gmail.com"><Mail size={15} /> nuralnisa890@gmail.com</a>
          <a href="tel:+254769458066"><Phone size={15} /> +254 769 458 066</a>
          <p><MapPin size={15} /> Kakuma 3, Zone 1, Block 12, Kakuma, Turkana County, Kenya</p>
          <a href="https://www.linkedin.com/company/nur-al-nisa/" target="_blank" rel="noreferrer"><LinkIcon size={15} /> LinkedIn</a>
        </div>
      </div>
      <div className="container-shell copyright">
        <Suspense fallback="© Nur Al Nisa. All rights reserved.">
          <CopyrightYear />
        </Suspense>
      </div>
      <style>{`
        .footer { background: var(--forest); color: rgba(255,255,255,.78); padding-top: 72px; }
        .footer-grid { display: grid; grid-template-columns: 1.55fr .75fr 1fr 1.25fr; gap: 48px; padding-bottom: 64px; }
        .footer-brand { display: flex; align-items: center; gap: 10px; color: white; margin-bottom: 22px; }
        .footer-brand > span { width: 44px; height: 44px; border: 1px solid var(--blush); border-radius: 50%; display: grid; place-items: center; font-family: var(--font-display); font-size: 29px; }
        .footer-brand div { display: grid; } .footer-brand strong { font-family: var(--font-display); font-size: 16px; } .footer-brand small { color: var(--blush); font-size: 8px; letter-spacing: .14em; margin-top: 4px; }
        .footer p { max-width: 310px; line-height: 1.8; font-size: 13px; }
        .footer h2 { color: white; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; margin: 8px 0 20px; }
        .footer-grid > div:not(:first-child) { display: flex; flex-direction: column; gap: 12px; }
        .footer-grid a, .footer-grid p { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; line-height: 1.7; }
        .footer-grid a:hover { color: white; }
        .copyright { border-top: 1px solid rgba(224,200,192,.18); padding-block: 24px; font-size: 11px; }
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .footer-grid { grid-template-columns: 1fr; gap: 36px; } }
      `}</style>
    </footer>
  );
}
