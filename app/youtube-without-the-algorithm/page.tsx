import type { Metadata } from "next";
import Link from "next/link";
import AnswerPage, { Section, CompareTable, type Faq } from "@/components/AnswerPage";

const PATH = "/youtube-without-the-algorithm";
const URL = `https://usepixley.com${PATH}`;
const DESCRIPTION =
  "How to let kids watch YouTube without the algorithm: what YouTube's own settings can and can't turn off, and how Pixley shows only the channels you approve.";

export const metadata: Metadata = {
  title: "How to Let Kids Watch YouTube Without the Algorithm",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "How to Let Kids Watch YouTube Without the Algorithm",
    description: DESCRIPTION,
    url: URL,
  },
};

const FAQS: Faq[] = [
  {
    q: "Can you turn off the YouTube algorithm?",
    a: "Not with one switch. In the main YouTube app you can clear and turn off watch history, which can remove recommendations from the home page, and you can turn off autoplay. Your child can still search and open videos from channels you haven't chosen.",
  },
  {
    q: "Is there an app that shows only the YouTube channels I choose?",
    a: "Yes. Pixley is an iPhone and iPad app where kids watch YouTube videos and Shorts only from channels their parent has approved. There is no algorithm and there are no recommended videos.",
  },
  {
    q: "Does YouTube Kids use an algorithm?",
    a: "Yes, by default. YouTube says recommended videos in YouTube Kids are selected by its algorithm without human review. Its Approved content only setting is different: your child can watch only the videos, channels and collections you hand-pick, and can't search.",
  },
  {
    q: "Does turning off autoplay stop YouTube recommendations?",
    a: "No. Turning off autoplay stops the next video from starting by itself. It doesn't remove suggested videos.",
  },
  {
    q: "Can kids watch YouTube Shorts without the algorithm?",
    a: "In Pixley, yes. The Shorts tab shows Shorts only from channels you've approved. You can set a daily time limit for Shorts or turn them off completely.",
  },
];

export default function Page() {
  return (
    <AnswerPage
      path={PATH}
      eyebrow="Guide for parents"
      title="How to let kids watch YouTube without the algorithm"
      updated="December 2026"
      faqs={FAQS}
      answer={
        <p>
          YouTube has no single switch that turns its algorithm off. You can
          reduce recommendations by turning off watch history and autoplay, but
          your child can still reach channels you never chose. To take the
          algorithm out completely, use an app like Pixley, where kids see
          YouTube videos and Shorts only from channels you&rsquo;ve approved.
        </p>
      }
    >
      <Section id="difference" title="Reducing the algorithm vs removing it">
        <p>
          YouTube&rsquo;s parental controls let you limit and block. You can
          cap the time, block a channel, or tell YouTube to stop learning from
          what your child watches. The starting point is still all the videos
          allowed at their content level, and it&rsquo;s your job to take
          things away.
        </p>
        <p>
          Pixley starts from the other end. Your child&rsquo;s feed is made up
          of the channels and lists you turn on, and nothing else gets in.
          There&rsquo;s no algorithm choosing for them, because you already
          chose.
        </p>
      </Section>

      <Section id="table" title="What each option does">
        <CompareTable
          columns={["", "Pixley", "YouTube, supervised account", "YouTube Kids"]}
          rows={[
            ["Who decides what's shown", "The parent approves every channel", "YouTube, within a content level you pick", "YouTube, or the parent in Approved content only mode"],
            ["Recommended videos", "None", "Yes. Pausing watch history limits what they're based on", "Yes, by default"],
            ["Your control over channels", "Approve the ones you want", "Block the ones you don't want", "Block, or hand-pick in Approved content only mode"],
            ["Shorts", "Only from approved channels, with a daily limit or an off switch", "Daily limit on the Shorts feed, down to zero", "No separate Shorts setting"],
            ["Price", "$1.99/month or $14.99/year, 7-day free trial", "Free", "Free"],
          ]}
        />
      </Section>

      <Section id="youtube-settings" title="What you can turn off in YouTube">
        <p>
          If your child uses the main YouTube app, these free settings help.
          For a supervised account, you&rsquo;ll find them in YouTube&rsquo;s
          Family Center.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-cocoa">Clear and pause watch history.</strong>{" "}
            New views stop shaping what YouTube recommends. YouTube says
            homepage recommendations are removed when history is off and
            there&rsquo;s no significant history left.
          </li>
          <li>
            <strong className="text-cocoa">Pause search history.</strong>{" "}
            Searches stop shaping recommendations too.
          </li>
          <li>
            <strong className="text-cocoa">Turn off autoplay and autoscroll.</strong>{" "}
            The next video or Short won&rsquo;t start by itself, and your child
            can&rsquo;t turn it back on.
          </li>
          <li>
            <strong className="text-cocoa">Set the Shorts feed limit.</strong>{" "}
            See{" "}
            <Link href="/block-youtube-shorts-for-kids" className="text-coral hover:underline">
              how to block YouTube Shorts for kids
            </Link>
            .
          </li>
        </ul>
        <p>
          What&rsquo;s missing is a way to say &ldquo;only these
          channels.&rdquo; The main YouTube app lets you block channels, but it
          doesn&rsquo;t offer an approved list.
        </p>
      </Section>

      <Section id="youtube-kids" title="What about YouTube Kids?">
        <p>
          YouTube Kids does have a hand-picked mode, called Approved content
          only. If you have a young child and the channels you want are in
          YouTube Kids, it&rsquo;s free and worth trying. Outside that mode,
          YouTube&rsquo;s algorithm picks the recommended videos.
        </p>
        <p>
          Pixley is built around approval from the start. It also works for
          older kids who&rsquo;ve outgrown YouTube Kids, and it gives Shorts
          their own tab, time limit and off switch. See{" "}
          <Link href="/pixley-vs-youtube-kids" className="text-coral hover:underline">
            Pixley vs YouTube Kids
          </Link>
          .
        </p>
      </Section>

      <Section id="pixley" title="How Pixley works without an algorithm">
        <ol className="list-decimal space-y-2 pl-6">
          <li>Download Pixley from the App Store and sign in with Apple or Google.</li>
          <li>
            Search for the YouTube channels you trust, or turn on a Pixley List
            like Science, Travel, Minecraft or LEGO.
          </li>
          <li>
            Your child opens the Videos or Shorts tab and sees only those
            channels. No recommended videos and no comments.
          </li>
          <li>
            Set daily time limits for Videos and Shorts, or turn Shorts off,
            and lock it all with a parent PIN.
          </li>
        </ol>
        <p>
          If a channel changes and you no longer like it, remove it from your
          list. You decide what comes in, and you decide what goes.
        </p>
      </Section>

      <p className="text-sm">
        YouTube and YouTube Kids details are from Google&rsquo;s help pages as
        of December 2026 and may change. Pixley is not affiliated with or
        endorsed by YouTube or Google.
      </p>
    </AnswerPage>
  );
}
