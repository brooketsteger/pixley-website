import type { Metadata } from "next";
import Link from "next/link";
import AnswerPage, { Section, type Faq } from "@/components/AnswerPage";

const PATH = "/block-youtube-shorts-for-kids";
const URL = `https://usepixley.com${PATH}`;
const DESCRIPTION =
  "How to block YouTube Shorts for kids: YouTube's Shorts feed limit, iPhone Screen Time, and Pixley, where you turn Shorts off, approve every channel and leave out the algorithm.";

export const metadata: Metadata = {
  title: "How to Block YouTube Shorts for Kids",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "How to Block YouTube Shorts for Kids", description: DESCRIPTION, url: URL },
};

const FAQS: Faq[] = [
  {
    q: "Can you turn off YouTube Shorts completely in the YouTube app?",
    a: "Close to it. On a supervised account, a parent can set the daily Shorts feed limit to zero in YouTube's Family Center, which stops the Shorts feed from scrolling. On a regular account the limit can also be set to zero, but whoever is watching can dismiss it.",
  },
  {
    q: "Does blocking Shorts turn off the YouTube algorithm?",
    a: "No. The Shorts feed limit only covers the Shorts feed. YouTube can still recommend regular videos, including from channels you haven't chosen. In Pixley there are no recommended videos, with Shorts on or off.",
  },
  {
    q: "Can iPhone Screen Time block only YouTube Shorts?",
    a: "No. Screen Time can limit or block the whole YouTube app or website, but it can't tell Shorts apart from regular videos.",
  },
  {
    q: "How do I block YouTube Shorts but keep regular YouTube videos?",
    a: "In Pixley you can switch Shorts off and keep long-form videos from the YouTube channels you've approved. You can also keep Shorts and set a daily time limit instead.",
  },
  {
    q: "Is it bad to let kids watch Shorts at all?",
    a: "That's a family decision. Some parents want Shorts gone, others are happy with a short daily limit from channels they trust. Pixley supports both.",
  },
];

export default function Page() {
  return (
    <AnswerPage
      path={PATH}
      eyebrow="Guide for parents"
      title="How to block YouTube Shorts for kids"
      updated="December 2026"
      faqs={FAQS}
      answer={
        <p>
          If your child has a supervised YouTube account, set the daily Shorts
          feed limit to zero in YouTube&rsquo;s Family Center. That stops the
          Shorts feed, but YouTube&rsquo;s algorithm still recommends other
          videos. To turn Shorts off and choose exactly which channels your
          child can watch, use an app like Pixley.
        </p>
      }
    >
      <Section id="option-youtube" title="Option 1: YouTube's Shorts feed limit">
        <p>
          On a supervised account, parents can set a daily limit on the Shorts
          feed, including zero:
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open YouTube with your own linked parent account.</li>
          <li>Go to You, then Settings, then Family Center.</li>
          <li>Select your child&rsquo;s account and tap Time management.</li>
          <li>Set the daily Shorts feed limit to zero.</li>
        </ol>
        <p>
          Once the limit is reached, your child can&rsquo;t scroll the Shorts
          feed for the rest of the day. If they use a regular account
          instead, the limit is only a reminder they can dismiss.
        </p>
      </Section>

      <Section id="what-is-left" title="What YouTube's limit doesn't change">
        <p>
          Blocking the Shorts feed doesn&rsquo;t change who picks the videos.
          In the main YouTube app, the algorithm still recommends what to
          watch, and there&rsquo;s no way to allow only the channels
          you&rsquo;ve approved. More on that in{" "}
          <Link href="/youtube-without-the-algorithm" className="text-coral hover:underline">
            how to let kids watch YouTube without the algorithm
          </Link>
          .
        </p>
      </Section>

      <Section id="option-screen-time" title="Option 2: iPhone and iPad Screen Time">
        <p>
          Apple&rsquo;s Screen Time can set an app limit on YouTube or block
          it entirely. It can&rsquo;t separate Shorts from regular videos, so
          blocking Shorts this way means blocking YouTube.
        </p>
      </Section>

      <Section id="option-pixley" title="Option 3: Use Pixley">
        <p>
          Pixley is an app where kids watch YouTube videos and Shorts only
          from channels their parent has approved. Shorts are their own tab,
          so you can:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Turn Shorts off completely and keep long-form videos.</li>
          <li>Keep Shorts but set a daily time limit.</li>
          <li>Set separate limits for regular videos.</li>
          <li>Lock the settings with a parent PIN.</li>
        </ul>
        <p>
          Because every Short comes from a channel you approved, there&rsquo;s
          no algorithm deciding what your child sees. The same goes for
          regular videos.
        </p>
      </Section>

      <Section id="steps" title="How to turn off Shorts in Pixley">
        <ol className="list-decimal space-y-2 pl-6">
          <li>Download Pixley from the App Store and sign in with Apple or Google.</li>
          <li>Open the Parents tab and approve channels, or turn on a Pixley List like Science or LEGO.</li>
          <li>In the parent controls, turn Shorts off, or set a daily Shorts time limit.</li>
          <li>Set a parent PIN so the settings stay in your hands.</li>
        </ol>
      </Section>

      <p className="text-sm">
        YouTube details are from Google&rsquo;s help pages and announcements as
        of December 2026 and may change.
      </p>
    </AnswerPage>
  );
}
