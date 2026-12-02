import type { Metadata } from "next";
import Link from "next/link";
import { VideoGuideCard } from "@/components/help/VideoGuideCard";
import { VIDEO_GUIDES } from "@/lib/video-guides";

const title = "How to Automatically DM People Who Comment on Your Instagram Reels";
const description =
  "Set up Instagram Reel comment-to-DM automation. Connect a professional account, choose a Reel and keyword, write a private reply, and test that it sends.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/instagram-reels-comment-to-dm" },
};

const textLink = "font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900";

export default function InstagramReelsCommentToDmGuide() {
  return (
    <article className="bg-white">
      <header className="border-b border-purple-100 bg-[#f6f3ff]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
          <Link href="/" className={textLink}>Comment2DM home</Link>
          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">
            Connect your Instagram Business or Creator account to Comment2DM, then set a keyword
            and a private reply for one published Reel. When someone leaves a matching comment,
            the rule sends the reply to that person on Instagram.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-10 px-5 py-10 sm:px-8 sm:py-14">
        <section aria-labelledby="setup">
          <h2 id="setup" className="text-2xl font-bold text-slate-900">Set up a keyword DM for one Reel</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-6 leading-relaxed text-slate-700 marker:font-semibold marker:text-brand-700">
            <li>
              <strong className="text-slate-900">Connect Instagram.</strong>{" "}
              In the Comment2DM dashboard, open <strong>Integrations</strong>, select{" "}
              <strong>Connect Instagram</strong>, and follow the Instagram prompts to connect your
              Business or Creator account.
            </li>
            <li>
              <strong className="text-slate-900">Pick your keyword.</strong>{" "}
              Open <strong>Keyword Rules → Add Rule</strong>. Choose <strong>Specific keyword</strong>{" "}
              and enter the word you’ll ask viewers to comment, such as <strong>LITE</strong>.
            </li>
            <li>
              <strong className="text-slate-900">Choose the Reel.</strong>{" "}
              Under <strong>Instagram post</strong>, select the connected account if prompted,
              then pick your published Reel from the list. Check the Reel’s thumbnail or caption
              before saving. The default <strong>All posts across connected accounts (global)</strong>{" "}
              applies the rule to other content too.
            </li>
            <li>
              <strong className="text-slate-900">Write and activate the private reply.</strong>{" "}
              In <strong>DM Message</strong>, give the viewer what you promised or tell them how
              to get it. Leave <strong>Active</strong> checked and select <strong>Create Rule</strong>.
            </li>
          </ol>

          <div className="mt-7">
            <VideoGuideCard {...VIDEO_GUIDES.keywordOneReelVoice} />
          </div>
        </section>

        <section aria-labelledby="example">
          <h2 id="example" className="text-2xl font-bold text-slate-900">Example from Comment2DM’s LITE campaign</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            On its Lite offer post, Comment2DM asks viewers to follow <strong>@comment2dm.ai</strong>{" "}
            and comment <strong>LITE</strong> to receive a private access code. To use the same
            pattern on a Reel, match the wording in your caption to the keyword and deliver the
            promised item in your DM.
          </p>
          <dl className="mt-4 grid gap-4 rounded-2xl border border-purple-100 bg-[#f6f3ff] p-5 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">Example Reel caption</dt>
              <dd className="mt-2 leading-relaxed text-slate-700">
                “Follow @comment2dm.ai and comment LITE to get your private Lite access code.”
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Example private reply</dt>
              <dd className="mt-2 leading-relaxed text-slate-700">
                “Thanks for commenting LITE! Your access code is [your code]. Enter it when you sign up.”
              </dd>
            </div>
          </dl>
          <p className="mt-4 leading-relaxed text-slate-700">
            Eligible first-time users get 30 days of Lite with one Instagram account, two keyword
            rules and 200 DMs.{" "}
            <Link href="/pricing" className={textLink}>See the Lite offer and pricing</Link>.
          </p>
        </section>

        <section aria-labelledby="test">
          <h2 id="test" className="text-2xl font-bold text-slate-900">Test the Reel before promoting it</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Use a different Instagram account to leave a fresh comment with the keyword on the
            selected Reel. Check that account’s inbox for the reply. In your Comment2DM dashboard,
            open <strong>Activity</strong> and look for <strong>Comment received</strong>,{" "}
            <strong>Keyword matched</strong> and <strong>DM sent</strong>.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            If the keyword doesn’t match, check the selected Reel and confirm that the rule is
            active. If Activity shows a failed DM, use the failure reason to decide what to check
            next.
          </p>
        </section>
      </div>
    </article>
  );
}
