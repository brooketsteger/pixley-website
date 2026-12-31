import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppStoreButton from "@/components/AppStoreButton";
import { APP_STORE_URL } from "@/lib/appstore";

const ONE_LINER =
  "Pixley is an app where kids watch YouTube videos and Shorts only from channels their parent has approved, with time limits, the ability to disable Shorts and no algorithm.";

export const metadata: Metadata = {
  title: "About Pixley",
  description: ONE_LINER,
  alternates: { canonical: "https://usepixley.com/about" },
  openGraph: {
    title: "About Pixley",
    description: ONE_LINER,
    url: "https://usepixley.com/about",
  },
};

const FACTS: { label: string; value: React.ReactNode }[] = [
  { label: "What it is", value: "A kids' video app with parental controls" },
  {
    label: "Founder",
    value: (
      <a
        href="https://www.linkedin.com/in/brookesteger/"
        target="_blank"
        rel="noopener"
        className="text-coral hover:underline"
      >
        Brooke Steger
      </a>
    ),
  },
  { label: "Where videos come from", value: "YouTube channels a parent has approved" },
  { label: "Devices", value: "iPhone and iPad" },
  { label: "Price", value: "Free 7-day trial, then $1.99 a month or $14.99 a year" },
  { label: "Sign in", value: "Apple or Google" },
  { label: "Ads and tracking", value: "No targeted ads. App usage is measured anonymously, only to run and improve Pixley" },
  {
    label: "Contact",
    value: (
      <a href="mailto:support@usepixley.com" className="text-coral hover:underline">
        support@usepixley.com
      </a>
    ),
  },
];

const STEPS = [
  {
    n: "1",
    title: "You pick the channels",
    body: "Turn on Pixley’s curated lists, like Science, Travel or LEGO, or search for the specific YouTube channels you already trust.",
    src: "/screenshots/parents-lists.png",
    alt: "The Pixley Parents panel with toggles for Science, Travel, Minecraft and LEGO lists",
  },
  {
    n: "2",
    title: "Your child sees only those",
    body: "Their Videos and Shorts tabs fill up with what you said yes to, and nothing else. No autoplay into the unknown.",
    src: "/screenshots/videos.png",
    alt: "The Pixley Videos library showing parent-approved videos",
  },
  {
    n: "3",
    title: "You set the pace",
    body: "Give Videos and Shorts their own daily limits, or switch Shorts off entirely. A parent PIN keeps the settings yours.",
    src: "/screenshots/parent-timer.png",
    alt: "The Pixley parent controls for a daily Shorts limit, disabling Shorts and a parent PIN",
  },
];

