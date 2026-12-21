#!/usr/bin/env node
/**
 * يُشغَّل بعد `npm run build` لتوليد ملفات SEO داخل dist/ عند توفر عنوان الموقع:
 *   SITE_URL="https://example.org/faed/" node scripts/generate-seo.mjs
 *
 * - sitemap.xml
 * - robots.txt (مع سطر Sitemap)
 * - حقن <link rel="canonical"> و og:url في dist/index.html
 *
 * إذا لم يُحدَّد SITE_URL لا يُنشأ شيء (لا يوجد نطاق افتراضي)،
 * ويضبط الموقع canonical تلقائياً وقت التشغيل من عنوان الصفحة.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
let site = (process.env.SITE_URL || "").trim();

if (!site) {
  console.log("SITE_URL غير محدد — تم تخطي توليد ملفات SEO.");
  process.exit(0);
}
if (!/^https?:\/\//.test(site)) {
  console.error("SITE_URL يجب أن يبدأ بـ http:// أو https://");
  process.exit(1);
}
if (!site.endsWith("/")) site += "/";

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);

const htmlPath = join(dist, "index.html");
if (existsSync(htmlPath)) {
  let html = readFileSync(htmlPath, "utf8");
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const headWithoutComments = head.replace(/<!--[\s\S]*?-->/g, "");
  const tags = [];

  if (!/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i.test(headWithoutComments)) {
    tags.push(`<link rel="canonical" href="${site}" />`);
  }
  if (!/<meta\b(?=[^>]*\bproperty=["']og:url["'])[^>]*>/i.test(headWithoutComments)) {
    tags.push(`<meta property="og:url" content="${site}" />`);
  }

  if (tags.length > 0) {
    html = html.replace(
      "</head>",
      `${tags.join("\n")}\n</head>`,
    );
    writeFileSync(htmlPath, html);
  }
}
console.log(`تم توليد ملفات SEO للعنوان: ${site}`);
