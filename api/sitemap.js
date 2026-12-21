// Dynamic XML Sitemap endpoint for Live Local Himalaya
// Serves /sitemap.xml via vercel.json rewrite, combining static routes + live Supabase CMS blog posts.
const { supabaseQuery } = require("./_db");

const BASE_URL = process.env.SITE_URL || "https://himalaya-website-ten.vercel.app";
const DEFAULT_LASTMOD = "2026-12-16";

const CORE_PAGES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/explore", changefreq: "weekly", priority: "0.9" },
  { path: "/stays", changefreq: "weekly", priority: "0.9" },
  { path: "/journeys", changefreq: "weekly", priority: "0.9" },
  { path: "/plan-trip", changefreq: "weekly", priority: "0.9" },
  { path: "/our-story", changefreq: "monthly", priority: "0.8" },
  { path: "/journal", changefreq: "weekly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/sitemap", changefreq: "weekly", priority: "0.5" }
];

const EXPERIENCE_SLUGS = [
  "local-village-stays",
  "nature-walks",
  "stargazing",
  "remote-work",
  "tirthan-local-life",
  "spiti-high-himalayas",
  "kinnaur-food-culture",
  "uttarakhand-village-day"
];

const STAY_SLUGS = [
  "mountain-family-homestay",
  "spiti-valley-cabin",
  "kinnaur-orchard-stay",
  "uttarakhand-forest-retreat"
];

const PACKAGE_SLUGS = [
  "kumaon-explorer",
  "garhwal-explore",
  "valley-of-flowers",
  "char-dham-yatra",
  "tirthan-slow-escape",
  "spiti-land-of-spiti"
];

const DEFAULT_BLOG_POSTS = [
  { slug: "stay-in-local-villages", lastmod: "2026-10-04" },
  { slug: "nature-walks-and-forest-trails", lastmod: "2026-12-19" },
  { slug: "stargazing-nights", lastmod: "2026-12-20" },
  { slug: "remote-work-stays", lastmod: "2026-12-20" },
  { slug: "beyond-the-tourist-trail-kumaon", lastmod: "2026-12-20" },
  { slug: "pahadi-cuisine-explained", lastmod: "2026-12-20" },
  { slug: "discover-life-in-high-himalayas-uttarakhand", lastmod: "2026-12-20" },
  { slug: "sacred-groves-and-traditions", lastmod: "2026-12-20" }
];

function escapeXml(value) {
  return String(value || "").replace(/[<>&'"]/g, function (c) {
    return {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;"
    }[c];
  });
}

function formatDate(dateVal) {
  if (!dateVal) return DEFAULT_LASTMOD;
  const iso = String(dateVal).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : DEFAULT_LASTMOD;
}

function buildUrlNode(loc, lastmod, changefreq, priority) {
  return [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
    `    <changefreq>${escapeXml(changefreq)}</changefreq>`,
    `    <priority>${escapeXml(priority)}</priority>`,
    "  </url>"
  ].join("\n");
}

async function fetchPublishedCmsPosts() {
  try {
    const res = await supabaseQuery(
      "blog_posts?select=slug,published_at,updated_at,is_indexable&status=eq.published&deleted_at=is.null&order=published_at.desc.nullslast"
    );
    if (!res.ok || !Array.isArray(res.data)) return [];
    return res.data.filter(function (post) {
      return post && post.slug && post.is_indexable !== false;
    });
  } catch (err) {
    console.warn("Dynamic sitemap Supabase fetch skipped:", err.message || err);
    return [];
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).send("Method Not Allowed");
  }

  const base = BASE_URL.replace(/\/+$/, "");
  const nodes = [];

  CORE_PAGES.forEach(function (page) {
    nodes.push(buildUrlNode(`${base}${page.path}`, DEFAULT_LASTMOD, page.changefreq, page.priority));
  });

  EXPERIENCE_SLUGS.forEach(function (slug) {
    nodes.push(
      buildUrlNode(`${base}/details?type=experience&slug=${encodeURIComponent(slug)}`, DEFAULT_LASTMOD, "monthly", "0.8")
    );
  });

  STAY_SLUGS.forEach(function (slug) {
    nodes.push(
      buildUrlNode(`${base}/details?type=stay&slug=${encodeURIComponent(slug)}`, DEFAULT_LASTMOD, "monthly", "0.8")
    );
  });

  PACKAGE_SLUGS.forEach(function (slug) {
    nodes.push(
      buildUrlNode(`${base}/details?type=package&slug=${encodeURIComponent(slug)}`, DEFAULT_LASTMOD, "monthly", "0.85")
    );
  });

  const blogMap = new Map();
  const cmsPosts = await fetchPublishedCmsPosts();
  cmsPosts.forEach(function (post) {
    blogMap.set(post.slug, formatDate(post.updated_at || post.published_at));
  });
  DEFAULT_BLOG_POSTS.forEach(function (post) {
    if (!blogMap.has(post.slug)) {
      blogMap.set(post.slug, post.lastmod);
    }
  });

  blogMap.forEach(function (lastmod, slug) {
    nodes.push(
      buildUrlNode(`${base}/blog-details?slug=${encodeURIComponent(slug)}`, lastmod, "monthly", "0.7")
    );
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    nodes.join("\n"),
    "</urlset>"
  ].join("\n");

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).send(xml);
};