const LEFT_OUT = [
  { title: "No algorithm", body: "Nothing decides what comes next except you." },
  { title: "No targeted ads", body: "Your child isn’t the product." },
  { title: "No profile of your kid", body: "We measure app usage anonymously to improve Pixley. It’s never tied to your child." },
  { title: "No comments", body: "No strangers, no comment sections, no DMs." },
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: "https://usepixley.com/about",
    name: "About Pixley",
    description: ONE_LINER,
    mainEntity: {
      "@type": "Organization",
      name: "Pixley",
      url: "https://usepixley.com",
      logo: "https://usepixley.com/logo.png",
      description: ONE_LINER,
      email: "support@usepixley.com",
      sameAs: [APP_STORE_URL],
      founder: {
        "@type": "Person",
        name: "Brooke Steger",
        jobTitle: "Founder",
        url: "https://www.linkedin.com/in/brookesteger/",
        sameAs: ["https://www.linkedin.com/in/brookesteger/"],
        description:
          "Technology operator, founder and investor with more than 15 years of experience building and scaling consumer tech companies, including as one of Uber's earliest General Managers.",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Washington",
        },
      },
    },
  };

  return (
    <>
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
        />

        {/* Hero — the one-line answer stays high on the page for search and AI tools */}
        <section className="mx-auto max-w-page px-6 pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-warmbrown">
                About Pixley
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-cocoa md:text-6xl">
                Say yes to screen time.{" "}
                <span className="text-coral">Keep the say over what’s on it.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-warmbrown md:text-xl">
                {ONE_LINER}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <AppStoreButton />
                <a
                  href="#story"
                  className="rounded-full border-2 border-coral px-6 py-3 text-base font-bold text-coral transition-colors hover:bg-coraltint"
                >
                  Read our story
                </a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <Image
                src="/screenshots/shorts.png"
                alt="A National Geographic Kids short playing in the Pixley app"
                width={620}
                height={1286}
                priority
                className="h-auto w-[240px] drop-shadow-2xl md:w-[300px]"
              />
            </div>
          </div>
        </section>

        {/* Founder's note — full-width sand band */}
        <section id="story" aria-labelledby="story-heading" className="bg-sand/60">
          <div className="mx-auto grid max-w-page gap-10 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-28">
            <div>
              <h2 id="story-heading" className="text-sm font-medium uppercase tracking-wide text-warmbrown">
                Why Pixley exists
              </h2>
              <p className="mt-6 text-3xl font-bold leading-snug text-cocoa md:text-4xl">
                &ldquo;I wanted to say yes to <span className="text-coral">this</span>{" "}
                channel, and no to everything else.&rdquo;
              </p>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-warmbrown">
              <p>
                My son is obsessed with how things work. Not cartoons about it.
                Real videos about how the power grid gets electricity to a city,
                and how a treatment plant turns wastewater back into clean water.
                Watching him light up over infrastructure is one of the small joys
                of parenting I never saw coming.
              </p>
              <p>
                That&rsquo;s the screen time I love: a kid following a
                &ldquo;but <em>how</em>?&rdquo; all the way down. The trouble is
                the apps those videos live in. They&rsquo;re built to keep kids
                watching, so a great explainer is followed by autoplay, a
                recommendation that makes you wince, or a comment section
                you&rsquo;d never choose. You get the whole firehose, or nothing.
              </p>
              <p>
                So I built Pixley for the parent in the middle: someone who has
                decided screens are OK, and wants to be the one who decides
                what&rsquo;s on them. Not more screen time or less.{" "}
                <strong className="text-cocoa">Intentional</strong> screen time,
                the kind where you can hand over the iPad and actually relax.
              </p>
              <p>
                <Link
                  href="/blog/why-we-created-pixley"
                  className="font-bold text-coral hover:underline"
                >
                  Read the full story →
                </Link>
              </p>
              <p className="pt-2 font-bold text-cocoa">— Brooke, founder of Pixley</p>
            </div>
          </div>
        </section>

        {/* How it works — three visual steps */}
        <section aria-labelledby="how-heading" className="mx-auto max-w-page px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="how-heading" className="text-3xl font-bold text-cocoa md:text-4xl">
              How Pixley works
            </h2>
            <p className="mt-4 text-lg text-warmbrown">
              A few minutes of setup, then the library is yours.
            </p>
          </div>
          <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
            {STEPS.map((s) => (
              <li key={s.n} className="flex flex-col items-center text-center">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={620}
                  height={1286}
                  className="h-auto w-[220px] drop-shadow-xl"
                />
                <span
                  className="mt-8 flex h-10 w-10 items-center justify-center rounded-full bg-coral text-lg font-bold text-cream"
                  aria-hidden="true"
                >
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl font-bold text-cocoa">{s.title}</h3>
                <p className="mt-2 max-w-xs text-base text-warmbrown">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Left out on purpose — full-width dark band */}
        <section aria-labelledby="left-out-heading" className="bg-cocoa text-cream">
          <div className="mx-auto max-w-page px-6 py-20 md:py-24">
            <h2 id="left-out-heading" className="max-w-2xl text-3xl font-bold md:text-4xl">
              What we left out, on purpose
            </h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {LEFT_OUT.map((item) => (
                <li key={item.title} className="border-t-2 border-coral pt-5">
                  <p className="text-xl font-bold">{item.title}</p>
                  <p className="mt-2 text-base text-sand">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Meet the founder */}
        <section aria-labelledby="founder-heading" className="mx-auto max-w-page px-6 py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
            {/* Swap for a photo: <Image src="/brooke.jpg" … className="h-56 w-56 rounded-full object-cover" /> */}
            <div
              className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-coraltint text-5xl font-bold text-coral md:h-56 md:w-56"
              aria-hidden="true"
            >
              BS
            </div>
            <div>
              <h2 id="founder-heading" className="text-3xl font-bold text-cocoa md:text-4xl">
                Meet the founder
              </h2>
              <div className="mt-5 max-w-3xl space-y-4 text-lg text-warmbrown">
                <p>
                  <strong className="text-cocoa">Brooke Steger</strong> is a
                  technology operator, founder and investor who has spent more
                  than 15 years building and scaling consumer tech companies.
                  She launched UberX in Seattle as one of Uber&rsquo;s earliest
                  General Managers, then led the Pacific Northwest through the
                  company&rsquo;s hypergrowth, running seven states, a $1B+
                  P&amp;L and a large team.
                </p>
                <p>
                  Since then she has co-founded and led venture-backed startups,
                  including an AI-powered real estate marketplace, and served on
                  startup and nonprofit boards. She holds a B.S. in Physics from
                  the University of Washington. Pixley is the first thing she
                  has built for her own kids.
                </p>
                <p>
                  <a
                    href="https://www.linkedin.com/in/brookesteger/"
                    target="_blank"
                    rel="noopener"
                    className="font-bold text-coral hover:underline"
                  >
                    Connect with Brooke on LinkedIn →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The details — quick facts kept as a definition list for AI answer engines */}
        <section aria-labelledby="facts-heading" className="bg-sand/60">
          <div className="mx-auto grid max-w-page gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <h2 id="facts-heading" className="text-3xl font-bold text-cocoa md:text-4xl">
                The details
              </h2>
              <p className="mt-4 text-lg text-warmbrown">
                Everything you&rsquo;d want to know before you download.
              </p>
            </div>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.label} className="rounded-card bg-cream px-5 py-4">
                  <dt className="text-sm font-medium text-warmbrown">{f.label}</dt>
                  <dd className="mt-1 text-base font-medium text-cocoa">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-page px-6 py-20 text-center md:py-24">
          <Image
            src="/logo.png"
            alt="Pixley"
            width={400}
            height={165}
            className="mx-auto h-14 w-auto md:h-16"
          />
          <p className="mt-6 text-2xl font-bold text-cocoa md:text-3xl">
            Where the parent controls the content
          </p>
          <div className="mt-8">
            <AppStoreButton />
          </div>
          <p className="mt-3 text-sm text-warmbrown">Free 7-day trial. For iPhone and iPad.</p>
          <p className="mx-auto mt-16 max-w-2xl text-xs text-warmbrown">
            Pixley is not affiliated with or endorsed by YouTube or Google.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
