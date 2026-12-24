import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
const paths = [...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const linked = new Set();
const images = new Set();
for (const url of paths) {
  const path = new URL(url).pathname;
  const {window} = new JSDOM(readFileSync('dist'+path+'index.html','utf8'),{url});
  const doc=window.document;
  const one=selector=>{
    assert.equal(doc.querySelectorAll(selector).length,1,path+' '+selector);
    return doc.querySelector(selector);
  };
  one('main h1');
  assert.equal(one('link[rel=canonical]').href,url);
  assert.equal(one('meta[property="og:url"]').content,url);
  const image=one('meta[property="og:image"]').content;
  assert(!images.has(image),image);
  images.add(image);
  assert.equal(one('meta[name="twitter:image"]').content,image);
  const graph=JSON.parse(one('script[type="application/ld+json"]').textContent)['@graph'];
  if (path!=='/') assert(graph.some(n=>n['@type']==='BreadcrumbList'),path);
  for(const img of doc.querySelectorAll('img[src^="/"]')) assert(existsSync('dist'+new URL(img.src).pathname),img.src);
  for(const a of doc.querySelectorAll('a[href^="/"]')) {
    assert(paths.includes(a.origin+a.pathname)||existsSync('dist'+a.pathname),a.href);
    if(a.pathname!==path) linked.add(a.origin+a.pathname);
  }
  assert(!/R9,990|R6,000 and Intermediate/.test(doc.body.textContent),path);
  if(path==='/academy/beginner/') {
    assert.equal(graph.find(n=>n['@type']==='Course').offers.price,13990);
    assert.equal(doc.querySelectorAll('[data-intake]').length,2);
  }
  window.close();
}
for(const url of paths)assert(linked.has(url),url+' needs an internal link');
console.log('Validated '+paths.length+' canonical routes, local images, internal links and social previews.');
