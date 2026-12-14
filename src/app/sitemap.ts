import type { MetadataRoute } from "next";
import { DIVISIONS } from "@/data/ecosystem";
import { CASE_STUDIES, NEWS_ARTICLES } from "@/data/corporate";
import { getAllPosts } from "@/lib/blog";
import { BLOG_CATEGORIES } from "@/data/blog-categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://latio.com.vn";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/he-sinh-thai",
    "/ve-latio",
    "/du-an",
    "/tin-tuc",
    "/blog",
    "/tuyen-dung",
    "/lien-he",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.85,
  }));

  const divisionRoutes: MetadataRoute.Sitemap = DIVISIONS.map((division) => ({
    url: `${baseUrl}/he-sinh-thai/${division.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((project) => ({
    url: `${baseUrl}/du-an/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const newsRoutes: MetadataRoute.Sitemap = NEWS_ARTICLES.map((article) => ({
    url: `${baseUrl}/tin-tuc/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts = getAllPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.updated}T08:00:00+07:00`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = BLOG_CATEGORIES.map((c) => ({
    url: `${baseUrl}/blog/chuyen-muc/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...divisionRoutes,
    ...projectRoutes,
    ...newsRoutes,
    ...blogRoutes,
    ...blogCategoryRoutes,
  ];
}
