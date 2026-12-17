const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function attribution(params: URLSearchParams, allowAds: boolean) {
  const value = (key: typeof campaignKeys[number]) => {
    const raw = params.get(key)?.trim();
    return raw && /^[\p{L}\p{N} ._+~|:/-]{1,120}$/u.test(raw) ? raw : undefined;
  };
  const clickId = (key: string) => {
    const raw = params.get(key);
    return allowAds && raw && /^[a-zA-Z0-9_.~-]{1,256}$/.test(raw) ? raw : undefined;
  };
  return {
    utmSource: value("utm_source"),
    utmMedium: value("utm_medium"),
    utmCampaign: value("utm_campaign"),
    utmContent: value("utm_content"),
    utmTerm: value("utm_term"),
    gclid: clickId("gclid"),
    fbclid: clickId("fbclid"),
  };
}

export function campaignParams(allowAds: boolean) {
  const current = new URLSearchParams(window.location.search);
  const result = new URLSearchParams();
  for (const key of [...campaignKeys, ...(allowAds ? ["gclid", "fbclid"] : [])]) {
    const value = current.get(key);
    if (value && value.length <= 256) result.set(key, value);
  }
  return result.toString();
}
