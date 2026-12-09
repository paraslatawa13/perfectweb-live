import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import https from "https";
import { FALLBACK_META, DEFAULT_OG_IMAGE } from "./src/seo/pageMeta.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const API_URL = "https://perfectwebservices.com/pws_admin/api/meta";
const ASSET_URL = "https://perfectwebservices.com/assets/";
const DEFAULT_IMAGE = DEFAULT_OG_IMAGE;

const mainHtml = fs.readFileSync(path.join(__dirname, "dist/index.html"), "utf8");
const assetsFolder = path.join(__dirname, "dist/assets");

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve(JSON.parse(data)));
      })
      .on("error", (err) => reject(err));
  });
}

(async () => {
  try {
    console.log("Fetching meta data from Laravel API...");
    const routes = await fetchJSON(API_URL);

    if (!Array.isArray(routes)) throw new Error("Invalid API response format");

    // Pages with no admin entry get their SEO from src/seo/pageMeta.js
    const known = new Set(routes.map((r) => r.slug));
    for (const [slug, m] of Object.entries(FALLBACK_META)) {
      if (!known.has(slug)) routes.push({ slug, ...m });
    }

    fs.mkdirSync(assetsFolder, { recursive: true });

    for (const page of routes) {
      const slug = page.slug === "home" ? "/" : `/${page.slug}`;
      const title = page.meta_title ;
      const description =
        page.meta_description;

      // Build full image URL from assets
        const image = page.meta_image && !/\.svg($|\?)/i.test(page.meta_image) ? page.meta_image : DEFAULT_IMAGE;

      const metaTags = `
        <title>${title}</title>
        <meta name="title" content="${title}"/>
        <meta name="description" content="${description}"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="${title}"/>
        <meta property="og:description" content="${description}"/>
        <meta property="og:image" content="${image}"/>
        <meta property="og:url" content="https://perfectwebservices.com${slug}"/>
        <meta property="og:site_name" content="Perfect Web Services"/>
        <meta property="og:locale" content="en_US"/>
        <meta property="twitter:card" content="summary_large_image"/>
        <meta property="twitter:title" content="${title}"/>
        <meta property="twitter:description" content="${description}"/>
        <meta property="twitter:image" content="${image}"/>
        <link rel="canonical" href="https://perfectwebservices.com${slug}"/>
      `;

      const html = mainHtml.replace("</head>", `${metaTags}\n</head>`);

      const fileName =
        slug === "/" ? "index.html" : slug.replace(/\//g, "-").replace(/^-/, "") + ".html";
      const filePath = path.join(assetsFolder, fileName);

      fs.writeFileSync(filePath, html);
      console.log(`Created: ${fileName}`);
    }

    // Blog posts and case studies: /blog/<slug> and /case-study/<slug> are
    // served from assets/blog-<slug>.html and assets/case-study-<slug>.html
    // (see .htaccess), so rebuild them every time with the current app code.
    const esc = (v = "") =>
      String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const plain = (html = "") =>
      String(html).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const short = (t, n = 160) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t);

    const collections = [
      { url: "https://perfectwebservices.com/pws_admin/api/blogs", prefix: "blog" },
      { url: "https://perfectwebservices.com/pws_admin/api/case-studies", prefix: "case-study" },
    ];
    for (const { url, prefix } of collections) {
      const res = await fetchJSON(url);
      const items = Array.isArray(res?.data) ? res.data : [];
      for (const item of items) {
        if (!item.slug) continue;
        const mt = (item.meta_title || "").trim();
        const title = mt && mt.length <= 70 ? mt : (item.title || mt).trim();
        const description = short(plain(item.meta_description || item.summary || item.main_content || ""));
        const image = item.featured_image || item.image || DEFAULT_IMAGE;
        const pageUrl = `https://perfectwebservices.com/${prefix}/${item.slug}`;
        const tags = `
        <title>${esc(title)}</title>
        <meta name="title" content="${esc(title)}"/>
        <meta name="description" content="${esc(description)}"/>
        <meta property="og:type" content="article"/>
        <meta property="og:title" content="${esc(title)}"/>
        <meta property="og:description" content="${esc(description)}"/>
        <meta property="og:image" content="${esc(image)}"/>
        <meta property="og:url" content="${pageUrl}"/>
        <meta property="og:site_name" content="Perfect Web Services"/>
        <meta property="og:locale" content="en_US"/>
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content="${esc(title)}"/>
        <meta name="twitter:description" content="${esc(description)}"/>
        <meta name="twitter:image" content="${esc(image)}"/>
        <link rel="canonical" href="${pageUrl}"/>
      `;
        const fileName = `${prefix}-${item.slug}.html`;
        fs.writeFileSync(path.join(assetsFolder, fileName), mainHtml.replace("</head>", `${tags}
</head>`));
        console.log(`Created: ${fileName}`);
      }
    }

    console.log(" All prerendered SEO pages created inside /assets!");
  } catch (err) {
    console.error(" Error during prerender:", err.message);
  }
})();
