"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "../data/industries";
import { products } from "../data/products";
import { RequestLink } from "./CallbackForm";
import { track } from "../lib/tracking";
import s from "../styles/landing.module.css";

const directory = new Map<string, string>();
for (const group of products) {
  for (const [name, slug] of group.entries) directory.set(slug, name);
}

export function IndustriesSection() {
  const [selected, setSelected] = useState(0);
  const [industry, slug, example] = industries[selected];
  const product = directory.get(slug)!;
  return (
    <section id="industries" className={s.section + " " + s.industries}>
      <div className={s.wrap}>
        <p className={s.label}>Industries we serve</p>
        <h2>See how it works in your industry.</h2>
        <div className={s.industryGrid}>
          <div className={s.chips} role="group" aria-label="Choose your industry">
            {industries.map(([name, id], i) => (
              <button key={name} aria-pressed={i === selected} onClick={() => {
                setSelected(i);
                track("product_interest", directory.get(id));
              }}>{name}</button>
            ))}
          </div>
          <article aria-live="polite">
            <p className={s.label}>{industry} · Use case</p>
            <h3><a href={"/products/" + slug}>{product} <ArrowUpRight className="inline" /></a></h3>
            <p>{example}</p>
            <RequestLink className={s.secondary} interest={product}>Discuss my requirements <ArrowRight size={17} /></RequestLink>
          </article>
        </div>
      </div>
    </section>
  );
}
