import { discoveryPages, discoverySchema } from "../src/pages/discovery.js";
import { iphonePages, iphoneSchema } from "../src/pages/iphone.js";
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { academyCourseSchema, renderAcademyPage } from '../src/pages/academyCourses.js';
import { renderCctvPage, cctvSchema } from '../src/pages/cctvPage.js';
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
const business={'@context':'https://schema.org','@graph':[{'@type':['LocalBusiness','ElectronicsStore'],'@id':origin+'/#business',name:'JRs Device Care',alternateName:"Junior's Device Care",url:origin+'/',logo:origin+'/jrs-logo.jpeg',image:origin+'/jrs-logo.jpeg',telephone:'+27716865256',email:'enquiries@jrsdevicecare.co.za',description:'Phone, tablet, laptop and electronics repair technicians in Newlands West, Durban, offering repairs, training, business servicing and second-hand devices.',address:{'@type':'PostalAddress',addressLocality:'Newlands West',addressRegion:'KwaZulu-Natal',addressCountry:'ZA'},areaServed:[{'@type':'City',name:'Durban'},{'@type':'Place',name:'Newlands West'},{'@type':'AdministrativeArea',name:'KwaZulu-Natal'}],hasOfferCatalog:{'@type':'OfferCatalog',name:'Device Care Services',itemListElement:[{'@type':'OfferCatalog',name:'Phone, tablet, laptop and electronics repairs',url:origin+'/repairs/'},{'@type':'OfferCatalog',name:'Device repair technician training',url:origin+'/academy/'},{'@type':'OfferCatalog',name:'Corporate device servicing',url:origin+'/corporate/'},{'@type':'OfferCatalog',name:'CCTV camera installation',url:origin+'/cctv/'},{'@type':'OfferCatalog',name:'Second-hand devices',url:origin+'/shop/'}]}},{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'JRs Device Care',publisher:{'@id':origin+'/#business'},inLanguage:'en-ZA'}]};
function getPageSchema(key, page, path) {
  if (key === 'home') return business;
  const url = origin + path;
  const webPage = {
    '@type': 'WebPage',
    '@id': url + '#page',
    name: getPageHead(page, path).title,
    description: page.description,
    url,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': origin + '/#website' },
    about: { '@id': origin + '/#business' },
  };
  if (key === 'iphone-repair-prices') return { '@context': 'https://schema.org', '@graph': [webPage, iphoneSchema] };
  const discovery = discoverySchema(key);
  if (discovery) return discovery;
  if (key === 'academy') return { '@context': 'https://schema.org', '@graph': [webPage, ...academyCourseSchema()['@graph']] };
  if (key === 'cctv') return { '@context': 'https://schema.org', '@graph': [webPage, cctvSchema(origin)] };
  if (key !== 'franchise') return { '@context': 'https://schema.org', ...webPage };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumbs',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Phone repair franchise', item: url },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [{ ...webPage, breadcrumb: { '@id': breadcrumb['@id'] } }, breadcrumb],
  };
}

const shop = readJson('src/pages/shopMeta.json');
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
updatedDates.set(origin+"/blog/","2026-12-23");
const dates = new Map([...original.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?\s*<\/url>/g)].map(m=>[m[1],m[2]]));
writeFileSync("dist/sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(([key])=>{const u=origin+(key==="home"?"/":"/"+key+"/");const d=updatedDates.get(u)||dates.get(u);return "  <url><loc>"+u+"</loc>"+(d?"<lastmod>"+d+"</lastmod>":"")+"</url>";}).join("\n")+"\n</urlset>\n");
const sitemapUrls = [...readText('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const canonicalUrls = routes.map(([key]) => origin + (key === 'home' ? '/' : `/${key}/`));
if (new Set(sitemapUrls).size !== canonicalUrls.length || sitemapUrls.length !== canonicalUrls.length ||
    !canonicalUrls.every(url => sitemapUrls.includes(url))) {
  throw new Error('Sitemap URLs must match the canonical routes.');
}
console.log(`Built static content, canonical metadata and schema for ${routes.length} routes.`);
