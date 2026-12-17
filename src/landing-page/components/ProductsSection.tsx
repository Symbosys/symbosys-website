"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, LayoutGrid, Monitor, Smartphone } from "lucide-react";
import { products } from "../data/products";
import { track } from "../lib/tracking";
import { RequestLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

const icons = [LayoutGrid, Monitor, Smartphone];

function ProductPreview({ group }: { group: number }) {
  const screens = [
    ["Inventory overview", "Available stock", "1,284", "Items to reorder", "16", "Stock movement"],
    ["Store overview", "Site visits", "3,619", "Orders", "172", "Weekly visitors"],
    ["Business app", "Active leads", "148", "Follow-ups", "32", "New enquiries"],
  ];
  const [title, first, amount, second, count, graph] = screens[group];
  return (
    <figure className={s.preview}>
      <div className={s.screen} aria-hidden="true">
        <div className={s.screenTop}><i /><i /><i /><span>Workspace / {title}</span></div>
        <strong>{title}</strong>
        <div className={s.metrics}>
          <div>{first}<b>{amount}</b></div>
          <div>{second}<b>{count}</b></div>
        </div>
        <p>{graph}</p>
        <div className={s.chart}>
          {[32, 52, 43, 70, 57, 84, 97].map((height, i) => <span key={i} style={{ height: (height - ((i * group * 7) % 25)) + "%" }} />)}
        </div>
        <div className="flex justify-between text-xs">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => <span key={day}>{day}</span>)}</div>
      </div>
      <figcaption>Illustrative dashboard · Sample data</figcaption>
    </figure>
  );
}

export function ProductsSection() {
  const [group, setGroup] = useState(0);
  const [selected, setSelected] = useState(0);
  const category = products[group];
  const [title, slug, description] = category.entries[selected];
  function select(nextGroup: number, index: number) {
    setGroup(nextGroup);
    setSelected(index);
    track("product_interest", products[nextGroup].entries[index][0]);
  }
  return (
    <section id="products" className={s.section}>
      <div className={s.wrap}>
        <p className={s.label}>Product explorer</p>
        <h2>Find a solution that fits.</h2>
        <div className={s.tabs} role="group" aria-label="Product category">
          {products.map((item, i) => {
            const Icon = icons[i];
            return <button key={item.title} aria-pressed={group === i} onClick={() => select(i, 0)}><Icon size={19} />{item.title} ({item.entries.length})</button>;
          })}
        </div>
        <div className={s.productGrid}>
          <div>
            <div className={s.chips} role="group" aria-label={category.title}>
              {category.entries.map(([name], i) => (
                <button key={name} onClick={() => select(group, i)} aria-pressed={selected === i}>
                  {selected === i && <CheckCircle2 size={15} />}{name}
                </button>
              ))}
            </div>
            <div className={s.productDetail} aria-live="polite">
              <h3>{title}</h3>
              <p>{description}</p>
              <div className={s.actions}>
                <RequestLink className={s.primary} interest={title}>Get a quote <ArrowRight size={18} /></RequestLink>
                <a className={s.textLink} href={"/products/" + slug}>View features <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>
          <ProductPreview group={group} />
        </div>
      </div>
    </section>
  );
}
