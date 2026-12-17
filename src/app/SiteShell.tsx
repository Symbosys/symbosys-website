"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { Providers } from "@/components/Providers";
import { campaignPath, gaId } from "@/landing-page/lib/config";

export function SiteShell({ children }: { children: React.ReactNode }) {
  // Campaign pages handle consent independently and don't use admin sessions.
  if (usePathname() === campaignPath) return children;

  return (
    <Providers>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <Script id="google-analytics">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');`}
      </Script>
      {children}
    </Providers>
  );
}
