import { getPageSchema } from "../src/lib/routeSchema.js";
import { discoveryPages } from "../src/pages/discovery.js";
import { iphonePages } from "../src/pages/iphone.js";
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { renderAcademyPage } from '../src/pages/academyCourses.js';
import { renderCctvPage } from '../src/pages/cctvPage.js';
import { renderFranchisePage } from '../src/pages/franchisePage.js';
import { renderLandingHeader } from '../src/components/siteHeader.js';

import { getPageHead, siteOrigin as origin } from '../src/lib/pageHead.js';
import { renderPageHead } from '../src/lib/renderPageHead.js';

const readText = path => readFileSync(path, 'utf8');
const readJson = path => JSON.parse(readText(path));
const pages = readJson('src/pages/landingPages.json');
Object.assign(pages, iphonePages(pages));
Object.assign(pages, discoveryPages(pages));
pages.home.html = pages.home.html.replace('<!-- home-hero -->', readText('src/pages/homeHero.html'));
pages.academy.html = renderAcademyPage(pages.academy.html);
pages.corporate.html = pages.corporate.html.replace('<!-- business-industries -->', readText('src/pages/businessIndustries.html'));
pages.franchise = {
  ...readJson('src/pages/franchiseMeta.json'),
  html: renderFranchisePage(
    readJson('src/components/siteChrome.json'),
    readText('src/pages/franchise.css'),
    readText('src/pages/franchise.html'),
  ),
};
pages.cctv = { ...readJson('src/pages/cctvMeta.json'), html: renderCctvPage(readJson('src/components/siteChrome.json'), readText('src/pages/cctv.css'), readText('src/pages/cctv.html')) };
const shell = readFileSync('dist/index.html','utf8');
const shop = readJson('src/pages/shopMeta.json');
shop.html = '<!-- site-header --><main class="wrap"><h1>Second-hand devices in Durban</h1><img src="/service-media/jr-desk.webp" width="760" height="504" alt="Discussing tablet condition at the counter"><p>Ask the Newlands West team about pre-owned phones, tablets, laptops and electronics. Confirm current stock, condition and warranty terms before purchase.</p><a href="/contact/?enquiry=sales">Ask about a device</a></main>';
const routes = [...Object.entries(pages), ['shop', shop]];
const imagePaths = routes.map(([, page]) => page.image);
if (new Set(imagePaths).size !== routes.length) throw new Error('Each main page needs a distinct sharing image.');
for (const path of imagePaths) readFileSync('dist' + path);
for (const [key,p] of routes) {
  const path = key === 'home' ? '/' : `/${key}/`;
  let html=shell.replace(/<title>[\s\S]*?<\/title>/g,'').replace(/<meta\b[^>]*(?:name|property)=["'](?:description|og:[^"']*|twitter:[^"']*|article:[^"']*)["'][^>]*>/g,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/g,'').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
  const tags = renderPageHead(getPageHead(p, path), getPageSchema(key, p, path));
  html = html.replace('</head>', () => tags + '</head>');
  const head = html.split('</head>')[0];
  const metadataKeys = [...head.matchAll(/<meta\b[^>]*(?:name|property)=["'](description|og:[^"']*|twitter:[^"']*|article:[^"']*)["'][^>]*>/gi)].map(match => match[1].toLowerCase());
  const expectedKeys = getPageHead(p, path).meta.map(tag => tag.property || tag.name);
  if (metadataKeys.length !== expectedKeys.length || expectedKeys.some(key => metadataKeys.filter(value => value === key).length !== 1)) {
    throw new Error(`Missing or duplicate social metadata for ${path}`);
  }
  if ([...head.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)].length !== 1) {
    throw new Error(`Expected one canonical URL for ${path}`);
  }
  if(p.html)html=html.replace('<div id="root"></div>',`<div id="root"><div class="jrs-home">${renderLandingHeader(p.html, path)}</div></div>`);
  const dir=key==='home'?'dist':`dist/${key}`;mkdirSync(dir,{recursive:true});writeFileSync(`${dir}/index.html`,html);
}
const original = readText('public/sitemap.xml');
const updatedDates = new Map([...routes].filter(([,p])=>p.dateModified).map(([key,p])=>[origin+"/"+key+"/",p.dateModified]));
for (const [key] of routes) if (!key.startsWith("blog/") && !key.startsWith("authors/")) updatedDates.set(origin+(key==="home"?"/":"/"+key+"/"),"2026-12-24");
const dates = new Map([...original.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?\s*<\/url>/g)].map(m=>[m[1],m[2]]));
writeFileSync("dist/sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(([key])=>{const u=origin+(key==="home"?"/":"/"+key+"/");const d=updatedDates.get(u)||dates.get(u);return "  <url><loc>"+u+"</loc>"+(d?"<lastmod>"+d+"</lastmod>":"")+"</url>";}).join("\n")+"\n</urlset>\n");
const sitemapUrls = [...readText('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const canonicalUrls = routes.map(([key]) => origin + (key === 'home' ? '/' : `/${key}/`));
if (new Set(sitemapUrls).size !== canonicalUrls.length || sitemapUrls.length !== canonicalUrls.length ||
    !canonicalUrls.every(url => sitemapUrls.includes(url))) {
  throw new Error('Sitemap URLs must match the canonical routes.');
}
console.log(`Built static content, canonical metadata and schema for ${routes.length} routes.`);

