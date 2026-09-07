import Link from "next/link";
import { Newspaper } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import CtaBanner from "@/components/common/CtaBanner";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { POSTS_QUERY } from "@/sanity/lib/queries";

export const metadata = {
  title: "Blog",
  description:
    "Engineering notes, product-building lessons, and behind-the-scenes writeups from the Better Okay team.",
  alternates: { canonical: "/blog" },
};

// Revalidate periodically so new posts published in Sanity Studio show up
// without a full redeploy.
export const revalidate = 60;

async function getPosts() {
  try {
    return await client.fetch(POSTS_QUERY);
  } catch {
    // Sanity project not reachable (e.g. env vars not set yet) — fail soft.
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <PageHero
        crumb="Blog"
        eyebrow="From the Team"
        title="Engineering Notes & Product Lessons"
        description="Writeups on the systems we build, the decisions behind them, and what we learn shipping software for clients."
      />

      <section className="bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          {posts.length === 0 ? (
            <div className="flex flex-col items-center text-center gap-4 py-20 border border-dashed border-zinc-200 rounded-3xl">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <Newspaper className="w-6 h-6 text-zinc-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900">No posts published yet</h2>
              <p className="text-zinc-500 max-w-md font-normal">
                We&apos;re just getting the blog started. Publish your first post from{" "}
                <Link href="/studio" className="text-purple-600 hover:underline">
                  the Studio
                </Link>{" "}
                and it&apos;ll show up here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-zinc-200 overflow-hidden hover:border-zinc-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN already serves optimized, correctly-sized images via urlFor()
                      <img
                        src={urlFor(post.coverImage).width(800).height(500).url()}
                        alt={post.coverImage.alt || post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-300">
                        <Newspaper className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    {post.categories?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {post.categories.map((cat) => (
                          <span
                            key={cat.slug}
                            className="text-[10px] tracking-widest uppercase font-bold px-2 py-0.5 rounded text-purple-700 bg-purple-50 border border-purple-100"
                          >
                            {cat.title}
                          </span>
                        ))}
                      </div>
                    )}
                    <h2 className="text-lg font-bold text-zinc-900 tracking-tight leading-snug group-hover:text-purple-700 transition-colors">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-zinc-500 font-normal leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mt-auto pt-2">
                      {post.author?.name && <span>{post.author.name}</span>}
                      {post.author?.name && post.publishedAt && <span>&middot;</span>}
                      {post.publishedAt && (
                        <time dateTime={post.publishedAt}>
                          {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </time>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
