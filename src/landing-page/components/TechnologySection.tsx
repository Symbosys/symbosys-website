import Image from "next/image";
import { technology } from "../data/services";
import s from "../styles/landing.module.css";

export function TechnologySection() {
  return (
    <section className={s.section + " " + s.center}>
      <div className={s.wrap}>
        <p className={s.label}>Our technology stack</p>
        <h2>Tools we build with</h2>
        <ul className={s.tech}>
          {technology.map(([name, file]) => (
            <li key={file}>
              {name === "Prisma"
                ? <Image width={102} height={32} src="/teach/prisma-light.svg" alt={name} />
                : <><Image width={34} height={34} src={"/teach/" + file + ".webp"} alt="" />{name}</>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
