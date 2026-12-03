import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { audiences } from "@/lib/marketing-data";

function PromoCard({
  symbol,
  title,
  emphasis,
  className = "",
}: {
  symbol: string;
  title: string;
  emphasis: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2rem] border border-white/80 bg-white/85 p-5 shadow-[0_24px_70px_rgba(75,31,160,0.13)] backdrop-blur-xl ${className}`}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#efe7ff] text-2xl font-bold text-[#6a2fd0] shadow-sm">
        {symbol}
      </div>
      <p className="text-[1.35rem] font-extrabold leading-tight tracking-[-0.04em] text-[#151c30]">
        {title}
      </p>
      <p className="mt-1 text-[1.35rem] font-extrabold leading-tight tracking-[-0.04em] text-[#6a2fd0]">
        {emphasis}
      </p>
      <div className="mt-5 h-7 rounded-full bg-gradient-to-r from-[#f5f0ff] via-[#e5d6ff] to-[#cab0ff]" />
    </div>
  );
}

// Homepage promotional hero.
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f3ff]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[4%] top-24 h-28 w-28 rounded-full bg-gradient-to-br from-white via-[#d9c5ff] to-[#6a2fd0] opacity-70 blur-[1px]" />
        <div className="absolute right-[4%] top-20 h-16 w-16 rounded-full bg-gradient-to-br from-white via-[#e8dcff] to-[#7a3fe0] opacity-80 shadow-[0_20px_45px_rgba(75,31,160,0.24)]" />
        <div className="absolute bottom-14 left-[3%] h-20 w-20 rounded-full bg-[#6a2fd0] opacity-20 blur-[2px]" />
        <div className="absolute bottom-14 right-[3%] h-24 w-24 rounded-full bg-[#4b1fa0] opacity-20 blur-[2px]" />
        <div className="absolute inset-x-0 bottom-0 h-44 claude-grid opacity-60" />
      </div>

      <div className="relative mx-auto max-w-[1700px] px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d8c8ff] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6a2fd0] shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Instagram DM automation
          </div>


        </div>
        <div className="c2dm-headline mt-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-[-0.045em] text-[#151c30] sm:text-6xl lg:text-7xl">
            <span className="sr-only">Automatically DM people who comment on your Instagram Reels</span>
            <input type="checkbox" id="c2dm-headline-pause" className="c2dm-headline-pause" />
            <label htmlFor="c2dm-headline-pause" className="c2dm-headline-label">Pause moving headline</label>
            <span className="c2dm-headline-window" aria-hidden="true">
              <span className="c2dm-headline-track">
                <span className="c2dm-headline-copy">Automatically DM people who comment on your{" "}<span className="text-[#6a2fd0]">Instagram Reels</span></span>
                <span className="c2dm-headline-copy">Automatically DM people who comment on your{" "}<span className="text-[#6a2fd0]">Instagram Reels</span></span>
              </span>
            </span>
            <span className="c2dm-headline-static" aria-hidden="true">Automatically DM people who comment on your{" "}<span className="text-[#6a2fd0]">Instagram Reels</span></span>
          </h1>
        </div>
        <div className="relative mx-auto max-w-5xl text-center">

          <p
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-[#5b6378] sm:text-xl"
          >
            Connect your Instagram account, choose a keyword for a Reel or post, and write your reply. When someone comments that keyword, Comment2DM automatically sends them a private DM.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/register">
              <Button size="lg">
                Create Account
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#reels">
              <Button variant="secondary" size="lg">
                <Play className="h-4 w-4" />
                Watch Reels
              </Button>
            </Link>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#414b61]"
          >
            {audiences.map((audience) => (
              <span key={audience} className="font-medium">{audience}</span>
            ))}
          </div>

          <section aria-label="Comment2DM platform benefits and offer" className="mt-10">
            <input type="checkbox" id="c2dm-benefits-pause" className="c2dm-benefits-pause" />
            <label htmlFor="c2dm-benefits-pause" className="c2dm-benefits-label">Pause card animation</label>
            <div className="c2dm-benefits-grid mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
              <article className="c2dm-benefit rounded-2xl border border-[#438c71] bg-[#152c29] p-5 text-center shadow-lg">
                <span aria-hidden="true" className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#204638] text-2xl font-bold text-[#a7f3d0]">✓</span>
                <h2 className="mt-3 text-lg font-bold leading-snug text-[#a7f3d0]">Meta-Approved Automation</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#e0f5ed]">Powered by Meta&apos;s approved production permissions.</p>
              </article>
              <article className="c2dm-benefit rounded-2xl border border-[#9670c8] bg-[#29203e] p-5 text-center shadow-lg">
                <span aria-hidden="true" className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#493567] text-2xl font-bold text-[#e1ceff]">◎</span>
                <h2 className="mt-3 text-lg font-bold leading-snug text-[#e1ceff]">Turn Comments into Conversations</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#eee4ff]">Automated DMs for Instagram Business and Creator accounts.</p>
              </article>
              <article className="c2dm-benefit rounded-2xl border border-[#cf81ba] bg-[#38233b] p-5 text-center shadow-lg">
                <span aria-hidden="true" className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#603650] text-2xl">🎁</span>
                <h2 className="mt-3 text-lg font-bold leading-snug text-[#f9bde8]">Get 50% OFF for 3 Months</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#f6e0ef]">Follow @comment2dm.ai and comment GREAT on our pinned Instagram post to unlock the offer on your initial paid subscription.</p>
                <a href="https://www.instagram.com/comment2dm.ai/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg border border-[#f0aedc] bg-[#852f76] px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Follow on Instagram <span aria-hidden="true" className="ml-1">→</span></a>
                <p className="mt-2 text-xs leading-relaxed text-[#f6e0ef]">Continuous initial subscription required. Cancelling ends the offer.</p>
              </article>
            </div>
          </section>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <PromoCard symbol="✦" title="Completely free" emphasis="for ONE month" />
            <PromoCard symbol="✓" title="Meta" emphasis="Approved" />
            <PromoCard symbol="◎" title="Direct Login with" emphasis="Insta Account" />
          </div>
        </div>

      </div>
    </section>
  );
}
