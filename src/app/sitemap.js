import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { siteUrl } from "@/lib/site";
import { hireData } from "@/lib/hireData";

const routes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/tech-stack", changeFrequency: "monthly", priority: 0.7 },
  { path: "/process", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ...hireData.map((entry) => ({
    path: `/hire/${entry.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  })),
];

async function getPostRoutes() {
  try {
    const posts = await client.fetch(
      groq`*[_type == "post" && defined(slug.current)]{ "slug": slug.current, "lastModified": _updatedAt }`
    );
    return posts.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
      lastModified: new Date(post.lastModified),
    }));
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const lastModified = new Date();
  const postRoutes = await getPostRoutes();

  return [...routes, ...postRoutes].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: route.lastModified || lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
