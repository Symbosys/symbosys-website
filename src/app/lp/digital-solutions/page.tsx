import type { Metadata } from "next";
import { DigitalSolutions } from "@/landing-page";
import { campaignUrl } from "@/landing-page/lib/config";

const title = "Custom Software, Websites & Apps for Businesses in India | Symbosys";
const description = "Explore Symbosys ERP systems, websites, mobile apps and digital marketing services. Request a callback from our team in Ranchi, India.";

export const metadata: Metadata = {
  metadataBase: new URL("/", campaignUrl),
  title, description,
  alternates: { canonical: campaignUrl },
  robots: { index: false, follow: true },
  openGraph: { type: "website", title, description, url: campaignUrl, siteName: "Symbosys" },
};

export default DigitalSolutions;
