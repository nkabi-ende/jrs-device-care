import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";
import {authorSlug,articleSlug,author,feature,references} from "../src/pages/editorial.js";
const root = "https://jrsdevicecare.co.za";
const id=root+"/"+authorSlug+"/#person";
const sitemap=readFileSync("dist/sitemap.xml","utf8");
for(const slug of [authorSlug,articleSlug,"blog/iphone-duo-review","blog","academy"]) {
  const path="/"+slug+"/";
  const html=readFileSync("dist"+path+"index.html","utf8");
  assert.ok(sitemap.includes("<loc>"+root+path+"</loc>"));
  assert.equal([...html.matchAll(/rel="canonical"/g)].length,1);
  assert.ok(html.includes('href="'+root+path+'"'));
  assert.equal([...html.matchAll(/<h1[ >]/g)].length,1,slug);
  const schema=JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema["@graph"].some(node=>node["@type"]==="BreadcrumbList"));
  if(slug===authorSlug||slug===articleSlug||slug==="blog/iphone-duo-review"){
    assert.equal(schema["@graph"].filter(x=>x["@type"]==="Person").length,1);
    assert.ok(schema["@graph"].some(x=>x["@id"]===id));
    assert.ok(html.includes(author.name));
  }
  if(slug===articleSlug){
    assert.ok(html.includes(feature.headline));
    assert.ok(html.includes('property="article:author"'));
    assert.ok(html.includes('property="og:image:width" content="1200"'));
    assert.ok(html.includes('property="og:image:height" content="630"'));
    assert.ok(html.includes('href="/'+authorSlug+'/"'));
    assert.ok(html.includes('href="/academy/#beginner"'));
    for(const [,url] of references) assert.ok(html.includes(url));
    assert.ok(schema["@graph"].some(x=>x["@type"]==="BlogPosting"&&x.author["@id"]===id));
  }
}
for(const path of [feature.image,feature.featured,"/share/beyond-the-classroom-whatsapp-status.jpg","/share/brandon-author.jpg","/academy-media/course-guide.pdf"]) assert.ok(existsSync("dist"+path));
console.log("Editorial static HTML, author identity, article metadata, images, schema and sitemap checks passed.");
