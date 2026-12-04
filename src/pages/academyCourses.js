import { siteOrigin } from "../lib/pageHead.js";

export const courses = [
  {
    id: "beginner", name: "Beginner", fee: 9990, scope: "2 weeks",
    label: "Phones and tablets",
    description: "Learn electricity, PCB basics and simple schematics. Practise phone screen and battery replacements and tablet fault assessment.",
    skills: ["One theory week online", "Five supervised workshop days"],
    kit: "Precision drivers, opening tools, an anti-static mat and starter supplies.",
    evidence: "A circuit worksheet, two repair job cards and before-and-after checks.",
  },
  {
    id: "intermediate", name: "Intermediate", fee: 15990, scope: "4 weeks total",
    label: "Laptops, wearables and soldering",
    description: "Follow schematics, read a multimeter, diagnose laptop and smartwatch faults and practise soldering on donor boards.",
    skills: ["Includes Beginner", "Adds an online week and five workshop days"],
    kit: "Beginner kit plus a soldering and hot-air station, multimeter and practice boards.",
    evidence: "A laptop case, smartwatch assessment, measurement log and inspected soldering sample.",
  },
  {
    id: "advanced", name: "Advanced", fee: 22990, scope: "6 weeks total",
    label: "Complex hardware and board repair",
    description: "Use measurements to investigate board faults, replace complex hardware and practise microsoldering with a facilitator.",
    skills: ["Includes all three stages", "Adds an online week and five workshop days"],
    kit: "Full Intermediate kit, plus workshop access to microscopes, bench power supplies and specialist stations.",
    evidence: "A complex hardware task, donor-board rework and an individual diagnostic capstone.",
  },
];

export const formatFee = fee => "R" + fee.toLocaleString("en-US");

export function renderAcademyCourses() {
  const cards = courses.map(course => `
    <article class="course-card" id="${course.id}" aria-labelledby="${course.id}-title">
      <span class="course-label">${course.label}</span>
      <h3 id="${course.id}-title">${course.name}</h3>
      <p class="course-fee">${formatFee(course.fee)} <small>total</small></p>
      <p class="course-scope">${course.scope}</p>
      <p>${course.description}</p>
      <ul>${course.skills.map(skill => `<li>${skill}</li>`).join("")}</ul>
      <div class="course-kit"><strong>Kit you keep</strong><p>${course.kit}</p></div>
      <details><summary>What you’ll demonstrate</summary><p>${course.evidence}</p></details>
      <a class="course-guide-link" href="/academy-media/${course.id}-overview.pdf" download>${course.name} overview (PDF)</a>
      <button class="btn course-enquire" type="button" data-enquire="Academy training" data-course="${course.id}">Enquire for ${course.name}</button>
    </article>`).join("");

  return `<section class="academy-levels" id="curriculum" aria-labelledby="levels-title">
    <div class="course-heading"><div><h2 id="levels-title">Choose your repair course.</h2>
    <p>Every level includes tools to take home, a Technician Playbook, supervised practice, individual assessment and a portfolio. Higher levels include the earlier training.</p></div>
    <button class="btn" type="button" data-prospectus>Download the 16-page prospectus</button>
    <dialog id="prospectus-dialog" aria-labelledby="prospectus-title"><button type="button" data-dismiss aria-label="Close prospectus form">×</button>
    <img src="/jrs-logo.jpeg" width="44" height="44" alt="JRs Device Care Academy">
    <h2 id="prospectus-title">Download the prospectus</h2><p>See the modules, five-day workshop plans, assessments and take-home kits for all three courses.</p>
    <form><label>Full name<input required name="name" autocomplete="name" minlength="2" maxlength="150"></label>
    <label>Email address<input required name="email" type="email" autocomplete="email" maxlength="254"></label>
    <label>Phone number<input required name="phone" type="tel" autocomplete="tel" minlength="7" maxlength="32"></label>
    <p class="small">JRs Academy saves your details so our enquiries team can follow up about the course.</p>
    <button class="btn lime" type="submit">Download my prospectus</button><p role="status" aria-live="polite"></p></form></dialog></div>
    <div class="course-grid">${cards}</div>
    <details class="course-applications">
      <summary>MICT SETA curriculum mapping and certificate</summary>
      <p>Curriculum aligned to selected outcomes in the MICT SETA sector’s Mobile Computing Device Technician framework
      (<a class="course-guide-link" href="https://regqs.saqa.org.za/viewQualification.php?id=122428">SAQA ID 122428</a>, curriculum code 672205-001-00-00).</p>
      <dl>
        <div><dt>Beginner</dt><dd>Electrical principles, schematic basics, safe bench work and phone and tablet hardware.</dd></div>
        <div><dt>Intermediate</dt><dd>Digital circuits, instrument use, schematic reading, laptop and wearable hardware and diagnostics.</dd></div>
        <div><dt>Advanced</dt><dd>Schematic-led diagnosis, electronic component work and selected peripheral repairs.</dd></div>
      </dl>
      <p>JRs Device Care Academy issues its own Genius Device Care Technician Certificate of Completion. The registered occupational qualification has separate workplace experience and external assessment requirements.</p>
    </details>
  </section>`;
}

export function academyCourseSchema() {
  const base = siteOrigin + "/academy/";
  return {
    "@context": "https://schema.org",
    "@graph": courses.map(course => ({
      "@type": "Course", "@id": base + "#" + course.id, url: base + "#" + course.id,
      name: "Genius Device Care Technician — " + course.name, description: course.description,
      provider: { "@type": "Organization", name: "JRs Device Care", url: siteOrigin },
      offers: { "@type": "Offer", category: "Paid", price: course.fee, priceCurrency: "ZAR", url: base + "#" + course.id },
    })),
  };
}
