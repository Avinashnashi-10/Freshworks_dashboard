/**
 * Task 2: Automated Web Scraping & Public API Data Collection for Freshworks Inc.
 * Zero-dependency Node.js (>=18) script using native fetch().
 *
 * Usage: node scripts/scrape_freshworks.mjs
 * Outputs: data/raw_scraped.json
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SOURCES = {
  wikipediaSummary: "https://en.wikipedia.org/api/rest_v1/page/summary/Freshworks",
  secEdgarSubmissions: "https://data.sec.gov/submissions/CIK0001544522.json",
  freshworksLeadership: "https://www.freshworks.com/company/leadership/",
  freshworksAbout: "https://www.freshworks.com/company/about/",
};

const USER_AGENT =
  "StageX-CompanyIntelligenceBot/1.0 (DataAnalystAssessment; contact@example.com)";

function extractMetaTags(html) {
  const tags = {};
  const metaRegex = /<meta\s+[^>]*?(?:name|property)=["']([^"']+)["'][^>]*?content=["']([^"']*)["'][^>]*>/gi;
  let match;
  while ((match = metaRegex.exec(html)) !== null) {
    tags[match[1]] = match[2];
  }
  return tags;
}

function extractLinksByDomain(html, domainFragment) {
  const links = new Set();
  const hrefRegex = /href=["'](https?:\/\/[^"']+)["']/gi;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    if (match[1].toLowerCase().includes(domainFragment.toLowerCase())) {
      links.add(match[1]);
    }
  }
  return [...links];
}

function stripTags(text) {
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractHeadings(html) {
  const headings = [];
  const headingRegex = /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi;
  let match;
  while ((match = headingRegex.exec(html)) !== null) {
    const clean = stripTags(match[1]);
    if (clean.length > 2 && clean.length < 120) {
      headings.push(clean);
    }
  }
  return [...new Set(headings)];
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function main() {
  const scraped = {
    company: "Freshworks Inc.",
    ticker: "FRSH",
    cik: "0001544522",
    scrapedAt: new Date().toISOString(),
    sources: [],
    wikipedia: null,
    secEdgar: null,
    officialPages: {},
  };

  // 1. Wikipedia REST API
  try {
    const wiki = await fetchJson(SOURCES.wikipediaSummary);
    scraped.wikipedia = {
      title: wiki.title,
      description: wiki.description,
      extract: wiki.extract,
      canonicalUrl: wiki.content_urls?.desktop?.page ?? null,
    };
    scraped.sources.push({ name: "Wikipedia REST API", url: SOURCES.wikipediaSummary, status: "ok" });
  } catch (err) {
    scraped.sources.push({ name: "Wikipedia REST API", url: SOURCES.wikipediaSummary, status: "error", error: err.message });
  }

  // 2. SEC EDGAR Official Submissions API
  try {
    const sec = await fetchJson(SOURCES.secEdgarSubmissions);
    scraped.secEdgar = {
      entityName: sec.name,
      cik: sec.cik,
      sic: sec.sic,
      sicDescription: sec.sicDescription,
      tickers: sec.tickers,
      exchanges: sec.exchanges,
      stateOfIncorporation: sec.stateOfIncorporation,
      fiscalYearEnd: sec.fiscalYearEnd,
      businessAddress: sec.addresses?.business ?? null,
      recentFilingsCount: sec.filings?.recent?.form?.length ?? 0,
      latest10K: (() => {
        const forms = sec.filings?.recent?.form ?? [];
        const dates = sec.filings?.recent?.filingDate ?? [];
        const idx = forms.indexOf("10-K");
        return idx >= 0 ? { form: forms[idx], filingDate: dates[idx] } : null;
      })(),
    };
    scraped.sources.push({ name: "SEC EDGAR API", url: SOURCES.secEdgarSubmissions, status: "ok" });
  } catch (err) {
    scraped.sources.push({ name: "SEC EDGAR API", url: SOURCES.secEdgarSubmissions, status: "error", error: err.message });
  }

  // 3. Official Freshworks Leadership & About HTML Pages
  for (const [key, url] of [
    ["leadership", SOURCES.freshworksLeadership],
    ["about", SOURCES.freshworksAbout],
  ]) {
    try {
      const html = await fetchHtml(url);
      scraped.officialPages[key] = {
        url,
        meta: extractMetaTags(html),
        headings: extractHeadings(html).slice(0, 40),
        linkedinLinks: extractLinksByDomain(html, "linkedin.com"),
        imageAssets: extractLinksByDomain(html, "dam.freshworks.com").slice(0, 25),
      };
      scraped.sources.push({ name: `Freshworks ${key} HTML`, url, status: "ok" });
    } catch (err) {
      scraped.sources.push({ name: `Freshworks ${key} HTML`, url, status: "error", error: err.message });
    }
  }

  mkdirSync(resolve("data"), { recursive: true });
  writeFileSync(resolve("data/raw_scraped.json"), JSON.stringify(scraped, null, 2), "utf-8");
  console.log("Saved raw scraped payload to data/raw_scraped.json");
}

main().catch((err) => {
  console.error("Scraper failed:", err);
  process.exit(1);
});
