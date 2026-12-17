import { ArrowUpRight, ArrowRight, CodeXml, Megaphone, BriefcaseBusiness } from "lucide-react";
import { services } from "../data/services";
import { RequestLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

const icons = [CodeXml, Megaphone, BriefcaseBusiness];

export function ServicesSection() {
  return (
    <section id="services" className={s.section + " " + s.tinted}>
      <div className={s.wrap}>
        <div className={s.center}>
          <p className={s.label}>Our services</p>
          <h2>What does your business need?</h2>
        </div>
        <div className={s.services}>
          {services.map(({ title, entries }, index) => {
            const Icon = icons[index];
            return (
              <article key={title}>
                <h3><Icon size={27} />{title}</h3>
                {entries.map(([name, slug, detail]) => (
                  <div key={slug}>
                    <a href={"/service/" + slug}>{name}<ArrowUpRight size={17} /></a>
                    <p>{detail}</p>
                    <RequestLink className={s.textLink} interest={name}>
                      <span>Enquire<span className="sr-only"> about {name}</span></span> <ArrowRight size={15} />
                    </RequestLink>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
