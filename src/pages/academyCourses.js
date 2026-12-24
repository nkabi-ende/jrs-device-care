import { academy, publisher, breadcrumb } from "../lib/editorialSchema.js";
import { siteOrigin } from "../lib/pageHead.js";


export const beginnerSchedule = [{month:"January 2027", start:"2027-01-18", end:"2027-01-29", online:"18–22 January", practical:"25–29 January", deadline:"14 January", balance:"15 January"}, {month:"February 2027", start:"2027-02-15", end:"2027-02-26", online:"15–19 February", practical:"22–26 February", deadline:"11 February", balance:"12 February"}];

export const academyIntakes = beginnerSchedule.map(c => c.month);
export const courses = [
  {
    id: "beginner", name: "Beginner", fee: 13990, scope: "2 weeks",
    label: "Start here · Phones and tablets",
    description: "Learn the building blocks of electronics and practise common phone and tablet repairs.",
    highlights: ["Phone screens, batteries and basic fault finding", "One online week and five supervised workshop days"],
    kit: "Precision tools, opening tools, digital multimeter, anti-static work mat, ESD accessories, starter consumables and carry case. Proposed enhanced package; confirm contents before booking.",
  },
  {
    id: "intermediate", name: "Intermediate", fee: 15990, scope: "4 weeks total",
    label: "Laptops, wearables and soldering",
    description: "Build on Beginner with multi-device diagnostics, multimeter work and supervised soldering.",
    highlights: ["Laptop and smartwatch diagnostics", "Includes Beginner and an additional workshop week"],
    kit: "Beginner kit plus a soldering and hot-air station, multimeter and practice boards.",
  },
  {
    id: "advanced", name: "Advanced", fee: 22990, scope: "6 weeks total",
    label: "Complex hardware and board repair",
    description: "Work through complex faults, hardware replacement and board-level repairs under supervision.",
    highlights: ["Microsoldering practice and a final repair case", "Includes all three stages"],
    kit: "Full Intermediate kit, plus use of specialist bench equipment during the workshop.",
  },
];

export const formatFee = fee => "R" + fee.toLocaleString("en-US");

export function renderAcademyCourses() {
  const cards = courses.map(course => `
    <article class="course-card" id="${course.id}" aria-labelledby="${course.id}-title">
      <p class="course-label">${course.label}</p>
      <h3 id="${course.id}-title">${course.name}</h3>
      <p class="course-fee">${formatFee(course.fee)} <small>total fee</small></p>
      <p class="course-scope">${course.scope}</p>${course.id === "beginner" ? `<p><strong>${formatFee(course.fee / 2)} deposit</strong> · Remaining 50% due before training.</p>` : ""}
      <p class="course-description">${course.description}</p>
      <ul>${course.highlights.map(highlight => `<li>${highlight}</li>`).join("")}</ul>
      <div class="course-kit"><strong>Kit you keep</strong><p>${course.kit}</p></div>
      <div class="course-actions">
        <button class="btn course-enquire" type="button" data-enquire="Academy training" data-course="${course.id}">Enquire for ${course.name}</button>
        <a class="course-guide-link" href="/academy-media/${course.id}-overview.pdf?v=2027" download>${course.name} overview (PDF)</a>
      </div>
    </article>`).join("");

  return `<section class="academy-levels" id="curriculum" aria-labelledby="levels-title">
    <div class="course-heading"><div><p class="academy-kicker">Courses and fees</p>
    <h2 id="levels-title">Choose your repair course.</h2>
    <p>Every level includes a take-home kit, a Technician Playbook, supervised practice and a repair portfolio. Higher tiers include the earlier stages.</p></div>
    <button class="btn outline" type="button" data-prospectus>Download 16-page prospectus</button></div>
    <div class="course-grid">${cards}</div>
    <dialog id="prospectus-dialog" aria-labelledby="prospectus-title"><button type="button" data-dismiss autofocus aria-label="Close prospectus form">×</button>
    <img src="/jrs-logo.jpeg" width="44" height="44" alt="JRs Device Care Academy">
    <h2 id="prospectus-title">Get the Academy prospectus</h2><p>Compare courses, fees, starter kits and workshop commitments in the full 16-page guide. Enter your details to download it and receive a copy by email.</p>
    <form><label>Full name<input required name="name" autocomplete="name" minlength="2" maxlength="150"></label>
    <label>Email address<input required name="email" type="email" autocomplete="email" maxlength="254"></label>
    <label>Phone number<input required name="phone" type="tel" autocomplete="tel" minlength="7" maxlength="32"></label>
    <p class="small">We use your details to send the prospectus and follow up about the course.</p>
    <button class="btn lime" type="submit">Download &amp; email my prospectus</button><p role="status" aria-live="polite"></p></form></dialog>
  </section>`;
}

