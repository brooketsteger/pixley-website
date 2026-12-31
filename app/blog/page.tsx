import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllPosts, type BlogPost } from "@/lib/blog";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts from the Pixley team on screen time, parental controls, and building a calmer, parent-approved place for kids to watch.",
  alternates: { canonical: "https://usepixley.com/blog" },
  openGraph: {
    title: "Blog | Pixley",
    description:
      "Thoughts on screen time, parental controls, and parent-approved content for kids.",
    url: "https://usepixley.com/blog",
    type: "website",
  },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogIndexPage() {
  const [latest, ...olderPosts] = await getAllPosts();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-6 py-12 md:py-16">
        <header>
          <h1 className="text-4xl font-bold text-cocoa md:text-5xl">Blog</h1>
          <p className="mt-3 text-lg text-warmbrown">
            Thoughts on screen time, parental controls, and building a calmer
            place for kids to watch.
          </p>
        </header>

        {latest ? (
          <LatestPost post={latest} hasOlderPosts={olderPosts.length > 0} />
        ) : (
          <p className="mt-12 text-warmbrown">
            No posts yet — check back soon.
          </p>
        )}

        {olderPosts.length > 0 && (
          <section
            id="more-posts"
            aria-labelledby="more-posts-heading"
            className="mt-20 scroll-mt-8 border-t border-sand pt-12"
          >
            <h2
              id="more-posts-heading"
              className="text-3xl font-bold text-cocoa md:text-4xl"
            >
              More posts
            </h2>
            <div className="mt-8 space-y-8">
              {olderPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

/**
 * The newest post, shown in full. On wide screens the title stays in view on
 * the left while the post scrolls on the right; on phones they stack.
 */
function LatestPost({
  post,
  hasOlderPosts,
}: {
  post: BlogPost;
  hasOlderPosts: boolean;
}) {
  return (
    <article
      aria-labelledby="latest-post-heading"
      className="mt-10 rounded-card border border-sand bg-white/60 p-6 sm:p-10 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 lg:p-14"
    >
      <div>
        <div className="lg:sticky lg:top-10">
          <p className="text-sm font-medium text-coral">
            Latest post, {formatDate(post.date)}
          </p>
          <h2
            id="latest-post-heading"
            className="mt-3 text-3xl font-bold text-cocoa sm:text-4xl lg:text-5xl lg:leading-tight"
          >
            <Link href={`/blog/${post.slug}`} className="hover:text-coral">
              {post.title}
            </Link>
          </h2>
          {hasOlderPosts && (
            <a
              href="#more-posts"
              className="mt-6 inline-block font-medium text-coral hover:underline"
            >
              See more posts ↓
            </a>
          )}
        </div>
      </div>

      <div
        className="prose-pixley mt-8 min-w-0 text-cocoa lg:mt-0 [&>:first-child]:mt-0"
        // First-party content from the Pixley-owned Substack feed.
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-card border border-sand bg-white/40 transition-shadow hover:shadow-lg md:flex"
    >
      {post.coverImage && (
        <div className="md:w-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt=""
            className="h-56 w-full object-cover md:h-full"
          />
        </div>
      )}
      <div className={`p-8 ${post.coverImage ? "md:w-1/2" : ""}`}>
        <p className="text-sm font-medium text-coral">
          {formatDate(post.date)}
        </p>
        <h3 className="mt-2 text-2xl font-bold text-cocoa group-hover:text-coral md:text-3xl">
          {post.title}
        </h3>
        <p className="mt-3 text-warmbrown">{post.excerpt}</p>
        <span className="mt-4 inline-block font-medium text-coral">
          Read more →
        </span>
      </div>
    </Link>
  );
}
