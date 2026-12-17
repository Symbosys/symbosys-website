import s from "../styles/landing.module.css";

const steps = [
  ["Discovery", "Walk us through the problem, your users and your goals."],
  ["Planning", "Agree on scope, cost, responsibilities and milestones."],
  ["UI/UX design", "Review layouts and try the key user journeys."],
  ["Build & test", "Review working features as we develop and test them."],
  ["Launch & support", "Go live, train your team and arrange ongoing maintenance."],
];

export function WorkProcess() {
  return (
    <section className={s.section + " " + s.tinted}>
      <div className={s.wrap}>
        <p className={s.label}>How we work</p>
        <h2>From idea to rollout</h2>
        <ol className={s.process}>
          {steps.map(([name, description], i) => (
            <li key={name}><span>0{i+1}</span><h3>{name}</h3><p>{description}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