export function renderAcademyIntakes() {
  return `<section class="academy-intakes" id="intakes" aria-labelledby="intakes-title">
    <div><p class="academy-kicker">Durban workshops · 2027</p><h2 id="intakes-title">Choose your intake.</h2>
    <p>Two weeks. ${formatFee(courses[0].fee)} tuition, with a ${formatFee(courses[0].fee/2)} deposit after your application is accepted. Planned capacity: 25 students per cohort. Dates, venue and availability are confirmed before payment.</p></div>
    <div class="academy-pathways__cards">${beginnerSchedule.map(c => `
      <article><p class="academy-kicker">${c.month}</p><h3>${c.online.split("–")[0]}–${c.practical.split("–")[1]} 2027</h3>
      <p>Online: ${c.online}<br>Practical: ${c.practical}<br>Apply by: ${c.deadline}<br>Balance due: ${c.balance}</p>
      <button class="btn lime" type="button" data-enquire="Academy training" data-course="beginner" data-intake="${c.month}">Apply for ${c.month}</button></article>`).join("")}</div>
    <p><a class="btn outline" href="/academy/beginner/">Explore the Beginner course ↗</a></p><p><a class="btn outline" data-consultation href="https://wa.me/27716865256?text=Hi%20JRs%20Academy%2C%20I%20would%20like%20a%20free%20admissions%20consultation.">Request a free admissions consultation</a></p>
  </section>
  <section class="academy-pathways" id="onboarding" aria-labelledby="onboarding-title">
    <p class="academy-kicker">Beginner admissions</p><h2 id="onboarding-title">From application to your first workshop</h2>
    <div class="academy-pathways__cards">
      <article><h3>1. Apply</h3><p>Choose your intake and keep your reference. Admissions will confirm availability, dates, venue and the refund terms. Applying does not reserve a seat.</p></article>
      <article><h3>2. Confirm your place</h3><p>After acceptance, sign the agreement and follow the invoice instructions for the 50% deposit. We confirm enrolment only after checking the signed agreement and cleared funds. A payment screenshot is insufficient.</p></article>
      <article><h3>3. Get ready</h3><p>Check your welcome email for your student ID, balance deadline and online access instructions. Reply privately with your shirt size if requested. Bring your ID to the practical workshop.</p></article>
    </div><p><a href="/academy/onboarding/">View your full onboarding checklist ↗</a></p><p>Need help? <a href="mailto:enquiries@jrsdevicecare.co.za">Email admissions</a> with your reference. Never share a password, PIN or bank login.</p>
  </section>
  <section class="academy-pathways" aria-labelledby="starter-package-title">
    <div><p class="academy-kicker">Learn · Repair · Build</p><h2 id="starter-package-title">More than a training course.</h2><p>Our enhanced Beginner package is designed to help you continue practising after the workshop. Confirm final inclusions with admissions before enrolling.</p></div>
    <div class="academy-pathways__cards">
      <article><h3>Technical starter equipment</h3><p>Personal precision tools, multimeter, work mat, ESD accessories, starter consumables and carry case.</p></article>
      <article><h3>Academy welcome pack</h3><p>Proposed branded golf shirt, student ID, digital handbook and JRs-issued certificate on successful assessment.</p></article>
      <article><h3>Technician business starter pack</h3><p>Repair intake, quotation and pricing templates, supplier directory and business launch guidance.</p></article>
      <article><h3>Continue learning</h3><p>Proposed 90-day structured alumni support with monthly group Q&amp;A sessions.</p></article>
    </div>
  </section>`;
}

export function academyCourseSchema() {
  const base = siteOrigin + "/academy/";
  return {
    "@context": "https://schema.org",
    "@graph": [publisher, academy, breadcrumb("/academy/","Academy"), ...courses.map(course => ({
      "@type": "Course", "@id": base + "#" + course.id, url: base + "#" + course.id,
      name: "JRs Device Care Technician — " + course.name, description: course.description,
      provider: { "@id": academy["@id"] },
      hasCourseInstance: {"@type":"CourseInstance",courseMode:["online","onsite"],courseWorkload: "P"+({beginner:2,intermediate:4,advanced:6}[course.id])+"W",location:{"@type":"Place",name:"Durban, KwaZulu-Natal"}},
      offers: { "@type": "Offer", category: "Paid", price: course.fee, priceCurrency: "ZAR", url: base + "#" + course.id },
    }))],
  };
}

export function renderAcademyPage(html) {
  return html
    .replace("Take-home kit included", "R6,995 deposit · kit included")
    .replace('<!-- academy-courses -->', renderAcademyCourses())
    .replace('<!-- academy-intakes -->', renderAcademyIntakes())
    .replace('<a class="btn outline" href="#curriculum">Compare all courses</a>',
      '<button class="btn outline" type="button" data-prospectus>Download 16-page prospectus</button>')
    .replace('<a class="academy-hero__intakes" href="#intakes">', '<a class="academy-hero__intakes" href="#curriculum">Compare all courses</a> · <a class="academy-hero__intakes" href="#intakes">')
    .replace('>Get the prospectus</button>', '>Download 16-page prospectus</button>');
}

