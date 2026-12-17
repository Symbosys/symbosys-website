"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, BriefcaseBusiness, Check, ChevronDown, Headset, LoaderCircle, LockKeyhole, Phone, UserRound, X } from "lucide-react";
import { requestCallback } from "../actions/callback";
import { services, phone, email } from "../data/services";
import { products } from "../data/products";
import { callbackFields, unsure } from "../lib/validation";
import { campaignParams } from "../lib/attribution";
import { savedChoice, setMeasurement, track } from "../lib/tracking";
import s from "../styles/landing.module.css";

const initial = { name: "", phone: "", interest: "" };
type Fields = typeof initial;
type Errors = Partial<Fields>;
type Lead = {
  fields: Fields;
  change: (key: keyof Fields, value: string) => void;
  openCallback: (interest?: string) => void;
  privacy: () => void;
  allowed: boolean;
  choose: (allow: boolean) => void;
  errors: Errors;
  busy: boolean;
  status: string;
  submit: (form: HTMLFormElement) => Promise<void>;
};

const LeadContext = createContext<Lead | null>(null);

// Navigation timing describes the original document, even after Next.js route changes.
let firstLandingVisit = true;

function isLandingReload() {
  if (!firstLandingVisit) return false;
  firstLandingVisit = false;
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return navigation?.type === "reload" && new URL(navigation.name).pathname === window.location.pathname;
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [fields, setFields] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [allowed, setAllowed] = useState(false);
  const callbackDialog = useRef<HTMLDialogElement>(null);
  const privacyDialog = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const started = useRef(false);
  const requestId = useRef("");

  useEffect(() => {
    const dialog = callbackDialog.current;
    if (!dialog) return;

    const frame = requestAnimationFrame(() => {
      if (!isLandingReload()) dialog.showModal();
    });
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) dialog?.showModal();
    }
    window.addEventListener("pageshow", onPageShow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", onPageShow);
      dialog.close();
    };
  }, []);

  useEffect(() => {
    function sync() {
      const choice = savedChoice();
      setAllowed(choice);
      setMeasurement(choice, false);
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function choose(allow: boolean) {
    setAllowed(allow);
    setMeasurement(allow);
    privacyDialog.current?.close();
  }

  function openCallback(interest?: string) {
    if (interest) change("interest", interest);
    callbackDialog.current?.showModal();
  }

  function change(key: keyof Fields, value: string) {
    if (pending.current) return;
    if (!started.current && allowed) {
      track("form_start");
      started.current = true;
    }
    requestId.current = "";
    setFields(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    setStatus("");
  }

  async function submit(form: HTMLFormElement) {
    if (pending.current) return;
    const result = callbackFields.safeParse(fields);
    if (!result.success) {
      const issues: Errors = {};
      for (const issue of result.error.issues) issues[issue.path[0] as keyof Fields] ??= issue.message;
      setErrors(issues);
      form.querySelector<HTMLElement>('[name="' + Object.keys(issues)[0] + '"]')?.focus();
      return;
    }
    pending.current = true;
    setBusy(true);
    setStatus("");
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await requestCallback({
        ...result.data, website: new FormData(form).get("website"),
        requestId: requestId.current, allowAds: allowed, campaign: campaignParams(allowed),
      });
      setStatus(response.status);
      if (response.status === "saved") track("generate_lead", requestId.current);
    } catch {
      setStatus("unavailable");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <LeadContext.Provider value={{ fields, errors, status, change, openCallback, allowed, choose, busy, submit, privacy: () => privacyDialog.current?.showModal() }}>
      {children}
      <dialog
        ref={callbackDialog}
        className={s.callbackDialog}
        aria-labelledby="popup-callback-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button type="button" className={s.closeCallback} aria-label="Close callback form" onClick={() => callbackDialog.current?.close()}>
          <X size={22} />
        </button>
        <CallbackForm id="popup-callback" />
      </dialog>
      <dialog className={s.privacy} ref={privacyDialog} aria-labelledby="privacy-title">
        <button type="button" className="float-right p-1" aria-label="Close" onClick={() => privacyDialog.current?.close()}><X /></button>
        <h2 id="privacy-title" className="text-2xl font-bold">Privacy & cookies</h2>
        <p>Symbosys uses your name, mobile number and selected interest to call you about your project. We save your request and campaign details such as source and campaign name in our enquiry system.</p>
        <p>With your permission, we use Google Analytics and configured Google Ads and Meta tags to measure visits and conversions. These tools may use cookies and advertising identifiers. We then also save ad click IDs with your request. We don’t send your form answers to these platforms.</p>
        <p>Measurement is optional. Change your choice here at any time. For questions or to request deletion, email <a href={"mailto:" + email}>{email}</a>.</p>
        <div className="flex flex-wrap gap-3">
          <button className={s.secondary} onClick={() => choose(false)}>Decline optional</button>
          <button className={s.primary} onClick={() => choose(true)}>Allow measurement</button>
        </div>
      </dialog>
    </LeadContext.Provider>
  );
}

export function PrivacyLink() {
  const lead = useContext(LeadContext)!;
  return <button type="button" className="underline underline-offset-2" onClick={lead.privacy}>Privacy & cookies</button>;
}

export function RequestLink({ children, interest, className }: { children: ReactNode; interest?: string; className?: string }) {
  const lead = useContext(LeadContext)!;
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => lead.openCallback(interest)}>
      {children}
    </button>
  );
}

export function CallLink({ children, className }: { children: ReactNode; className?: string }) {
  return <a href={"tel:" + phone} className={className} onClick={() => track("call_click")}>{children}</a>;
}

export function BrochureLink({ children }: { children: ReactNode }) {
  return <a href="/symbosys.pdf" download="Symbosys.pdf" className={s.secondary} onClick={() => track("file_download")}>{children}</a>;
}

const messages: Record<string, string> = {
  limited: "Too many recent requests. Please try again in an hour or call us directly.",
  unavailable: "We couldn’t save your request. Please retry or call us directly.",
  invalid: "Please check the information you entered and try again.",
};

export function CallbackForm({ id }: { id: string }) {
  const lead = useContext(LeadContext)!;
  const { fields, errors, status, busy, change } = lead;
  const saved = status === "saved" || status === "duplicate";
  function control(key: keyof Fields) {
    return {
      id: id + "-" + key, name: key, value: fields[key], disabled: busy,
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? id + "-" + key + "-error" : undefined,
    };
  }

  return (
    <div id={id} className={s.formCard} aria-live="polite">
      {saved ? (
        <div className={s.success} role="status">
          <Check size={36} />
          <h2 id={id + "-title"}>{status === "saved" ? "Callback requested" : "We have your request"}</h2>
          <p>Our team will call {fields.phone} to discuss your project.</p>
          <button type="button" className={s.secondary} onClick={() => change("interest", "")}>Discuss another service</button>
        </div>
      ) : (
        <form noValidate onSubmit={e => { e.preventDefault(); void lead.submit(e.currentTarget); }}>
          <div className={s.formIntro}>
            <div><h2 id={id + "-title"}>Request a callback</h2><p>Tell us what you need. We’ll call you.</p></div>
            <span><Headset size={26} strokeWidth={1.8} /></span>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
          <label htmlFor={id + "-name"}>Full name</label>
          <div className={s.control}>
            <UserRound />
            <input {...control("name")} required autoComplete="name" placeholder="Enter your name" maxLength={80} onChange={e => change("name", e.target.value)} />
          </div>
          {errors.name && <small id={id + "-name-error"}>{errors.name}</small>}
          <label htmlFor={id + "-phone"}>Mobile number</label>
          <div className={s.control}>
            <Phone /><span>+91</span>
            <input {...control("phone")} required type="tel" autoComplete="tel-national" placeholder="10-digit mobile number" maxLength={22} onChange={e => change("phone", e.target.value.replace(/^\+91\s*/, ""))} />
          </div>
          {errors.phone && <small id={id + "-phone-error"}>{errors.phone}</small>}
          <label htmlFor={id + "-interest"}>Interested in</label>
          <div className={s.control}>
            <BriefcaseBusiness />
            <select {...control("interest")} required onChange={e => change("interest", e.target.value)}>
              <option value="" disabled>Select a service or product</option>
              <option>{unsure}</option>
              {[...services, ...products].map(group => (
                <optgroup label={group.title} key={group.title}>
                  {group.entries.map(([title]) => <option key={title}>{title}</option>)}
                </optgroup>
              ))}
            </select>
            <ChevronDown />
          </div>
          {errors.interest && <small id={id + "-interest-error"}>{errors.interest}</small>}
          <label className={s.choice}>
            <input type="checkbox" disabled={busy} checked={lead.allowed} onChange={e => lead.choose(e.target.checked)} />
            Allow optional analytics and ad measurement
          </label>
          <button type="submit" disabled={busy} className={s.primary}>
            {busy ? <>Sending… <LoaderCircle className="animate-spin" /></> : <>Request a callback <ArrowRight size={20} /></>}
          </button>
          {messages[status] && <small role="alert">{messages[status]} <CallLink>Call now</CallLink></small>}
          <div className={s.notice}><LockKeyhole size={13} /> We’ll call about your request. <PrivacyLink /></div>
        </form>
      )}
    </div>
  );
}
