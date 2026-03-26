#!/usr/bin/env node

/**
 * Web Scraper for Santa Cruz County HHS
 *
 * Crawls the SC County HHS public website, extracts content from pages,
 * and ingests them into the RAG pipeline via the /api/ingest endpoint.
 *
 * Prerequisites:
 *   npm install cheerio
 *   npm run dev  (app must be running on localhost:3000)
 *
 * Usage:
 *   node scripts/scrape-hhs.mjs
 *   node scripts/scrape-hhs.mjs --max-pages 20
 *   node scripts/scrape-hhs.mjs --base-url https://www.santacruzhumanservices.org
 *   node scripts/scrape-hhs.mjs --app-url http://localhost:3000
 */

import * as cheerio from "cheerio";

// --- Configuration ---

const args = process.argv.slice(2);
function getArg(name, defaultValue) {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defaultValue;
}

const BASE_URL = getArg("base-url", "https://www.santacruzhumanservices.org");
const APP_URL = getArg("app-url", "http://localhost:3000");
const MAX_PAGES = parseInt(getArg("max-pages", "50"), 10);
const DELAY_MS = 1000; // 1 second between requests

// --- Category detection ---

const CATEGORY_RULES = [
  { pattern: /medi.?cal|health\s*coverage|medicaid/i, category: "medi_cal" },
  { pattern: /calfresh|food\s*stamp|snap|ebt|nutrition/i, category: "calfresh" },
  { pattern: /calworks|cash\s*assist|tanf|welfare.to.work/i, category: "calworks" },
  { pattern: /general\s*assistance/i, category: "general_assistance" },
  { pattern: /ihss|in.home\s*support|home\s*care/i, category: "ihss" },
  { pattern: /adult\s*protect|elder\s*abuse|aps|aging/i, category: "adult_services" },
  { pattern: /child\s*welfare|child\s*abuse|foster|cps|cws/i, category: "child_welfare" },
];

function detectCategory(url, title, content) {
  const combined = `${url} ${title} ${content.slice(0, 500)}`;
  for (const rule of CATEGORY_RULES) {
    if (rule.pattern.test(combined)) return rule.category;
  }
  return "general";
}

// --- Scraping ---

const visited = new Set();
const queue = [];
let pagesScraped = 0;
let pagesIngested = 0;
let errors = 0;

function normalizeUrl(href, base) {
  try {
    const url = new URL(href, base);
    // Strip hash and trailing slash
    url.hash = "";
    let path = url.pathname.replace(/\/+$/, "") || "/";
    return `${url.origin}${path}${url.search}`;
  } catch {
    return null;
  }
}

function isSameDomain(url) {
  try {
    const base = new URL(BASE_URL);
    const target = new URL(url);
    return target.hostname === base.hostname || target.hostname.endsWith(`.${base.hostname}`);
  } catch {
    return false;
  }
}

function shouldSkip(url) {
  const skip = [
    /\.(pdf|jpg|jpeg|png|gif|svg|css|js|zip|doc|docx|xls|xlsx|ppt|mp4|mp3|wav)(\?|$)/i,
    /\/wp-admin\//i,
    /\/wp-login/i,
    /\/feed\//i,
    /#/,
    /mailto:/i,
    /tel:/i,
    /javascript:/i,
  ];
  return skip.some((re) => re.test(url));
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "SCCountyHHS-RAGBot/1.0 (Educational; contact: admin@ainative.studio)",
        Accept: "text/html",
      },
      redirect: "follow",
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) throw new Error(`Not HTML: ${contentType}`);
    return await res.text();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

