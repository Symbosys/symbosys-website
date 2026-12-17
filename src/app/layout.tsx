import type { Metadata } from "next";
import { SiteShell } from "./SiteShell";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import "material-symbols/outlined.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "optional",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "optional"
});

export const metadata: Metadata = {
  title: "Symbosys - Refractive Flow",
  description:
    "Premium IT solutions converting visitors into leads through trust and visual impact. Experience the refractive flow of innovation.",
  icons: {
    icon: "/logo/symbosys.webp",
  },
  verification: {
    google: "Ks_ZfkXUn4vTI5JM4umttV84X-EFLQlZGgZAtKzP_Lc"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo/symbosys.webp" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                  if (mediaQuery.matches) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${geistMono.variable} font-sans antialiased flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300`}
      >
        <SiteShell>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
