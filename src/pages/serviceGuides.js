import {beginnerSchedule, courses, formatFee} from './academyCourses.js';

const tuition = courses[0].fee;
const half = formatFee(tuition / 2);
const screen = 'phone-screen-repairs-durban';
const fleet = 'corporate/fleet-repairs';
const beginner = 'academy/beginner';
const onboarding = 'academy/onboarding';
const guides = {
  [screen]: {
    card:'screen', parent:'repairs', section:'Device repairs', heading:'Phone screen repairs in Durban',
    photo:'jr-screen', alt:'A technician aligning a replacement display with a phone frame',
    description:'Cracked glass, missing touch or lines on the display? Request a model-specific screen repair quote from the Newlands West workshop in Durban.',
    intro:'A cracked screen can still show a perfect picture. Tell us what you can see and what still responds so we can check the right replacement for your model.',
    cta:'Request a screen quote', topic:'Phone screen repair', secondary:['iphone-repair-prices','See iPhone prices'],
    title:'What does your screen look like?',
    cards:[
      ['Glass cracks','The picture looks normal and touch still works. Tell us where the cracks start and whether the frame is bent. The model determines whether a complete assembly is needed.'],
      ['Lines or dark patches','Tell us whether the marks are visible all the time or appear when the display wakes. Include the exact model so we can compare display options.'],
      ['Missed taps','Note whether one area ignores touch or the whole display stops responding. Tell us about any earlier screen replacement.']
    ],
    detail:'Compare the quote', rows:[['Part','Ask which display type and grade the price covers.'],['Fitting','Check the labour charge and whether the frame needs work.'],['Handover','Test brightness, touch across the corners, the speaker and the front camera.']],
    note:'For Samsung and other Android phones, send the model code as well as the product name. For iPhones, compare starting prices by generation before asking us to confirm stock.'
  },
  [fleet]: {
    card:'fleet',parent:'corporate',section:'Corporate device support',heading:'Business device fleet repairs in Durban',
    photo:'business-logistics',alt:'A logistics worker using a handheld device on shift',
    description:'Plan a repair batch for staff phones, laptops and tablets in Durban and KwaZulu-Natal. Compare once-off repairs with recurring support for your sites.',
    intro:'When a scanner fails on a dispatch shift, the next step depends on whether a spare is available. Start with the devices that stop work, then group the rest by site and fault.',
    cta:'Discuss a repair batch',topic:'Commercial services',secondary:['corporate','Explore industry support'],
    title:'Choose a starting point',
    cards:[['One repair','For a single staff laptop or tablet, share the model, fault and required return date. Confirm the assessment and approval contact.'],['A batch','Group similar faults by model and site. Mark the devices needed for the next shift so we can discuss priorities and parts.'],['Ongoing support','For a recurring arrangement, estimate monthly volumes, locations and approval limits. Collection, response times and charges are agreed in writing.']],
    detail:'A useful first inventory',rows:[['Retail','How many till tablets or staff phones are unavailable? Which branch is affected?'],['Logistics','Which scanner models have charging or screen faults? How many spares remain?'],['Schools and offices','Which laptop models need attention before the next term or deployment?']],
    note:'Send counts and model names first. Keep employee names, customer records, device passwords and payment details out of the enquiry. Ask us to confirm coverage for sites outside Durban.'
  },
  [beginner]: {
    card:'beginner',parent:'academy',section:'JR’s Academy',heading:'Beginner phone repair course in Durban',
    photo:'academy-classroom',alt:'Learners practising phone repairs at a workshop bench',
    description:'Compare January and February 2027 Beginner phone repair training in Durban. One online week, five practical days, a starter kit and a 50% deposit.',
    intro:'Start with electricity and simple fault checks online. Then practise on phones and tablets with a facilitator at a Durban workshop.',
    secondary:['academy/onboarding','Student checklist'],cta:'Choose an intake',href:'#course-dates',
    title:'Two weeks, from theory to the bench',
    cards:[['Online week','Read component markings, recognise connectors and follow a basic fault path. Prepare questions to take to the workshop.'],['Five practical days','Practise opening devices, handling parts and testing screens and batteries under supervision.'],['Assessment','Demonstrate a repair and explain your checks. Successful learners receive the JRs Device Care Technician Certificate of Completion.']],
    detail:'Your tuition',rows:[['Total fee',formatFee(tuition)],['50% deposit',half+' after acceptance'],['Balance',half+' before training']],
    note:'This is a provider-issued certificate. Confirm the kit list, timetable, venue, availability and cancellation terms before paying. The proposed class size is 25 per intake.'
  },
  [onboarding]: {
    card:'onboarding',parent:'academy',section:'JR’s Academy',heading:'Your Academy onboarding checklist',
    photo:'jr-kit',alt:'Illustrative starter kit with a navy and amber polo, tools and a multimeter',
    description:'Applied for JR’s Device Care Academy in Durban? Check your Beginner intake dates, deposit, balance deadline and what to prepare before the workshop.',
    intro:'Keep your JRS application reference handy. It helps admissions find your request before a student ID is issued.',
    cta:'Email admissions',href:'mailto:enquiries@jrsdevicecare.co.za',secondary:[beginner,'Beginner course'],
    title:'Before your first class',
    cards:[['Application','Check your preferred intake and contact details with admissions. Wait for written acceptance, the agreement and an invoice before paying.'],['Confirmation','Admissions verifies your signed agreement and cleared deposit. A payment screenshot alone does not confirm your place. Check your welcome email for your student ID.'],['First week','Check your online access and workshop directions. Reply privately with your shirt size if requested. Confirm which tools are supplied before buying anything.']],
    detail:'Beginner payment deadlines',rows:beginnerSchedule.map(c=>[c.month,half+' balance due by '+c.balance+' 2027']),
    note:'The equipment photo illustrates a proposed kit. If your welcome email or access details are missing, contact admissions with your reference. Keep PINs, bank logins and identity documents out of the public enquiry form.'
  }
};
const dates = () => `<section class="jr-dates" id="course-dates"><h2>Choose your 2027 intake</h2>${beginnerSchedule.map(c=>`<article><h3>${c.month}</h3><p>Online<br><b>${c.online}</b></p><p>Durban practical<br><b>${c.practical}</b></p><p>Balance due<br><b>${c.balance}</b></p><button class="btn lime" data-enquire="Academy training" data-course="beginner" data-intake="${c.month}">Apply by ${c.deadline} ↗</button></article>`).join('')}</section>`;
export function serviceGuides(template) {
  return Object.fromEntries(Object.entries(guides).map(([key,g])=>{
    const action=g.href ? `<a class="btn lime" href="${g.href}">${g.cta} ↓</a>` : `<button class="btn lime" data-enquire="${g.topic}">${g.cta} ↗</button>`;
    const body=`<main class="jr-guide wrap"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/${g.parent}/">${g.section}</a></nav>
      <div class="jr-split"><div><div class="eyebrow">JR’s Device Care · KwaZulu-Natal</div><h1>${g.heading}</h1><p>${g.intro}</p><div class="actions">${action}<a class="btn outline" href="/${g.secondary[0]}/">${g.secondary[1]}</a></div></div>
      <img src="/service-media/${g.photo}.webp" alt="${g.alt}" width="760" height="504" fetchpriority="high"></div>
      <section><h2>${g.title}</h2><div class="jr-steps">${g.cards.map(([h,p],i)=>`<article><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>
      <section class="jr-summary"><div><h2>${g.detail}</h2><p>${g.note}</p></div><dl>${g.rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
      ${key===beginner?dates():`<div class="actions">${action}<a href="/contact/">Contact JR’s in Newlands West →</a></div>`}
      </main>`;
    return [key,{title:g.heading+' | JR’s Device Care',description:g.description,image:'/share/jr-'+g.card+'.jpg',imageAlt:g.heading,html:template.replace(/<main>[\s\S]*?<\/main>/,()=>body)}];
  }));
}
const links = {
  '/':[screen,fleet,beginner], '/repairs/':[screen,'laptop-repairs-durban','electronics-repairs-durban'], '/pricing/':[screen,'iphone-repair-prices','repairs'],
  '/contact/':['repairs',fleet,beginner], '/corporate/':[fleet,'cctv','laptop-repairs-durban'], '/cctv/':['corporate',fleet,'contact'],
  '/academy/':[beginner,onboarding,'franchise'], '/franchise/':[beginner,'academy',onboarding],
  '/iphone-repair-prices/':[screen,'pricing','contact'], '/laptop-repairs-durban/':[fleet,'pricing','contact'],
  '/electronics-repairs-durban/':[screen,'pricing','contact'], '/blog/':[beginner,'repairs','corporate'],
  '/authors/brandon-tj-nkabinde/':['blog',beginner,'franchise'], '/blog/iphone-duo-review/':['iphone-repair-prices',screen,'repairs'],
  '/blog/practical-skills-youth-employment-south-africa/':[beginner,onboarding,'franchise']
};
const labels = {[screen]:'Screen repairs',[fleet]:'Fleet repairs',[beginner]:'Beginner course',[onboarding]:'Student onboarding','iphone-repair-prices':'iPhone prices','laptop-repairs-durban':'Laptop repairs','electronics-repairs-durban':'Tablets & electronics',repairs:'Device repairs',pricing:'Repair pricing',contact:'Contact the team',academy:'JR’s Academy',franchise:'Franchise pilot',corporate:'Business support',cctv:'CCTV installation',blog:'Journal'};
export function serviceVisuals(html,path){
  const photo={'/repairs/':'screen','/pricing/':'laptop','/contact/':'desk'}[path];
  if(photo)html=html.replace(/<div class="page-intro">[\s\S]*?<\/div>(?=<section)/,block=>`<div class="jr-split">${block}<img src="/service-media/jr-${photo}.webp" width="760" height="504" fetchpriority="high" alt="${{screen:'Replacement screen being fitted to a smartphone',laptop:'Technician assessing an open laptop',desk:'Tablet repair discussion at the service counter'}[photo]}"></div>`);
  if(path==='/academy/')html=html.replace('<div class="academy-pathways__cards">\n      <article><h3>Technical starter equipment', '<div class="academy-pathways__cards"><figure class="jr-kit"><img loading="lazy" width="760" height="504" src="/service-media/jr-kit.webp" alt="Navy JR’s polo, multimeter and precision tools"><figcaption>Illustrative kit · Confirm contents with admissions</figcaption></figure><article><h3>Technical starter equipment');
  const destinations=links[path];
  return destinations?html.replace('<footer',`<nav class="jr-next wrap" aria-label="Related services">${destinations.map(k=>`<a href="/${k}/">${labels[k]} <span aria-hidden="true">↗</span></a>`).join('')}</nav><footer`):html;
}
