import { gaId } from "./config";

const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const hasAds = ads && /^AW-\d+$/.test(ads) && label && /^[\w-]+$/.test(label);
const hasPixel = pixel && /^\d+$/.test(pixel);
const consentKey = "symbosys-lp-measurement";
let active = false;
let initialized = false;

type Tag = (...args: unknown[]) => void;
type Pixel = Tag & { queue: unknown[][]; callMethod?: Tag; loaded: boolean; version: string };
type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Tag;
  fbq?: Pixel;
  _fbq?: Pixel;
};

export function savedChoice() {
  try { return localStorage.getItem(consentKey) === "yes"; }
  catch { return false; }
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function setMeasurement(allowed: boolean, remember = true) {
  if (remember) {
    try { localStorage.setItem(consentKey, allowed ? "yes" : "no"); }
    catch { /* The choice still applies to this visit. */ }
  }
  const w = window as TrackingWindow;
  active = allowed;
  if (!allowed && !initialized) return;
  const storage = allowed ? "granted" : "denied";
  const consent = { ad_storage: storage, analytics_storage: storage, ad_user_data: storage, ad_personalization: "denied" };
  if (initialized) {
    w.gtag?.("consent", "update", consent);
    if (hasPixel) w.fbq?.("consent", allowed ? "grant" : "revoke");
    return;
  }

  initialized = true;
  w.dataLayer ??= [];
  if (!w.gtag) {
    // Google tag consumes the Arguments object from each queued command.
    // eslint-disable-next-line prefer-rest-params
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", consent);
    w.gtag("js", new Date());
    w.gtag("config", gaId, { send_page_view: false });
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + gaId);
  } else {
    w.gtag("consent", "update", consent);
  }
  if (hasAds) w.gtag("config", ads, { send_page_view: false });
  w.gtag("event", "page_view", { send_to: gaId, page_location: location.origin + location.pathname });

  if (hasPixel) {
    if (!w.fbq) {
      const stub: Pixel = Object.assign((...args: unknown[]) => {
        if (stub.callMethod) stub.callMethod(...args);
        else stub.queue.push(args);
      }, { queue: [] as unknown[][], version: "2.0", loaded: true });
      w.fbq = w._fbq = stub;
      loadScript("https://connect.facebook.net/en_US/fbevents.js");
    }
    w.fbq("set", "autoConfig", false, pixel);
    w.fbq("init", pixel);
    w.fbq("track", "PageView");
  }
}

type Event = "form_start" | "call_click" | "file_download" | "product_interest" | "generate_lead";

export function track(event: Event, value?: string) {
  if (!active) return;
  try {
    sendEvent(event, value);
  } catch {
    // A blocked third-party tag must never interrupt a callback or navigation.
  }
}

function sendEvent(event: Event, value?: string) {
  const w = window as TrackingWindow;
  const fields = event === "product_interest" ? { item_name: value } : {};
  w.gtag?.("event", event, { send_to: gaId, ...fields });
  if (event === "generate_lead") {
    if (hasAds) w.gtag?.("event", "conversion", { send_to: ads + "/" + label, transaction_id: value });
    if (hasPixel) w.fbq?.("track", "Lead", {}, { eventID: value });
  } else if (hasPixel) {
    w.fbq?.("trackCustom", event, fields);
  }
}
