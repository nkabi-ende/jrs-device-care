import { serviceGuides } from "./serviceGuides.js";
import { author, authorSlug, articleSlug, authorPath, feature, featureCard, renderFeature, renderAuthor, byline as authorByline } from "./editorial.js";
import { editorialSchema } from "../lib/editorialSchema.js";
import { siteOrigin } from "../lib/pageHead.js";

const slug = "blog/iphone-duo-review";
const headline = "iPhone Duo review: would you open it often enough?";
const summary = "Is the iPhone Duo worth it? Brandon TJ Nkabinde compares three hands-on reviews and explains what South African buyers should ask about repairs.";
const sources = [
  ["Julian Chokkattu", "WIRED", "https://www.wired.com/review/apple-iphone-duo/"],
  ["Mark Spoonauer", "Tom’s Guide", "https://www.tomsguide.com/phones/iphones/apple-iphone-duo-review"],
  ["Lance Ulanoff", "TechRadar", "https://www.techradar.com/phones/iphone/apple-iphone-duo-review"],
];
const cover = '<img src="/share/duo.jpg" width="1200" height="630" alt="Concept illustration of a foldable phone with an amber wave across the inner display">';
const byline = authorByline('2026-12-18');
const article = `<article>
<a href="/blog/">← JRs Device Care blog</a>
<h1>${headline}</h1>${byline}${cover}
<p><strong>My verdict.</strong> Buy the Duo if you keep switching between two apps to finish the same job. If you mainly want better photos or a battery that lasts until bedtime, I’d spend the money elsewhere.</p>
<p><small>This is my analysis of three published hands-on reviews. JRs Device Care hasn’t tested or dismantled the Duo.</small></p>
<h2>The quote that takes six app switches</h2>
<p>A customer sends a photo of a damaged phone on WhatsApp. You open a supplier’s price list, forget whether the model was a Pro or a Pro Max, switch back to check, then lose your place in the list. Now imagine leaving the photo on one side and scrolling through the parts on the other.</p>
<p>That’s the best argument I can make for the Duo from a Durban repair desk. The value is in keeping one detail in sight while you act on it. If that sounds like your day, the bigger screen earns its keep.</p>
<h2>Where the extra space runs out</h2>
<p>Mark Spoonauer at <a href="${sources[1][2]}">Tom’s Guide</a> liked how easily the compact 5.4-inch phone opened into a 7.6-inch workspace. He also found that some apps made poor use of it. Julian Chokkattu at <a href="${sources[0][2]}">WIRED</a> put his finger on a particular limitation. Two apps share the space equally.</p>
<p>That matters when your price list has six columns and the customer’s message is three words long. You can’t just drag the divider across to give the spreadsheet more room. Before buying, try your two busiest apps together. Can you read the last column with the keyboard open?</p>
<h2>What you carry between jobs</h2>
<p>Lance Ulanoff at <a href="${sources[2][2]}">TechRadar</a> praised the way the matte inner display softens reflections and disguises the fold. He also noticed the weight. At 254 grams before a case, the Duo asks you to carry that extra screen even on days you barely open it.</p>
<p>Then there’s the missing telephoto camera, a drawback Spoonauer highlighted. If you’re the parent standing behind the touchline at school sport every Saturday, I’d compare a distant shot on the Duo and a Pro before deciding. You can always enlarge a photo on the inner display. You can’t bring back detail the camera missed.</p>
<h2>What would a repair cost in South Africa?</h2>
<p>We don’t have a verified local Duo screen price. Ask for separate written estimates for the cover screen and the folding display, the likely wait for parts and the excess on any accidental damage cover. A conventional iPhone screen price won’t answer those questions.</p>
<p>If your current phone still handles your work but dies at lunchtime, start with a <a href="/iphone-repair-prices/">battery replacement quote</a>. If it’s the constant switching that costs you time, try the Duo with a real task. I’d buy it if I could send that quote without once losing my place.</p>
<h2>Reviews and specifications</h2>
<ul>${sources.map(([name,outlet,url])=>`<li><a href="${url}">${outlet} — ${name}</a></li>`).join("")}
<li><a href="https://www.apple.com/za/iphone-duo/specs/">Apple South Africa — iPhone Duo specifications</a></li></ul></article>`;

