import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { PrivacyLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

const profiles = [
  { name: "Facebook", href: "https://www.facebook.com/symbosystech/", icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/symbosys/", icon: Instagram },
  { name: "LinkedIn", href: "https://in.linkedin.com/company/symbosys", icon: Linkedin },
  { name: "YouTube", href: "https://www.youtube.com/@Symbosys", icon: Youtube },
];

export function LandingFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <div>
          <Link href="/" prefetch={false} aria-label="Symbosys home"><Image src="/company/newlog-dark.webp" width={180} height={45} alt="Symbosys" /></Link>
          <p>Software, websites, apps and digital marketing from Ranchi, India.</p>
        </div>
        <nav aria-label="Company">
          <a href="/about">About us</a><a href="/our-teams">Our team</a><a href="/working-culture">Working culture</a><a href="/careers">Careers</a>
        </nav>
        <nav aria-label="Explore">
          <a href="#services">Services</a><a href="/products">All products</a><a href="/contact">Contact</a><PrivacyLink />
        </nav>
        <div className="flex gap-4">
          {profiles.map(({name, href, icon: Icon}) => <a key={name} aria-label={name} href={href}><Icon size={21} /></a>)}
        </div>
      </div>
    </footer>
  );
}
