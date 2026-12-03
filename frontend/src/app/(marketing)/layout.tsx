import type { Metadata } from "next";
import Script from "next/script";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { siteConfig } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Instagram DM automation",
    "Instagram keyword trigger",
    "Instagram lead capture",
    "creator tools",
    "social media automation",
  ],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
      <Script
        id="30569290-4ee8-4ff7-b4d1-4160dc097da7"
        className="chatzy_widget_script"
        src="https://chatzy-kb-store.s3.amazonaws.com/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c"
        strategy="lazyOnload"
      />
    </div>
  );
}
