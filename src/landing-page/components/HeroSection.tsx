import { ArrowDown, CodeXml, Phone } from "lucide-react";
import { CallbackForm, CallLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

export function HeroSection() {
  return (
    <section className={s.hero} aria-labelledby="campaign-title">
      <link rel="preload" href="/landing-page/waves-mobile.webp" as="image" media="(max-width: 767px)" fetchPriority="high" />
      <link rel="preload" href="/landing-page/waves.webp" as="image" media="(min-width: 768px)" fetchPriority="high" />
      <div className={s.wrap}>
        <div className={s.pitch}>
          <p className={s.badge}><CodeXml size={18} /> Software & digital solutions</p>
          <h1 id="campaign-title">Custom software,<br /> websites & apps<br /> <span>for your business.</span></h1>
          <p className={s.copy}>From ERP systems to online stores and digital marketing, Symbosys helps businesses across India manage operations and reach new customers.</p>
          <div className={s.actions}>
            <a href="#services" className={s.primary}>Explore solutions <ArrowDown size={18} /></a>
            <CallLink className={s.secondary}><Phone size={17} /> Call now</CallLink>
          </div>
        </div>
        <CallbackForm id="callback" />
      </div>
    </section>
  );
}
