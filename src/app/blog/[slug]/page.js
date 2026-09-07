import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { ArrowLeft } from "lucide-react";
import JsonLd from "@/components/common/JsonLd";
import CtaBanner from "@/components/common/CtaBanner";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { POST_QUERY, POST_SLUGS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60;

async function getPost(slug) {
  try {
    return await client.fetch(POST_QUERY, { slug });
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(POST_SLUGS_QUERY);
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const ogImage = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
  };
}

const portableTextComponents = {
  types: {
    image: ({ value }) => (
      // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN already serves optimized, correctly-sized images via urlFor()
      <img
        src={urlFor(value).width(1400).url()}
        alt={value.alt || ""}
        loading="lazy"
        className="rounded-2xl my-8 w-full"
      />
    ),
  },
  block: {
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold text-zinc-900 tracking-tight mt-12 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-bold text-zinc-900 tracking-tight mt-8 mb-3">{children}</h3>
    ),
    normal: ({ children }) => (
      <p className="text-zinc-600 font-normal leading-relaxed mb-5">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-purple-300 pl-5 italic text-zinc-700 my-6">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-purple-600 hover:underline"
      >
        {children}
      </a>
    ),
  },
};

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleSchema({
          title: post.title,
          excerpt: post.excerpt,
          coverImage: post.coverImage ? urlFor(post.coverImage).width(1200).height(630).url() : undefined,
          publishedAt: post.publishedAt,
          updatedAt: post._updatedAt,
          authorName: post.author?.name,
          slug: post.slug,
        })}
      />

      <article className="bg-white pt-40 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Blog
          </Link>

          {post.categories?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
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

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15] mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 text-sm text-zinc-500 pb-8 mb-8 border-b border-zinc-100">
            {post.author?.name && <span className="font-medium text-zinc-700">{post.author.name}</span>}
            {post.author?.name && publishedDate && <span>&middot;</span>}
            {publishedDate && <time dateTime={post.publishedAt}>{publishedDate}</time>}
          </div>

          {post.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN already serves optimized, correctly-sized images via urlFor()
            <img
              src={urlFor(post.coverImage).width(1400).height(760).url()}
              alt={post.coverImage.alt || post.title}
              className="w-full rounded-2xl mb-10"
            />
          )}

          {post.body && <PortableText value={post.body} components={portableTextComponents} />}
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
