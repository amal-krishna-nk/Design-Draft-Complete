import { blogPosts } from "@/data/mock";
import { serviceSlugs } from "@/data/servicePages";

const SITE_URL = "https://designdraft.co.in";

// Static pages. Bump `lastmod` when a page's content changes meaningfully.
// Blog posts are added automatically from src/data/mock.js.
const STATIC_PAGES = [
  { path: "/", lastmod: "2026-12-01", changefreq: "weekly", priority: "1.0" },
  { path: "/about", lastmod: "2026-04-29", changefreq: "monthly", priority: "0.8" },
  { path: "/services", lastmod: "2026-12-01", changefreq: "monthly", priority: "0.9" },
  { path: "/projects", lastmod: "2026-04-29", changefreq: "monthly", priority: "0.8" },
  { path: "/builders-in-thrissur", lastmod: "2026-04-29", changefreq: "weekly", priority: "0.9" },
  { path: "/developers-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/architects-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/interior-designers-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/contractors-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/home-developers-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/villa-developers-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/construction-groups-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/designers-in-thrissur", lastmod: "2026-12-01", changefreq: "weekly", priority: "0.9" },
  { path: "/construction-cost-thrissur", lastmod: "2026-04-29", changefreq: "weekly", priority: "0.9" },
  { path: "/builders-in-irinjalakuda", lastmod: "2026-04-29", changefreq: "weekly", priority: "0.8" },
  { path: "/builders-in-chalakudy", lastmod: "2026-04-29", changefreq: "weekly", priority: "0.8" },
  { path: "/builders-in-kodungallur", lastmod: "2026-04-29", changefreq: "weekly", priority: "0.8" },
  { path: "/testimonials", lastmod: "2026-04-29", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", lastmod: "2026-04-29", changefreq: "monthly", priority: "0.8" },
];

const urlEntry = ({ path, lastmod, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

export function buildSitemap() {
  const postEntries = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: post.updated || post.date,
    changefreq: "yearly",
    priority: "0.7",
  }));

  const serviceEntries = serviceSlugs.map((slug) => ({
    path: `/services/${slug}`,
    lastmod: "2026-12-01",
    changefreq: "monthly",
    priority: "0.9",
  }));

  const latestPostDate = postEntries.map((p) => p.lastmod).sort().pop();
  const blogIndex = { path: "/blog", lastmod: latestPostDate, changefreq: "weekly", priority: "0.8" };

  const entries = [...STATIC_PAGES, ...serviceEntries, blogIndex, ...postEntries].map(urlEntry).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.write(buildSitemap());
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
