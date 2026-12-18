#!/usr/bin/env node
import * as cheerio from "cheerio";

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  let expectedOrigin = process.env.NEXT_PUBLIC_SITE_URL || "";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--url" && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (argv[i] === "--expected-origin" && argv[i + 1]) {
      expectedOrigin = argv[i + 1];
      i += 1;
    }
  }
  return { url: url.replace(/\/+$/, ""), expectedOrigin: expectedOrigin.replace(/\/+$/, "") };
}

const results = [];

function record(status, check, detail) {
  results.push({ status, check, detail });
  const icon = status === "PASS" ? "✓" : status === "WARN" ? "!" : "✗";
  console.log(`[${status}] ${icon} ${check}: ${detail}`);
}

async function fetchWithTimeout(targetUrl, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(targetUrl, {
      signal: controller.signal,
      redirect: "manual",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const { url, expectedOrigin } = parseArgs(process.argv.slice(2));
  console.log(`Running SEO Audit against: ${url}\n`);

  // 1. Fetch Homepage
  let homeRes;
  let html = "";
  try {
    homeRes = await fetchWithTimeout(url);
    const contentType = homeRes.headers.get("content-type") || "";
    const xRobots = homeRes.headers.get("x-robots-tag") || "";

    if (homeRes.status === 200) {
      record("PASS", "Homepage HTTP Status", "200 OK");
    } else {
      record("FAIL", "Homepage HTTP Status", `Expected 200, got ${homeRes.status}`);
    }

    if (contentType.includes("text/html")) {
      record("PASS", "Content-Type", contentType);
    } else {
      record("FAIL", "Content-Type", `Expected text/html, got "${contentType}"`);
    }

    if (xRobots.toLowerCase().includes("noindex")) {
      record("FAIL", "X-Robots-Tag Header", `Unexpected noindex header: ${xRobots}`);
    } else {
      record("PASS", "X-Robots-Tag Header", "No unexpected noindex directive");
    }

    html = await homeRes.text();
  } catch (err) {
    record("FAIL", "Homepage Fetch", err instanceof Error ? err.message : String(err));
    process.exit(1);
  }

  const $ = cheerio.load(html);

  // 2. Title & Meta Description
  const title = $("title").first().text().trim();
  if (title.length >= 20) {
    record("PASS", "Title Tag", `(${title.length} chars) "${title}"`);
  } else {
    record("FAIL", "Title Tag", `Missing or too short: "${title}"`);
  }

  const description = $('meta[name="description"]').attr("content")?.trim() || "";
  if (description.length >= 70) {
    record("PASS", "Meta Description", `(${description.length} chars) "${description}"`);
  } else {
    record("FAIL", "Meta Description", `Missing or too short: "${description}"`);
  }

  // 3. Meta Robots & Canonical
  const metaRobots = $('meta[name="robots"]').attr("content")?.toLowerCase() || "";
  if (metaRobots.includes("noindex")) {
    record("FAIL", "Meta Robots", `Unexpected noindex found: "${metaRobots}"`);
  } else {
    record("PASS", "Meta Robots", metaRobots || "default (indexable)");
  }

  const canonicals = $('link[rel="canonical"]');
  if (canonicals.length !== 1) {
    record("FAIL", "Canonical Tag", `Expected 1 canonical tag, found ${canonicals.length}`);
  } else {
    const href = canonicals.attr("href") || "";
    if (!href || href.includes("example.com")) {
      record("FAIL", "Canonical Tag", `Invalid or placeholder canonical: "${href}"`);
    } else if (expectedOrigin && !href.startsWith(expectedOrigin)) {
      record("FAIL", "Canonical Origin", `Canonical "${href}" does not match expected origin "${expectedOrigin}"`);
    } else if (href.includes("localhost") && !expectedOrigin) {
      record("WARN", "Canonical Origin", `Canonical points to "${href}" (set NEXT_PUBLIC_SITE_URL before production launch)`);
    } else {
      record("PASS", "Canonical Tag", href);
    }
  }

  // 4. Headings & Visible Content
  const h1s = $("h1");
  if (h1s.length === 1 && h1s.first().text().trim().length > 10) {
    record("PASS", "Primary H1", `"${h1s.first().text().trim()}"`);
  } else {
    record("FAIL", "Primary H1", `Expected exactly 1 non-empty H1, found ${h1s.length}`);
  }

  const bodyClone = $("body").clone();
  bodyClone.find("script, style, noscript").remove();
  const visibleText = bodyClone.text().replace(/\s+/g, " ").trim();
  const wordCount = visibleText ? visibleText.split(" ").length : 0;
  if (wordCount >= 250) {
    record("PASS", "Initial HTML Visible Content", `${wordCount} words rendered in initial HTML`);
  } else {
    record("WARN", "Initial HTML Visible Content", `Only ${wordCount} words in initial HTML`);
  }

  // 5. Duplicate IDs & Image Alt Attributes
  const idCounts = new Map();
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  });
  const duplicateIds = [...idCounts.entries()].filter(([, count]) => count > 1);
  if (duplicateIds.length === 0) {
    record("PASS", "Duplicate IDs", "No duplicate element IDs");
  } else {
    record("FAIL", "Duplicate IDs", `Duplicates: ${duplicateIds.map(([k]) => k).join(", ")}`);
  }

  const imgsMissingAlt = [];
  $("img").each((_, el) => {
    if ($(el).attr("alt") === undefined) {
      imgsMissingAlt.push($(el).attr("src") || "unknown");
    }
  });
  if (imgsMissingAlt.length === 0) {
    record("PASS", "Image Alt Attributes", "All <img> elements have alt attributes");
  } else {
    record("FAIL", "Image Alt Attributes", `Missing alt on: ${imgsMissingAlt.join(", ")}`);
  }

  // 6. JSON-LD Validation
  const jsonLdScripts = $('script[type="application/ld+json"]');
  if (jsonLdScripts.length === 0) {
    record("FAIL", "JSON-LD Structured Data", "No application/ld+json scripts found");
  } else {
    let validCount = 0;
    jsonLdScripts.each((idx, el) => {
      try {
        const parsed = JSON.parse($(el).html() || "");
        if (parsed && (parsed["@type"] || Array.isArray(parsed["@graph"]))) {
          validCount += 1;
        } else {
          record("FAIL", `JSON-LD #${idx + 1}`, "Missing @type or @graph");
        }
      } catch (e) {
        record("FAIL", `JSON-LD #${idx + 1}`, `Invalid JSON: ${e instanceof Error ? e.message : String(e)}`);
      }
    });
    if (validCount === jsonLdScripts.length) {
      record("PASS", "JSON-LD Structured Data", `${validCount} valid JSON-LD script(s) parsed`);
    }
  }

  // 7. Check robots.txt and sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${url}/robots.txt`);
    const robotsBody = await robotsRes.text();
    if (robotsRes.status === 200 && robotsBody.toLowerCase().includes("sitemap:")) {
      record("PASS", "robots.txt", "200 OK with Sitemap directive");
    } else {
      record("FAIL", "robots.txt", `Status ${robotsRes.status}, missing Sitemap directive`);
    }
  } catch (err) {
    record("FAIL", "robots.txt", err instanceof Error ? err.message : String(err));
  }

  let sitemapLocs = [];
  let imageTagCount = 0;
  try {
    const sitemapRes = await fetchWithTimeout(`${url}/sitemap.xml`);
    const sitemapBody = await sitemapRes.text();
    const hasLoc = sitemapBody.includes("<loc>");
    const hasHash = /<loc>[^<]*#[^<]*<\/loc>/.test(sitemapBody);
    const hasExample = sitemapBody.includes("example.com");
    sitemapLocs = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    imageTagCount = (sitemapBody.match(/<image:image>/g) || []).length;
    if (sitemapRes.status === 200 && hasLoc && !hasHash && !hasExample) {
      record("PASS", "sitemap.xml", `200 OK with ${sitemapLocs.length} canonical <loc> entries and ${imageTagCount} <image:image> tags`);
    } else {
      record("FAIL", "sitemap.xml", `Status ${sitemapRes.status}, hasLoc=${hasLoc}, hasHash=${hasHash}, hasExample=${hasExample}`);
    }
  } catch (err) {
    record("FAIL", "sitemap.xml", err instanceof Error ? err.message : String(err));
  }

  // 7b. Verify all sitemap URLs return 200 OK (no broken sitemap links)
  if (sitemapLocs.length > 0) {
    const brokenSitemap = [];
    for (const loc of sitemapLocs) {
      const target = loc.replace(/^https?:\/\/[^/]+/, url);
      try {
        const res = await fetchWithTimeout(target);
        if (res.status !== 200) brokenSitemap.push(`${target} (${res.status})`);
      } catch {
        brokenSitemap.push(`${target} (error)`);
      }
    }
    if (brokenSitemap.length === 0) {
      record("PASS", "Sitemap Link Check", `All ${sitemapLocs.length} sitemap URLs returned 200 OK`);
    } else {
      record("FAIL", "Sitemap Link Check", `Broken sitemap URLs: ${brokenSitemap.join(", ")}`);
    }
  }

  // 7c. Verify all internal <a href> and <img> assets on homepage
  const internalRoutes = new Set();
  const brokenAnchors = [];
  $("a[href]").each((_, el) => {
    const href = ($(el).attr("href") || "").trim();
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      if (targetId && !html.includes(`id="${targetId}"`)) {
        brokenAnchors.push(href);
      }
      return;
    }
    const [routePart, hashPart] = href.split("#");
    const normalized = routePart || "/";
    internalRoutes.add(normalized);
    if ((normalized === "/" || normalized === "") && hashPart && !html.includes(`id="${hashPart}"`)) {
      brokenAnchors.push(href);
    }
  });

  const brokenInternalRoutes = [];
  for (const route of internalRoutes) {
    try {
      const res = await fetchWithTimeout(`${url}${route}`);
      if (res.status !== 200) brokenInternalRoutes.push(`${route} (${res.status})`);
    } catch {
      brokenInternalRoutes.push(`${route} (error)`);
    }
  }
  if (brokenAnchors.length === 0 && brokenInternalRoutes.length === 0) {
    record("PASS", "Internal Links Check", `${internalRoutes.size} internal route(s) & all anchor targets valid (0 broken)`);
  } else {
    record("FAIL", "Internal Links Check", `Broken anchors=[${brokenAnchors.join(", ")}], routes=[${brokenInternalRoutes.join(", ")}]`);
  }

  // Check /llms.txt and Geo Meta Tags
  try {
    const llmsRes = await fetchWithTimeout(`${url}/llms.txt`);
    const llmsText = await llmsRes.text();
    const llmsOrigin = expectedOrigin || "https://www.vapestoreinchennai.com";
    if (llmsRes.status === 200 && llmsText.includes(llmsOrigin)) {
      record("PASS", "AI Search /llms.txt", "200 OK with structured storefront & hub context");
    } else {
      record("FAIL", "AI Search /llms.txt", `Status ${llmsRes.status}`);
    }
  } catch (err) {
    record("FAIL", "AI Search /llms.txt", err instanceof Error ? err.message : String(err));
  }

  const geoRegion = $('meta[name="geo.region"]').attr("content");
  const geoPlace = $('meta[name="geo.placename"]').attr("content");
  if (geoRegion === "IN-TN" && geoPlace) {
    record("PASS", "Local Geo Meta Tags", `geo.region=${geoRegion}, geo.placename=${geoPlace}`);
  } else {
    record("FAIL", "Local Geo Meta Tags", `Missing or invalid geo meta tags`);
  }

  // Check favicon & icon assets
  const iconAssets = ["/favicon.ico", "/icon.png", "/apple-icon.png"];
  const brokenIcons = [];
  for (const asset of iconAssets) {
    try {
      const res = await fetchWithTimeout(`${url}${asset}`);
      if (res.status !== 200) brokenIcons.push(`${asset} (${res.status})`);
    } catch {
      brokenIcons.push(`${asset} (error)`);
    }
  }
  if (brokenIcons.length === 0) {
    record("PASS", "Favicon & Icon Assets", "favicon.ico, icon.png, apple-icon.png all return 200 OK");
  } else {
    record("FAIL", "Favicon & Icon Assets", `Broken: ${brokenIcons.join(", ")}`);
  }

  // 8. Check key public assets (OpenGraph image)
  const ogImg = $('meta[property="og:image"]').attr("content");
  if (ogImg) {
    try {
      const target = ogImg.startsWith("http")
        ? ogImg.replace(/^https?:\/\/[^/]+/, url)
        : `${url}${ogImg.startsWith("/") ? "" : "/"}${ogImg}`;
      const ogRes = await fetchWithTimeout(target);
      if (ogRes.status === 200) {
        record("PASS", "OpenGraph Image", `${target} returned 200 OK`);
      } else {
        record("FAIL", "OpenGraph Image", `${target} returned ${ogRes.status}`);
      }
    } catch (err) {
      record("FAIL", "OpenGraph Image", err instanceof Error ? err.message : String(err));
    }
  } else {
    record("WARN", "OpenGraph Image", "No og:image meta tag found");
  }

  // 9. Spot-check Product Detail, Locations, Blog & Contact Pages
  const subRoutes = [
    "/products/elfbar-bc5000-disposable-vape-grape-energy",
    "/locations",
    "/blog",
    "/contact",
  ];
  for (const subPath of subRoutes) {
    try {
      const subRes = await fetchWithTimeout(`${url}${subPath}`);
      const subHtml = await subRes.text();
      const $s = cheerio.load(subHtml);
      const sTitle = $s("title").first().text().trim();
      const sH1 = $s("h1").first().text().trim();
      const sMissingAlt = $s("img").filter((_, el) => $s(el).attr("alt") === undefined).length;
      if (subRes.status === 200 && sTitle && sH1 && sMissingAlt === 0) {
        record("PASS", `Route ${subPath}`, `200 OK, H1="${sH1}"`);
      } else {
        record("FAIL", `Route ${subPath}`, `Status=${subRes.status}, H1="${sH1}", missingAlt=${sMissingAlt}`);
      }
    } catch (err) {
      record("FAIL", `Route ${subPath}`, err instanceof Error ? err.message : String(err));
    }
  }

  // 10. Check 404 handling
  try {
    const notFoundRes = await fetchWithTimeout(`${url}/non-existent-seo-check-404`);
    if (notFoundRes.status === 404) {
      record("PASS", "404 Status Handling", "Nonexistent route returns 404");
    } else {
      record("WARN", "404 Status Handling", `Expected 404, got ${notFoundRes.status}`);
    }
  } catch (err) {
    record("WARN", "404 Status Handling", err instanceof Error ? err.message : String(err));
  }

  const failures = results.filter((r) => r.status === "FAIL");
  const warnings = results.filter((r) => r.status === "WARN");
  console.log(`\nSummary: ${results.length} checks | ${failures.length} failed | ${warnings.length} warnings`);

  if (failures.length > 0) {
    process.exit(1);
  }
}

main();
