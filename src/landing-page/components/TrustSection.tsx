import { Blocks, Layers3, Building2, MapPin } from "lucide-react";
import { products } from "../data/products";
import { services } from "../data/services";
import { industries } from "../data/industries";
import s from "../styles/landing.module.css";

const items = [
  { icon: Layers3, value: services.reduce((n, g) => n + g.entries.length, 0), label: "Service categories", href: "#services" },
  { icon: Blocks, value: products.reduce((n, g) => n + g.entries.length, 0), label: "Digital solutions", href: "#products" },
  { icon: Building2, value: industries.length, label: "Industries served", href: "#industries" },
  { icon: MapPin, value: "Pan-India", label: "From Ranchi, Jharkhand", href: "#about" },
];

export function TrustSection() {
  return (
    <nav className={s.trust} aria-label="Our capabilities">
      <div className={s.wrap}>
        {items.map(({ icon: Icon, value, label, href }) => (
          <a key={label} href={href}>
            <span><Icon strokeWidth={1.7} /></span>
            <div><strong>{value}</strong>{label}</div>
          </a>
        ))}
      </div>
    </nav>
  );
}
