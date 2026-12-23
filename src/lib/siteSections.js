import { editorialLink } from "../pages/editorial.js";
// Canonical public sections. Use the same concise labels in navigation and
// the homepage directory so visitors (and crawlers) can identify each division.
export const siteSections = [
  { path: "/repairs/", label: "Device Repairs", menu: "Repairs" },
  { path: "/pricing/", label: "Repair Prices", menu: "Pricing" },
  { path: "/shop/", label: "Pre-Owned Devices", menu: "Shop devices" },
  { path: "/academy/", label: "JRs Academy", menu: "JRs Academy", title: "JRs Academy | Device Repair Training in Durban" },
  { path: "/corporate/", label: "Corporate Device Support", menu: "Corporates", title: "Corporate Device Repairs & Fleet Support in Durban | JRs" },
  { path: "/cctv/", label: "CCTV Installation", menu: "CCTV", title: "CCTV Installation in Durban | JRs Device Care" },
  { path: "/franchise/", label: "For Entrepreneurs", menu: "For entrepreneurs", title: "For Entrepreneurs | JRs Phone Repair Franchise in Durban" },
  { path: "/blog/", label: "Device Repair Blog", menu: "Blog" },
  { path: "/contact/", label: "Contact & FAQs", menu: "Contact" },
];

const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const canonicalSection = path => path.endsWith("/") ? path : path + "/";
export function sectionTitle(path, fallback) {
  return siteSections.find(section => section.path === canonicalSection(path))?.title || fallback;
}

export function renderHomeSectionDirectory() {
  // Editorial content remains available in the main nav; the homepage grid
  // highlights the eight core service, business and contact destinations.
  const links = siteSections.filter(section => section.path !== "/blog/").map(section =>
    `<li><a href="${section.path}">${escape(section.label)}<span aria-hidden="true">↗</span></a></li>`
  ).join("");
  return `<nav class="home-section-directory" aria-labelledby="home-section-directory-title">
    <h2 id="home-section-directory-title">Explore JRs Device Care</h2><ul>${links}</ul>
  </nav>`;
}

export function renderSectionFooter(html) {
  return html
    .replace('href="/academy/">Device repair academy</a>', 'href="/academy/">JRs Academy</a>')
    .replace('href="/corporate/">Corporate device support</a>', 'href="/corporate/">Corporate Device Support</a>')
    .replace('href="/cctv/">CCTV camera installations</a>', 'href="/cctv/">CCTV Installation</a>')
    .replace('href="/shop/">Shop second-hand devices</a>', 'href="/shop/">Pre-Owned Devices</a>')
    .replace('href="/franchise/">Franchise opportunity</a>', 'href="/franchise/">For Entrepreneurs — Franchise</a>');
}

export function renderSectionNavigation(html, path) {
  switch (canonicalSection(path)) {
    case "/":
      html = html
        .replace(/<div class="strip"><span>01 \/ DEVICE REPAIRS<\/span>[\s\S]*?<\/div>/, renderHomeSectionDirectory())
        .replace("Explore the Durban phone repair franchise", "For Entrepreneurs — explore the franchise")
        .replace("Explore CCTV installation services", "CCTV Installation")
        .replace('>Explore the academy</a>', '>Explore JRs Academy</a>')
        .replace('>December & January intakes · Full course details ↗</a>', '>JRs Academy — courses and intakes ↗</a>')
        .replace('More uptime.<br>Less disruption.', 'Corporate device support.<br>Less disruption.')
        .replace('<button class="btn" data-enquire="Commercial services">Discuss your business needs ↗</button>',
          '<div class="actions"><a class="btn outline" href="/corporate/">Corporate Device Support ↗</a><button class="btn" data-enquire="Commercial services">Discuss your business needs ↗</button></div>');
      break;
    case "/academy/":
      html = html.replace('Learn device repair.<br>Take the tools home.', 'JRs Academy.<br>Learn device repair.');
      break;
    case "/corporate/":
      html = html.replace('Less downtime.<br>More doing.', 'Corporate device support.<br>Less downtime.');
      break;
    case "/cctv/":
      html = html.replace('See what matters.<br><em>Secure what’s yours.</em>', 'CCTV installation.<br><em>Secure what’s yours.</em>');
      break;
  }
  if (["/academy/","/corporate/","/franchise/"].includes(canonicalSection(path))) html = html.replace("</main>", editorialLink + "</main>");
  return html.replace(/<footer\b[\s\S]*?<\/footer>/, footer => renderSectionFooter(footer));
}
