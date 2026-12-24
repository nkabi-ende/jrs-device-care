// Shared editorial registry: consumed by the browser and static build.
export const authorSlug = "authors/brandon-tj-nkabinde";
export const articleSlug = "blog/practical-skills-youth-employment-south-africa";
export const authorPath = "/" + authorSlug + "/";
export const articlePath = "/" + articleSlug + "/";
export const author = {
  name: "Brandon TJ Nkabinde", designation: "Technology Entrepreneur | Senior Product Architect | AI Developer",
  location: "Durban, KwaZulu-Natal, South Africa",
  modified: "2026-12-23",
  expertise: ["Artificial intelligence", "Product architecture", "Life insurance operations", "Financial services", "FinTech", "InsurTech", "Digital transformation", "Product strategy", "Blockchain technology", "Enterprise development"],
  bio: [
    "Brandon TJ Nkabinde is a Durban-born South African technology entrepreneur, senior product architect and AI developer with over a decade of entrepreneurial experience.",
    "His professional background spans artificial intelligence, financial technology, life insurance operations, digital transformation, product architecture, blockchain technology and enterprise development.",
    "His work brings together traditional financial services, emerging technologies and operational innovation, with experience across the development of digital products, business systems and technology-driven solutions.",
    "His entrepreneurial and professional portfolio includes KZN AI Solutions, Outcomes, AA Wealth Management, JR’s Device Care, Fuelr, Block Labs, EdSocio and TalentScreen Pro.",
    "Through his ventures, Brandon is focused on leveraging technology to solve real-world problems, expand economic participation and create sustainable business opportunities.",
    "He is particularly passionate about youth entrepreneurship, practical technical education, financial inclusion and South Africa’s evolving digital economy."
  ],
  profiles: ["https://github.com/nkabi-ende", "https://za.linkedin.com/in/brandon-tj-nkabinde", "https://brandon-tj-nkabinde.angel-nkabinde73.chatgpt.site/"],
  ventures: [
    ["KZN AI Solutions", "Product and technology collaboration across AI, digital transformation and software delivery", "https://kznaisolutions.com/"],
    ["Outcomes", "Co-founder and CEO; prediction market product and platform architecture", "https://outcomes.co.za/"],
    ["AA Wealth Management", "Operations and innovation leadership across life insurance, financial services and digital systems", "https://aawealthmanagement.co.za/"],
    ["JR’s Device Care", "Electronics repair and practical technical education", "/academy/"],
    ["Fuelr", "Fuel-credit technology for e-hailing drivers", "https://theopenletter.io/p/uber-fuel-credit"],
    ["Block Labs / EdSocio", "Education technology and digital product development", "https://specialprojects.news24.com/young-mandelas-2023-innovation/"],
    ["TalentScreen Pro", "AI-powered recruitment and candidate assessment, developed for EmployMate", "https://brandon-tj-nkabinde.angel-nkabinde73.chatgpt.site/#work"],
    ["EmployMate", "Former lead product manager for a remote talent marketplace (professional CV)", "https://za.linkedin.com/in/brandon-tj-nkabinde"],
    ["Verdict", "Product direction and technical implementation (professional portfolio)", "https://brandon-tj-nkabinde.angel-nkabinde73.chatgpt.site/#work"],
    ["RCG Markets", "Former co-founder, director and product owner; financial technology product delivery (professional CV)", "https://za.linkedin.com/in/brandon-tj-nkabinde"]
  ],
  media: [
    ["The Open Letter — Fuelr and fuel credit", "https://theopenletter.io/p/uber-fuel-credit"],
    ["News24 — Young Mandelas 2023: Innovation", "https://specialprojects.news24.com/young-mandelas-2023-innovation/"]
  ]
};
export const references = [
  ["National Development Plan 2030", "https://www.gov.za/NationalDevelopmentPlan2030"],
  ["National Skills Development Plan 2030", "https://www.gov.za/documents/notices/skills-development-act-national-skills-development-plan-nsdp-promulgation-06-mar"],
  ["National Youth Policy 2020–2030", "https://www.gov.za/documents/other/national-youth-policy-2020-2030-05-mar-2021"],
  ["National Digital and Future Skills Strategy", "https://www.gov.za/documents/notices/national-digital-and-future-skills-strategy-south-africa-23-sep-2020"],
  ["Digital and Future Skills Implementation Programme (2021–2025)", "https://www.dcdt.gov.za/sites/default/files/reports/Implementation%20Programme%20Guide%20for%20the%20National%20Digital%20and%20Future%20Skills%20Strategy%20of%20South%20Africa.pdf"],
  ["South African Economic Reconstruction and Recovery Plan", "https://www.gov.za/documents/other/south-african-economic-reconstruction-and-recovery-plan-15-oct-2020"],
  ["Statistics South Africa — Youth and the Labour Market, Q1 2026", "https://www.statssa.gov.za/?p=19526"]
];
const ref = i => '<a href="' + references[i][1] + '">' + references[i][0] + '</a>';
export const feature = {
  headline: "Beyond the Classroom: Building South Africa’s Next Generation of Technicians",
  title: "Practical Skills for Unemployed Youth in South Africa",
  description: "Discover how JR’s Device Care Academy aims to empower unemployed youth through practical device repair training, entrepreneurship and technical skills development.",
  image: "/share/beyond-the-classroom-og-v2.jpg",
  imageAlt: "Beyond the Classroom — Building South Africa’s Next Generation of Technicians, by Brandon TJ Nkabinde",
  featured: "/service-media/beyond-the-classroom-technical-skills-south-africa.webp",
  category: "Technology, Education & Economic Development",
  datePublished: "2026-12-23", dateModified: "2026-12-23",
  keywords: ["practical skills for unemployed youth in South Africa", "technical skills training", "youth entrepreneurship", "electronic device repair training", "phone repair courses Durban"],
  citations: references.map(r => r[1])
};
const body = `
<p>Having spent over a decade on my entrepreneurial journey, I have come to appreciate that one of the most valuable things you can give someone is the ability to create value for themselves.</p>
<p>As a Durban-born technology entrepreneur, I often find myself thinking about the opportunities that exist within our country and the number of young people who remain disconnected from them.</p>
<p>We live in an era where technology is advancing faster than our ability to adequately prepare people for it. Yet, in South Africa, we still have young people whose economic prospects are largely determined by whether they completed matric, could afford tertiary education or had access to the right opportunities.</p>
<p>${ref(6)} reported unemployment rates of 60.9% for economically active young people aged 15–24 and 40.6% for those aged 25–34 in the first quarter of 2026.</p>
<p>I believe we need to challenge that.</p>
<p>Not everyone will become a doctor, an accountant or a software engineer. But that does not mean they cannot become highly skilled professionals, successful entrepreneurs or meaningful contributors to our economy.</p>
<p>There is tremendous value in knowing how to work with your hands.</p>
<h2>The Overlooked Opportunity in the Digital Economy</h2>
<p>When we speak about the digital economy, artificial intelligence and the Fourth Industrial Revolution, we tend to focus heavily on software, coding and emerging digital platforms.</p>
<p>What we often overlook is the physical technology that makes all of this possible.</p>
<p>Every smartphone, laptop, drone, computer, robotic system and connected device requires people who understand how it works, how to maintain it and how to repair it.</p>
<p>These are not insignificant skills. They are fundamental to the sustainability of a technology-driven economy.</p>
<p>Consider the number of smartphones and laptops being used across South Africa today. Behind every damaged screen, faulty motherboard or malfunctioning device is a problem that someone with the appropriate technical skills can solve and potentially earn a living from.</p>
<p>For an unemployed young person, that represents an opportunity.</p>
<p>For an entrepreneur, it represents a market.</p>
<p>For South Africa, it represents an industry with the potential to support employment, enterprise development and greater economic participation.</p>
<h2>Why We Are Building JR’s Device Care Academy</h2>
<p>At JR’s Device Care, we want to do more than <a href="/repairs/">repair electronic devices</a>. We want to develop the people who will become the next generation of technicians, innovators and technology entrepreneurs.</p>
<p>That is the thinking behind <a href="/academy/">JR’s Device Care Academy</a>.</p>
<p>Our immediate focus is on equipping individuals with commercially relevant electronic device repair skills through structured education, facilitator-led learning and practical workshop experience.</p>
<p>Through our <a href="/academy/#beginner">Beginner</a>, <a href="/academy/#intermediate">Intermediate</a> and <a href="/academy/#advanced">Advanced</a> training programmes, we aim to develop competencies in smartphone repairs, electronic diagnostics, hardware replacement, laptop repairs, soldering, component-level repairs and other technical disciplines.</p>
<p>But the ambition goes well beyond teaching someone how to replace a broken screen.</p>
<p>We want our learners to understand the commercial value of their skills, how to identify opportunities within their communities and how to potentially establish businesses of their own.</p>
<p>Imagine a young person who has spent years looking for employment finally acquiring a skill that allows them to offer a service, earn an income and begin building something for themselves.</p>
<p>That is the kind of impact we want to work towards.</p>
<h2>Beyond Device Repairs: Our Vision for Technical Education</h2>
<p>Electronic device repair is our starting point, not the limitation of our vision.</p>
<p>Over time, our ambition is to establish JR’s Device Care Academy as a comprehensive technical and digital skills development centre, expanding into areas such as:</p>
<ul><li>Robotics, automation and embedded systems.</li><li>Drone technology, hardware maintenance and diagnostics.</li><li>Advanced electronics and micro-soldering.</li><li>Computer hardware, networking and IT infrastructure.</li><li>Internet of Things (IoT) and smart technologies.</li><li>3D printing, prototyping and digital fabrication.</li><li>Artificial intelligence-enabled hardware and technical systems.</li></ul>
<p>These are industries that will increasingly shape the way we live, work and conduct business.</p>
<p>I want young South Africans, particularly those from underserved communities, to have the opportunity to participate in these industries rather than simply observe their development from the outside.</p>
<p>Our responsibility is to help prepare people for the economy that is emerging, not only the economy that already exists.</p>
<h2>Turning National Policy Into Practical Opportunity</h2>
<p>South Africa already has a number of policy frameworks that recognise the importance of skills development, youth empowerment and economic inclusion.</p>
<p>The ${ref(0)}, ${ref(1)}, ${ref(2)} and ${ref(3)} all provide important direction for the development of a more skilled and economically inclusive society. The ${ref(4)} and ${ref(5)} provide further context for turning these objectives into practical action.</p>
<p>However, policy alone will not close the unemployment gap.</p>
<p>There needs to be greater participation from the private sector, entrepreneurs, educational institutions and businesses that understand where real commercial opportunities exist.</p>
<p>As entrepreneurs, I believe we have a responsibility to look beyond the growth of our own businesses and consider how the industries we operate in can create opportunities for others.</p>
<p>Through JR’s Device Care Academy, we want to contribute to translating these national development objectives into practical, accessible learning opportunities.</p>
<p>We also recognise the potential for collaboration with government institutions, corporate organisations, skills development agencies and funding partners to make technical education accessible to young people who would otherwise be unable to afford it.</p>
<h2>Building a Future That Includes More People</h2>
<p>I do not believe that every young South African needs to follow the same educational or professional journey to become successful.</p>
<p>What I do believe is that every young person deserves a credible opportunity to develop a skill, earn a living and contribute meaningfully to society.</p>
<p>There is also something particularly powerful about developing these skills within our own communities. A local technician can help a student regain access to online education, help a small business keep operating and help a family avoid the expense of replacing a device.</p>
<p>That same technician could eventually establish a business, employ others and pass their knowledge on to the next generation.</p>
<p>This is how practical education can begin to create economic value beyond the individual.</p>
<p>We may not be able to solve South Africa’s unemployment crisis on our own, but we can contribute towards solving it, one technician, one entrepreneur and one community at a time.</p>
<p>That is the vision behind JR’s Device Care Academy.</p>
<p>And we are only getting started.</p>`;
export const wordCount = body.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
export const byline = date => `<p class="eyebrow">By <a href="${authorPath}">${author.name}</a> · <time datetime="${date}">${new Intl.DateTimeFormat("en-ZA", {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(date))}</time></p>`;
export const featureCard = `<section class="editorial-card"><a href="${articlePath}"><img data-workshop src="${feature.featured}" width="1600" height="900" loading="lazy" alt="Editorial illustration of trainees learning electronics repair in a workshop"><h2>${feature.headline}</h2></a>${byline(feature.datePublished)}<p>${feature.description}</p><a class="btn lime" href="${articlePath}">Read the article ↗</a></section>`;
export const editorialLink = `<p class="editorial-callout"><a href="${articlePath}">Beyond the Classroom: Building South Africa’s Next Generation of Technicians ↗</a></p>`;
export function renderFeature() {
  const url = "https://jrsdevicecare.co.za" + articlePath;
  return `<article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a></nav><p class="eyebrow">${feature.category}</p>
  <h1>${feature.headline}</h1>${byline(feature.datePublished)}<p class="eyebrow">${Math.ceil(wordCount/220)} min read</p>
  <figure><img data-workshop src="${feature.featured}" width="1600" height="900" loading="eager" fetchpriority="high" alt="Young South African trainees working on smartphone electronics with a facilitator in a technical workshop"><figcaption>AI-generated editorial illustration; not actual Academy learners.</figcaption></figure>
  <div class="editorial-share" aria-label="Share article"><button type="button" data-share="native" hidden>Share</button><a data-share="whatsapp" href="https://wa.me/?text=${encodeURIComponent(feature.headline+" "+url)}">WhatsApp</a><a data-share="linkedin" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}">LinkedIn</a><button type="button" data-share="copy">Copy link</button><span role="status" aria-live="polite" data-share-status></span></div>
  ${body}
  <aside class="editorial-cta"><h2>Be Part of the Next Generation</h2><p>JR’s Device Care Academy offers practical electronic device repair training through Beginner, Intermediate and Advanced programmes, combining structured learning with hands-on workshop experience.</p><p>Whether you are an aspiring technician, an unemployed young person, an entrepreneur or an organisation looking to invest in skills development, we invite you to explore our Academy and become part of this vision.</p><p><strong>Learn a skill. Create opportunity. Build your future.</strong></p>
  <p><a class="btn lime" data-editorial-event="academy_cta_click" href="/academy/">Explore the Academy ↗</a></p><p><a data-editorial-event="prospectus_initiation" href="/academy/#curriculum">Get the full 16-page prospectus</a> · <a href="/academy-media/course-guide.pdf">View PDF</a></p><p><a href="/contact/?enquiry=academy">Academy enquiry</a> · <a data-editorial-event="whatsapp_enquiry_click" href="https://wa.me/27716865256?text=Hello%2C%20I%20am%20interested%20in%20Academy%20training">WhatsApp</a> · <a data-editorial-event="corporate_training_enquiry" href="mailto:enquiries@jrsdevicecare.co.za?subject=Corporate%20or%20sponsored%20Academy%20training">Corporate and sponsored training enquiries</a></p></aside>
  <h2>References and further reading</h2><ul>${references.map(([label,href])=>`<li><a href="${href}">${label}</a></li>`).join("")}</ul>
  <section><h2>About the Author</h2><p><a href="${authorPath}">${author.name}</a> — ${author.designation}.</p><p>${author.bio[0]} ${author.bio[1]}</p><p>Through his ventures, he is passionate about leveraging technology, practical education and entrepreneurship to create accessible pathways into South Africa’s evolving digital economy.</p></section>
  <h2>Related insights</h2><p><a href="/blog/iphone-duo-review/">iPhone Duo review: would you open it often enough?</a></p><p><a href="/franchise/">Explore entrepreneurship opportunities</a></p></article>`;
}
export function renderAuthor() {
  return `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / Author</nav><p class="eyebrow">Author profile</p><h1>${author.name}</h1><p><strong>${author.designation}</strong></p><p>${author.location}</p>${author.bio.map(p=>`<p>${p}</p>`).join("")}<h2>Areas of expertise</h2><ul>${author.expertise.map(x=>`<li>${x}</li>`).join("")}</ul><h2>Professional ventures and projects</h2><ul>${author.ventures.map(([n,d,u])=>`<li><a href="${u}"><strong>${n}</strong></a> — ${d}</li>`).join("")}</ul><h2>Professional profiles</h2><ul>${author.profiles.map((u,i)=>`<li><a href="${u}">${["GitHub","LinkedIn","Product portfolio"][i]}</a></li>`).join("")}</ul><h2>Media references</h2><ul>${author.media.map(([n,u])=>`<li><a href="${u}">${n}</a></li>`).join("")}</ul><h2>Published insights</h2>${featureCard}<p><a href="/blog/iphone-duo-review/">iPhone Duo review: would you open it often enough?</a></p>`;
}
export function initializeEditorial(root, page) {
  if (!root || ![articleSlug, authorSlug, 'blog'].includes(page)) return;
  const controller = new AbortController();
  for (const img of root.querySelectorAll('img[data-workshop]')) {
    const fallback = () => {
      if (img.getAttribute('src') !== feature.featured) return;
      img.src = '/service-media/beyond-the-classroom-workshop.jpg';
    };
    img.addEventListener('error', fallback, {once:true, signal:controller.signal});
    if (img.complete && !img.naturalWidth) fallback();
  }
  if (page === 'blog') return () => controller.abort();
  const track = (event, params={}) => { if (typeof window.gtag === "function") window.gtag("event",event,{content_slug:page,...params}); };
  track(page === authorSlug ? "author_profile_view" : "article_view");
  const native = root.querySelector('[data-share="native"]');
  if (native && navigator.share) native.hidden = false;
  root.addEventListener("click", async event => {
    const button = event.target.closest("[data-share],[data-editorial-event]");
    if (!button) return;
    if (button.dataset.editorialEvent) track(button.dataset.editorialEvent);
    const method = button.dataset.share;
    if (!method) return;
    track("article_share", {method});
    const url = "https://jrsdevicecare.co.za" + articlePath;
    const status = root.querySelector("[data-share-status]");
    try {
      if (method === "native") await navigator.share({title:feature.headline,url});
      if (method === "copy") { await navigator.clipboard.writeText(url); status.textContent="Link copied"; }
    } catch (error) { if (error.name !== "AbortError") status.textContent="Unable to share. Copy the address from your browser."; }
  }, {signal:controller.signal});
  return () => controller.abort();
}

