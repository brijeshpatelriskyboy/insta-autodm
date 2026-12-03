import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const srcRoot = join(process.cwd(), "src");

function readSrc(relativePath: string): string {
  return readFileSync(join(srcRoot, relativePath), "utf8");
}

describe("public login and demo lock-down", () => {
  it("does not expose demo credentials on /login or /demo", () => {
    const files = [
      "app/login/page.tsx",
      "app/demo/page.tsx",
      "components/auth/AuthPage.tsx",
    ].map(readSrc);
    for (const source of files) {
      assert.doesNotMatch(source, /demo@comment2dm\.com/i);
      assert.doesNotMatch(source, /demo1234/i);
      assert.doesNotMatch(source, /sign in with demo/i);
    }
    assert.match(readSrc("app/demo/page.tsx"), /redirect\("\/login"\)/);
  });
});

describe("public website truth", () => {
  it("does not advertise a free trial CTA or fake office/chat", () => {
    const marketing = [
      "components/marketing/HeroSection.tsx",
      "components/marketing/CTASection.tsx",
      "components/marketing/PricingSection.tsx",
      "components/marketing/MarketingHeader.tsx",
      "app/(marketing)/pricing/page.tsx",
      "app/(marketing)/contact/page.tsx",
      "app/(marketing)/terms/page.tsx",
      "app/(marketing)/privacy/page.tsx",
      "lib/marketing-data.ts",
    ].map(readSrc);

    for (const source of marketing) {
      assert.doesNotMatch(source, /Start Free Trial/);
      assert.doesNotMatch(source, /No credit card required/i);
      assert.doesNotMatch(source, /hello@comment2dm\.com/);
      assert.doesNotMatch(source, /privacy@comment2dm\.com/);
      assert.doesNotMatch(source, /legal@comment2dm\.com/);
      assert.doesNotMatch(source, /San Francisco/);
    }

    const contact = readSrc("app/(marketing)/contact/page.tsx");
    assert.match(contact, /no live chat/i);
    assert.match(contact, /no dedicated account manager/i);
    assert.match(contact, /ContactForm/);

    const pricing = readSrc("app/(marketing)/pricing/page.tsx");
    assert.doesNotMatch(pricing, /14-day free trial/);
    assert.doesNotMatch(pricing, /launching soon/i);

    const pricingData = readSrc("lib/marketing-data.ts");
    assert.match(pricingData, /name: "Starter"/);
    assert.match(pricingData, /price: 9/);
    assert.match(pricingData, /offerPrice: 4\.5/);
    assert.match(pricingData, /offerPrice: 9\.5/);
    assert.match(pricingData, /offerPrice: 24\.5/);
    assert.match(pricingData, /introductoryMonths: 3/);
    assert.match(pricingData, /name: "Creator"/);
    assert.match(pricingData, /name: "Pro"/);
    assert.match(pricingData, /"5 keyword rules"/);
    assert.match(pricingData, /"1,000 DMs \/ month"/);
    assert.match(pricingData, /"Unlimited keyword rules"/);
    assert.match(pricingData, /"10,000 DMs \/ month"/);
    assert.doesNotMatch(pricingData, /LAUNCH50/);
  });

  it("requires registration consent and labels example dashboard data", () => {
    const auth = readSrc("components/auth/AuthPage.tsx");
    assert.match(auth, /acceptedLegal/);
    assert.match(auth, /validateRegistrationConsent/);
    assert.match(auth, /Terms of Service/);
    assert.match(auth, /Privacy Policy/);

    const demo = readSrc("components/marketing/InteractiveDemoSection.tsx");
    assert.match(demo, /Example \/ illustrative data/);
  });
});

describe("homepage simultaneous benefit cards", () => {
  it("renders all three benefits together with the actual offer requirements", () => {
    const hero = readSrc("components/marketing/HeroSection.tsx");
    assert.match(hero, /Meta-Approved Automation/);
    assert.match(hero, /Turn Comments into Conversations/);
    assert.match(hero, /Get 50% OFF for 3 Months/);
    assert.equal((hero.match(/<article className="c2dm-benefit /g) || []).length, 3);
    assert.match(hero, /grid-cols-1 gap-4 md:grid-cols-3/);
    assert.match(hero, /comment GREAT on our pinned Instagram post/);
    assert.match(hero, /https:\/\/www\.instagram\.com\/comment2dm\.ai\//);
    assert.doesNotMatch(hero, /\{promo\}/);
  });
  it("uses simultaneous CSS motion with pause and reduced-motion support", () => {
    const css = readSrc("app/globals.css");
    assert.match(css, /animation:c2dm-benefit-enter \.7s ease-out both,c2dm-benefit-float 3s ease-in-out \.7s infinite/);
    assert.match(css, /\.c2dm-benefits-pause:checked ~ \.c2dm-benefits-grid \.c2dm-benefit\{animation:none/);
    assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\.c2dm-benefit\{animation:none/);
  });
});

describe("homepage layout and moving headline", () => {
  it("places registration first, features before steps, and all reels last", () => {
    const home = readSrc("app/(marketing)/page.tsx");
    const order = ["<HeroSection />", "<CTASection />", "<FeaturesGrid />", "<HowItWorksSection />", "<PricingSection />", "<FAQSection limit={6} />", "<ReelsSection />"];
    let previous = -1;
    for (const section of order) {
      const position = home.indexOf(section);
      assert.ok(position > previous, section);
      previous = position;
    }
    const hero = readSrc("components/marketing/HeroSection.tsx");
    assert.doesNotMatch(hero, /NO card details/);
    assert.match(hero, /href="#reels"/);
    assert.match(hero, /text-4xl font-extrabold tracking-\[-0\.045em\] text-\[#151c30\] sm:text-6xl lg:text-7xl/);
    assert.match(hero, /Automatically DM people who comment on your Instagram Reels/);
    assert.equal((hero.match(/className="c2dm-headline-copy"/g) || []).length, 2);
    const reels = readSrc("components/marketing/HowItWorksSection.tsx");
    assert.match(reels, /id="reels"/);
    assert.equal((reels.match(/  VIDEO_GUIDES\./g) || []).length, 12);
  });
  it("uses a full-width scrolling lane and a readable static alternative", () => {
    const css = readSrc("app/globals.css");
    assert.match(css, /\.c2dm-headline\{width:100%;min-width:0;max-width:100%\}/);
    assert.match(css, /animation:c2dm-headline-scroll 32s linear infinite/);
    assert.match(css, /to\{transform:translateX\(-50%\)\}/);
    assert.match(css, /\.c2dm-headline-pause:checked ~ \.c2dm-headline-static\{display:block/);
  });
});
