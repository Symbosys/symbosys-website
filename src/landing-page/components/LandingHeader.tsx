"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { CallLink, RequestLink } from "./CallbackForm";
import s from "../styles/landing.module.css";

const links = ["About", "Services", "Products", "Industries", "FAQ"];

export function LandingHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className={s.header} onKeyDown={e => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className={s.wrap}>
        <Link href="/" prefetch={false} aria-label="Symbosys home">
          <Image src="/company/newlog.webp" priority width={188} height={47} className={s.logo} alt="Symbosys" />
        </Link>
        <nav id="campaign-nav" aria-label="Sections" data-open={open}>
          {links.map(label => <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className={s.headerActions} onClick={() => setOpen(false)}>
          <CallLink><Phone size={17} /><span>+91 9122010150</span></CallLink>
          <RequestLink className={s.primary}>Request a callback <ArrowUpRight size={18} /></RequestLink>
        </div>
        <button ref={toggle} type="button" aria-controls="campaign-nav" aria-expanded={open} aria-label="Navigation menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
