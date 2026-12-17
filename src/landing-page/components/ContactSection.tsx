import { Mail, MapPin, Phone } from "lucide-react";
import { CallbackForm, CallLink } from "./CallbackForm";
import { email } from "../data/services";
import s from "../styles/landing.module.css";

export function ContactSection() {
  return (
    <section className={s.contact} id="contact">
      <div className={s.wrap}>
        <div>
          <p className={s.label}>Get in touch</p>
          <h2>Ready to build your next digital solution?</h2>
          <address>
            <CallLink><Phone /> +91 9122010150</CallLink>
            <a href={"mailto:" + email}><Mail />{email}</a>
            <p><MapPin /> Harmu, Ranchi, Jharkhand, India</p>
          </address>
        </div>
        <CallbackForm id="final-callback" />
      </div>
    </section>
  );
}
