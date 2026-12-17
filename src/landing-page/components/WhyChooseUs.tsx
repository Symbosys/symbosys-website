import { CircleCheck } from "lucide-react";
import { RequestLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

const reasons = [
  ["Built around your process", "We map your workflows, user roles and reports before writing code."],
  ["Direct access to specialists", "Discuss design and technical decisions with the people building your product."],
  ["Room to expand", "Add locations, users and integrations as your operations grow."],
  ["Clear, responsive interfaces", "We test everyday tasks on the screens your customers and staff use."],
  ["Regular project reviews", "Review working features and share feedback at agreed milestones."],
  ["Support after launch", "Plan for monitoring, maintenance, fixes and future improvements."],
];

export function WhyChooseUs() {
  return (
    <section className={s.section}>
      <div className={s.wrap + " " + s.reasons}>
        <div>
          <p className={s.label}>Why Symbosys</p>
          <h2>Work directly with your project team.</h2>
          <RequestLink className={s.primary}>Talk to our team</RequestLink>
        </div>
        <div>
          {reasons.map(([title, text]) => (
            <div key={title}><CircleCheck size={22} /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
