import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { siteSections, renderSectionFooter, renderSectionNavigation } from "../src/lib/siteSections.js";
import { renderLandingHeader } from "../src/components/siteHeader.js";
import { getPageHead, siteOrigin } from "../src/lib/pageHead.js";
import { renderAcademyPage } from "../src/pages/academyCourses.js";

const read = file => readFileSync(file, "utf8");
const pages = JSON.parse(read("src/pages/landingPages.json"));

test("homepage provides visible canonical anchor links to all eight core destinations", () => {
  const html = renderLandingHeader(pages.home.html.replace("<!-- home-hero -->", read("src/pages/homeHero.html")), "/");
  const directory = html.match(/<nav class="home-section-directory"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(directory);
  assert.equal((html.match(/class="home-section-directory"/g) || []).length, 1);
  const links = [...directory.matchAll(/<a href="([^"]+)">([^<]+)/g)].map(m => m[1]);
  assert.deepEqual(links, siteSections.filter(s => s.path !== "/blog/").map(s => s.path));
  for (const target of links) assert.ok(read("public/sitemap.xml").includes("<loc>" + siteOrigin + target + "</loc>"), target);
  assert.match(html, /<a class="btn outline" href="\/corporate\/">Corporate Device Support/);
  assert.match(html, /data-enquire="Commercial services"/);
  assert.match(html, /For Entrepreneurs — explore the franchise/);
  assert.match(html, /Explore JRs Academy/);
});

test("main navigation and shared footer link the major business divisions", () => {
  const html = renderLandingHeader(pages.home.html, "/");
  const nav = html.match(/<nav class="site-header__desktop"[\s\S]*?<\/nav>/)?.[0];
  const chrome = JSON.parse(read("src/components/siteChrome.json"));
  const footer = renderSectionFooter(chrome.footer);
  for (const path of ["/academy/", "/corporate/", "/franchise/", "/cctv/"]) {
    assert.ok(nav.includes('href="' + path + '"'), path);
    assert.ok(footer.includes('href="' + path + '"'), path);
  }
  assert.match(footer, /JRs Academy/);
  assert.match(footer, /For Entrepreneurs/);
});

test("page headings, title tags, canonical links and social titles identify each division", () => {
  const entries = [
    ["/academy/", { ...pages.academy, html:renderAcademyPage(pages.academy.html) }, /JRs Academy/],
    ["/corporate/", pages.corporate, /Corporate device support/i],
    ["/cctv/", { ...JSON.parse(read("src/pages/cctvMeta.json")), html:read("src/pages/cctv.html") }, /CCTV installation/i],
    ["/franchise/", { ...JSON.parse(read("src/pages/franchiseMeta.json")), html:read("src/pages/franchise.html") }, /franchise/i],
  ];
  for (const [path, page, expected] of entries) {
    const html = renderSectionNavigation(page.html, path);
    assert.match(html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] || "", expected);
    const head = getPageHead(page, path);
    assert.equal(head.title, siteSections.find(s => s.path === path).title);
    assert.equal(head.link[0].href, siteOrigin + path);
    assert.equal(head.meta.find(t => t.property === "og:title").content, head.title);
    assert.equal(head.meta.find(t => t.name === "twitter:title").content, head.title);
    assert.equal(head.meta.find(t => t.property === "og:image").content, new URL(page.image, siteOrigin).href);
  }
});
