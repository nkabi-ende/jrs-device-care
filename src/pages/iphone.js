// Starting prices in rand, including fitting. Genuine Apple supply is quoted separately.
const bands = [
  ["7, 8 & SE (2nd–3rd gen)", 499, 749],
  ["X, XR & XS series", 599, 1099],
  ["11 series", 649, 1299],
  ["12 series", 749, 1599],
  ["13, 13 mini & 13 Pro", 849, 1899],
  ["13 Pro Max", 899, 2499],
  ["14 series", 999, 2499],
  ["15 series", 1199, 2999],
  ["16 series", 1399, 3499],
  ["17 series, Air & newer", null, null],
];
const price = value => value ? 'R' + value.toLocaleString('en-US') : 'Quote';
const rows = bands.map(([model,battery,screen]) =>
  `<tr><th scope="row">iPhone ${model}</th><td>${price(battery)}</td><td>${price(screen)}</td></tr>`).join('');
const featured = price(bands.find(([model]) => model === "13 Pro Max")[1]);

export const iphoneSchema = {
  "@context":"https://schema.org", "@type":"Service",
  name:"iPhone battery and screen replacement",
  provider:{"@id":"https://jrsdevicecare.co.za/#business"},
  areaServed:"Durban", url:"https://jrsdevicecare.co.za/iphone-repair-prices/"
};

export function iphonePages(pages) {
  const link = '<a class="btn lime" style="margin-top:20px" href="/iphone-repair-prices/">See iPhone repair prices ↗</a>';
  const linked = page => ({...page, html:page.html.replace('</p></div><section', '</p>'+link+'</div><section')});
  const main = `<main class="ip"><div class="wrap">
<style>
.ip .pair{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4vw,64px);align-items:center;padding-block:clamp(28px,5vw,72px)}
.ip .pair>*{min-width:0}
.ip img{width:100%;border-radius:24px;object-fit:cover;aspect-ratio:1.6}
.ip h1{font-size:clamp(40px,5.6vw,80px);line-height:1.02;margin:16px 0}
.ip h2{font-size:clamp(28px,3.6vw,52px);line-height:1.08;margin:14px 0}
.ip p{margin:14px 0;line-height:1.6}
.ip table{width:100%;margin:24px 0;border-collapse:collapse;font-size:clamp(14px,1.4vw,18px)}
.ip td,.ip th{padding:16px 6px;border-bottom:1px solid #8795a555;text-align:right}
.ip th:first-child{text-align:left;width:50%}
.ip tbody tr:nth-child(6){background:#ffb51a24}
.ip .btn{margin:6px 4px 6px 0;white-space:normal}
@media(max-width:740px){.ip .pair{grid-template-columns:1fr}.ip .pair img{aspect-ratio:2.2}.ip .btn{width:100%}}
</style>
<div class="pair"><div><div class="eyebrow">Newlands West / Durban</div>
<h1>iPhone repair prices</h1>
<p>Compare battery and screen replacement costs, including fitting. Choose a premium compatible part or ask for a genuine Apple quote.</p>
<a class="btn lime" href="#models">Find my iPhone ↓</a></div>
<img src="/share/iphone.jpg" alt="Technician holding a graphite iPhone at a repair bench"></div>
<section class="content-box"><div class="eyebrow">iPhone 13 Pro Max</div>
<h2>Battery replacement from ${featured}</h2>
<p>That includes a premium compatible battery and fitting. For a genuine Apple battery, we’ll check stock and confirm the fitted price before you book.</p>
<button class="btn lime" data-enquire="iPhone 13 Pro Max battery repair — premium compatible">Quote compatible ↗</button>
<button class="btn outline" data-enquire="iPhone 13 Pro Max battery repair — genuine Apple">Quote genuine Apple ↗</button></section>
<section id="models" style="padding-top:64px;scroll-margin-top:80px">
<div class="eyebrow">Premium compatible parts</div><h2>Starting prices by model</h2>
<p>Find your model under Settings → General → About. Each row shows the lowest fitted price for that group. Pro, Max and OLED options can cost more.</p>
<table aria-label="Compatible iPhone repairs from prices in rand"><thead><tr><th scope="col">Model</th><th scope="col">Battery</th><th scope="col">Screen</th></tr></thead><tbody>${rows}</tbody></table>
<p>For charging ports, cameras, back glass or a model you don’t see, request a quote. We confirm the final price after assessment.</p>
<button class="btn lime" data-enquire="iPhone repair quote">Get a quote by email or WhatsApp ↗</button></section>
<section class="pair"><img loading="lazy" src="/iphone-battery.webp" alt="Replacement battery beside an opened iPhone">
<div><h2>Which part should I choose?</h2>
<p><strong>Premium compatible</strong> is a third-party replacement. It costs less, but iOS may show an Unknown Part message and battery health readings may be inaccurate.</p>
<p><strong>Genuine Apple</strong> parts are quoted by model and availability. Ask us to confirm part origin, calibration and expected feature support before you approve the repair.</p>
<a href="/pricing/">All device repair prices ↗</a></div></section></div></main>`;
  return {
    pricing:{...linked(pages.pricing),description:"What will your phone repair cost? Compare screen, battery and charging repair prices in Durban, then request a quote for your model."}, repairs:linked(pages.repairs),
    "iphone-repair-prices":{
      title:"iPhone Repair Prices in Durban | Batteries & Screens | JRs Device Care",
      description:"Compare iPhone battery and screen prices including fitting in Newlands West, Durban. Get a quote for premium compatible or genuine Apple parts.",
      image:"/share/iphone-prices-v1.jpg", imageAlt:"JRs Device Care — iPhone battery and screen repair prices in Durban",
      html:pages.pricing.html.replace(/<main>[\s\S]*?<\/main>/,main)
    }
  };
}
