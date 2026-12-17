import { Plus } from "lucide-react";
import { questions } from "../data/faq";
import s from "../styles/landing.module.css";

export function FAQSection() {
  return (
    <section id="faq" className={s.section + " " + s.tinted}>
      <div className={s.wrap + " " + s.faq}>
        <div><p className={s.label}>FAQ</p><h2>Before you get started</h2></div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question} name="faq">
              <summary>{question}<Plus size={20} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
