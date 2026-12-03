import Link from "next/link";
import { ReelPreview } from "./ReelPreview";
import { VIDEO_GUIDES } from "@/lib/video-guides";

const reels = [
  VIDEO_GUIDES.accountSetup,
  VIDEO_GUIDES.keywordTriggers,
  VIDEO_GUIDES.postReelTargeting,
  VIDEO_GUIDES.automaticDms,
  VIDEO_GUIDES.publicReplies,
  VIDEO_GUIDES.followToUnlock,
  VIDEO_GUIDES.analytics,
  VIDEO_GUIDES.activity,
  VIDEO_GUIDES.billing,
  VIDEO_GUIDES.keywordOnePostOrReel,
  VIDEO_GUIDES.keywordOneReelVoice,
  VIDEO_GUIDES.readKeywordRule,
];

export function HowItWorksSection() {
  const steps = [
    { title: "Connect Instagram", description: "Connect your Instagram Business or Creator account." },
    { title: "Choose a Keyword", description: "Set a keyword and write the private reply for your post or Reel." },
    { title: "Send Automated DMs", description: "When a matching comment arrives, Comment2DM sends your configured private reply." },
  ];
  return (
    <section id="how-it-works" className="bg-[#f6f3ff] py-16 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-[#151c30] sm:text-5xl">How It Works</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="min-w-0 rounded-2xl border border-[#d8c8ff] bg-white p-6">
              <p className="text-xl font-extrabold text-[#6a2fd0]">0{index + 1}</p>
              <h3 className="mt-3 text-lg font-bold text-[#151c30]">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#414b61]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReelsSection() {
  return (
    <section id="reels" className="scroll-mt-24 relative overflow-hidden bg-[#f6f3ff] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-24 h-44 w-44 rounded-full bg-[#8545ef]/15 blur-2xl" />
        <div className="absolute -right-20 bottom-20 h-52 w-52 rounded-full bg-[#6a2fd0]/20 blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-52 claude-grid opacity-50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#8545ef]">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#151c30] sm:text-5xl">
            Watch Comment2DM in action
          </h2>
          <Link
            href="/guides/instagram-reels-comment-to-dm"
            className="mt-4 inline-block font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
          >
            Read the Instagram Reel comment-to-DM setup guide
          </Link>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {reels.map((reel, index) => (
            <div
              key={reel.src}
              className="claude-reel-card group relative overflow-hidden rounded-[26px] border-2 border-[#8545ef] bg-[#eee6ff] p-2 shadow-[0_8px_0_#4b1fa0,0_24px_50px_-22px_rgba(75,31,160,.55)]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <ReelPreview
                title={reel.title}
                src={reel.src}
                poster={"poster" in reel ? reel.poster : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
