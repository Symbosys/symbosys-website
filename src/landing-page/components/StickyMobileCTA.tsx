"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { CallLink, RequestLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

export function StickyMobileCTA() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (bar.current) bar.current.hidden = visible.size > 0;
    }, { rootMargin: "-70px 0px 0px" });
    const targets = document.querySelectorAll("#callback, #final-callback");
    const observe = () => {
      observer.disconnect();
      visible.clear();
      targets.forEach(card => observer.observe(card.querySelector("button[type=submit]") ?? card));
    };
    observe();
    const changes = new MutationObserver(observe);
    targets.forEach(card => changes.observe(card, { childList: true }));
    return () => { changes.disconnect(); observer.disconnect(); };
  }, []);
  return (
    <div className={s.mobileBar} ref={bar}>
      <CallLink><Phone size={16} /> Call now</CallLink>
      <RequestLink className={s.primary}>Request a callback <ArrowRight size={16} /></RequestLink>
    </div>
  );
}