const services = {
  "laptop-repairs-durban": {
    card:"laptop", description:"Laptop won’t charge, screen gone blank or keys sticking? Get a model-specific repair quote from JRs Device Care in Newlands West, Durban.",
    name:"Laptop repairs", image:"/service-media/jr-laptop.webp",
    intro:"A laptop that only runs on its charger needs a different assessment from one that powers on with a blank screen. Tell our Newlands West team what happens when you press the power button.",
    questions:[
      ["Does it charge or switch on?", "Tell us whether any lights come on, whether the fan starts and whether the laptop switches off when unplugged. Include the charger model if you know it."],
      ["Is the screen blank or cracked?", "A cracked panel and a blank display can look similar in a photo. Mention any visible damage and whether an external monitor already works."],
      ["Is it slow, or are keys failing?", "List the apps that slow down, any error message or the affected keys. Tell us if you need files preserved before approving any software work."],
    ], topic:"Laptop repair"
  },
  "electronics-repairs-durban": {
    card:"electronics", description:"Tablet screen cracked or console losing power? Send your model and symptoms to JRs Device Care in Newlands West, Durban to check repair options.",
    name:"Tablet and electronics repairs", image:"/service-media/jr-desk.webp",
    intro:"Have a tablet, console or other electronic device that needs attention? Send the model and symptoms to our Newlands West workshop so we can confirm whether we service it before you travel.",
    questions:[
      ["Tablet screen or touch problem?", "Tell us whether the image is visible and which parts of the screen respond. Include the model code so we can check the correct screen assembly."],
      ["Console losing power or video?", "Describe the light or sound on startup and whether the TV reports no signal. Mention any damage to the HDMI socket or power connector."],
      ["Another device?", "Share the manufacturer, model number and what changed just before the fault. We’ll check parts availability and confirm whether an assessment is possible."],
    ], topic:"Other electronics repair"
  }
};
export function discoverySchema(key) {
  const url = siteOrigin + "/" + key + "/";
  const publisher = {"@type":"Organization",name:"JRs Device Care",url:siteOrigin+"/"};
  const editorial = editorialSchema(key, {headline,description:summary,image:"/share/duo-review-v1.jpg",datePublished:"2026-12-18",dateModified:"2026-12-23",category:"Device reviews",keywords:["iPhone review","device repair"],wordCount:article.replace(/<[^>]+>/g," ").trim().split(/\s+/).length,citations:sources.map(s=>s[2])});
  if (editorial) return editorial;
  if (services[key] || key === "repairs") return {"@context":"https://schema.org","@type":"Service",url,
    serviceType:services[key]?.name || "Phone and iPhone repairs",areaServed:["Newlands West","Durban"],
    provider:{"@type":"LocalBusiness","@id":siteOrigin+"/#business",name:publisher.name,telephone:"+27716865256",url:publisher.url}};
}
export function discoveryPages(pages) {
  const render = body => pages.pricing.html.replace(/<main>[\s\S]*?<\/main>/, () => `<main class="journal wrap">
<style>
.journal.wrap{max-width:820px;padding-block:clamp(36px,6vw,84px);line-height:1.65}
.journal h1{font-size:clamp(36px,5vw,66px);line-height:1.05;margin:22px 0;letter-spacing:-.04em}
.journal h2{font-size:clamp(24px,3vw,34px);line-height:1.15;margin:38px 0 12px}
.journal p,.journal li{font-size:clamp(17px,2vw,20px);margin:16px 0;line-height:1.65}
.journal a:not(.btn){text-decoration:underline;text-underline-offset:4px}
.journal img{width:100%;height:auto;border-radius:22px;margin:14px 0}
.journal .eyebrow{font-size:13px;flex-wrap:wrap}
.journal p,.journal li{color:#233550}
.journal nav,.editorial-share{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 20px}
.journal figure{margin:0}.journal figcaption{font-size:13px;color:#535b50}
.editorial-share button,.editorial-share a{border:1px solid #9fabb7;background:transparent;border-radius:5px;padding:10px;font-size:14px;text-decoration:none!important}
.editorial-cta,.editorial-card{padding:clamp(16px,4vw,32px);border:1px solid #d9d3c5;border-radius:14px;background:#fdfaf3;margin:30px 0}
.journal ul{padding-left:25px}.journal{overflow-wrap:anywhere}.journal [hidden]{display:none}
.journal a:focus-visible,.journal button:focus-visible{outline:3px solid #0b456b;outline-offset:3px}
</style>${body}</main>`);
  const extra = Object.fromEntries(Object.entries(services).map(([key,s])=>[key,{
    title:s.name+" in Newlands West, Durban | JRs Device Care",description:s.description,image:`/share/${s.card}-v1.jpg`,imageAlt:`JRs Device Care — ${s.name} in Newlands West, Durban`,
    html:render(`<a href="/repairs/">← All repairs</a><h1>${s.name} in Newlands West, Durban</h1><p>${s.intro}</p>
    <button class="btn lime" data-enquire="${s.topic}">Request a repair quote ↗</button>
    <img src="${s.image}" alt="${s.name} at the workshop" width="760" height="504" fetchpriority="high">
    <div class="jr-faults">${s.questions.map(([q,a],i)=>`<section><strong>0${i+1}</strong><div><h2>${q}</h2><p>${a}</p></div></section>`).join("")}</div>
    <h2>How much will it cost?</h2><p>We quote after checking the model, fault and parts needed. Choose email or WhatsApp in the enquiry form, or <a href="/contact/">contact the workshop</a> to arrange a drop-off.</p>
    <button class="btn lime" data-enquire="${s.topic}">Start my enquiry ↗</button>`)
  }]));
  return {...extra,...serviceGuides(pages.pricing.html),
    repairs:{...pages.repairs,description:"Cracked screen, weak battery or charging fault? Get a phone or iPhone repair quote from JRs Device Care in Newlands West, Durban.",title:"Phone & iPhone Repairs in Newlands West, Durban | JRs Device Care",
      html:pages.repairs.html.replace("Keep the device.<br>Lose the problem.","Phone &amp; iPhone repairs<br>in Newlands West, Durban")
      .replace("<h3>Laptops</h3>",'<h3><a href="/laptop-repairs-durban/">Laptop repairs ↗</a></h3>')
      .replace("<h3>Electronics</h3>",'<h3><a href="/electronics-repairs-durban/">Electronics repairs ↗</a></h3>')
      .replace("<h3>Tablets</h3>",'<h3><a href="/electronics-repairs-durban/">Tablet repairs ↗</a></h3>')},
    blog:{title:"Technology, education & device reviews | JR’s Device Care blog",description:"Repair or upgrade? Read device reviews, practical repair tips and buying advice for South Africans from the JRs Device Care team in Durban.",
      image:"/share/blog-v1.jpg",imageAlt:"JRs Device Care — Device reviews and repair tips",
      html:render(`<div class="eyebrow">JRs Device Care / Durban</div><h1>Technology, education &amp; device reviews</h1>${featureCard}
      <a href="/${slug}/">${cover}<h2>${headline}</h2></a>${byline}<p>${summary}</p><a class="btn lime" href="/${slug}/">Read the review ↗</a>`)},
    [articleSlug]:{...feature,html:render(renderFeature()),authorPath},
    [authorSlug]:{title:author.name+" | Technology Entrepreneur & AI Developer",description:author.bio[0],image:"/share/brandon-author.jpg",imageAlt:"Brandon TJ Nkabinde — JR’s Device Care author profile",dateModified:author.modified,html:render(renderAuthor())},
    "blog/iphone-duo-review":{datePublished:"2026-12-18",dateModified:"2026-12-23",category:"Device reviews",authorPath,title:headline+" | JRs Device Care",description:summary,image:"/share/duo-review-v1.jpg",imageAlt:"JRs Device Care — iPhone Duo review by Brandon TJ Nkabinde",html:render(article.replace("</article>", `<h2>Related insight</h2><p><a href="/${articleSlug}/">${feature.headline}</a></p></article>`))}
  };
}

