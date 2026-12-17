import Image from "next/image";
import { Download } from "lucide-react";
import { BrochureLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

export function AboutSection() {
  return (
    <section id="about" className={s.section}>
      <div className={s.wrap + " " + s.split}>
        <div className={s.infinity}>
          <Image src="/landing-page/infinity.webp" width={1254} height={1254} sizes="(max-width: 800px) 90vw, 540px" alt="" />
        </div>
        <div>
          <p className={s.label}>About Symbosys</p>
          <h2>One team, from first sketch to launch.</h2>
          <p className={s.copy}>Based in Ranchi, Jharkhand, our designers, developers and marketing specialists work directly with businesses across India.</p>
          <p className={s.copy}>We start with how your team works. That might mean connecting an online store to your warehouse, replacing spreadsheets with an ERP or giving customers a faster way to book on mobile.</p>
          <BrochureLink><Download size={18} /> Download company brochure</BrochureLink>
        </div>
      </div>
    </section>
  );
}