function extractContent(html, url) {
  const $ = cheerio.load(html);

  // Remove non-content elements
  $("script, style, nav, header, footer, iframe, noscript, .sidebar, #sidebar, .menu, .nav, .navigation, .breadcrumb, .cookie-banner, .skip-link").remove();

  // Get title
  const title =
    $("h1").first().text().trim() ||
    $("title").text().trim() ||
    $('meta[property="og:title"]').attr("content")?.trim() ||
    "Untitled Page";

  // Try to find main content area
  const mainSelectors = [
    "main", "article", "[role='main']", ".content", "#content",
    ".entry-content", ".page-content", ".post-content", ".main-content",
  ];

  let contentEl = null;
  for (const sel of mainSelectors) {
    const el = $(sel);
    if (el.length && el.text().trim().length > 100) {
      contentEl = el;
      break;
    }
  }

  // Fallback to body
  if (!contentEl) contentEl = $("body");

  // Extract text preserving some structure
  const content = contentEl
    .find("h1, h2, h3, h4, h5, h6, p, li, td, th, blockquote, dt, dd")
    .map((_, el) => {
      const tag = el.tagName?.toLowerCase();
      const text = $(el).text().trim();
      if (!text) return "";
      if (tag?.startsWith("h")) {
        const level = parseInt(tag[1]);
        return `${"#".repeat(level)} ${text}`;
      }
      if (tag === "li") return `- ${text}`;
      return text;
    })
    .get()
    .filter(Boolean)
    .join("\n\n");

  // Extract internal links for crawling
  const links = [];
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (href) {
      const normalized = normalizeUrl(href, url);
      if (normalized && isSameDomain(normalized) && !shouldSkip(normalized)) {
        links.push(normalized);
      }
    }
  });

  return { title, content, links };
}

async function ingestPage(title, content, category, sourceUrl) {
  try {
    const res = await fetch(`${APP_URL}/api/ingest`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description: `Scraped from ${sourceUrl}`,
        category,
        source_url: sourceUrl,
        content,
        content_type: "html",
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Ingest failed ${res.status}: ${text.slice(0, 200)}`);
    }
    return true;
  } catch (err) {
    console.error(`  [ERROR] Ingest failed: ${err.message}`);
    return false;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// --- Main ---

async function main() {
  console.log("=== Santa Cruz County HHS Web Scraper ===");
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`App URL:  ${APP_URL}`);
  console.log(`Max pages: ${MAX_PAGES}`);
  console.log("");

  // Verify app is running
  try {
    await fetch(`${APP_URL}/api/guides`);
  } catch {
    console.error(`ERROR: Cannot reach ${APP_URL}. Is the app running? (npm run dev)`);
    process.exit(1);
  }

  // Seed the queue
  queue.push(BASE_URL);

  while (queue.length > 0 && pagesScraped < MAX_PAGES) {
    const url = queue.shift();
    if (visited.has(url)) continue;
    visited.add(url);

    console.log(`[${pagesScraped + 1}/${MAX_PAGES}] Scraping: ${url}`);

    try {
      const html = await fetchPage(url);
      const { title, content, links } = extractContent(html, url);

      // Skip pages with very little content
      if (content.length < 100) {
        console.log(`  [SKIP] Too little content (${content.length} chars)`);
        continue;
      }

      const category = detectCategory(url, title, content);
      console.log(`  Title: ${title.slice(0, 60)}`);
      console.log(`  Category: ${category} | Content: ${content.length} chars`);

      const success = await ingestPage(title, content, category, url);
      if (success) {
        pagesIngested++;
        console.log("  [OK] Ingested");
      }

      pagesScraped++;

      // Add discovered links to queue
      for (const link of links) {
        if (!visited.has(link) && !queue.includes(link)) {
          queue.push(link);
        }
      }

      // Rate limit
      await sleep(DELAY_MS);
    } catch (err) {
      console.log(`  [ERROR] ${err.message}`);
      errors++;
    }
  }

  console.log("");
  console.log("=== Scraping Complete ===");
  console.log(`Pages scraped: ${pagesScraped}`);
  console.log(`Pages ingested: ${pagesIngested}`);
  console.log(`Errors: ${errors}`);
  console.log(`Links discovered: ${visited.size}`);
  console.log(`Links remaining in queue: ${queue.length}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
