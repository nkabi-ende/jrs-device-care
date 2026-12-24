import { initializeEnquiryForm } from "./enquiryForm.js";
import { courses, academyIntakes, formatFee } from "./academyCourses.js";

export function initializeLanding() {

const consultation = document.querySelector('[data-consultation]');
const booking = import.meta.env?.VITE_JRS_ZOHO_BOOKINGS_URL;
if (consultation && booking) {
  try {
    const url = new URL(booking);
    if (url.protocol === 'https:' && !url.username && !url.password && url.pathname !== '/') consultation.href = url.href;
  } catch { /* Keep the admissions WhatsApp link. */ }
}
const dialog=document.getElementById('enquiry');if(!dialog)return;document.querySelectorAll('[data-enquire]').forEach(b=>b.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();const topic=b.dataset.enquire;const select=document.getElementById('kind');Array.from(select.options).filter(o=>o.dataset.extra).forEach(o=>o.remove());if(!Array.from(select.options).some(o=>o.value===topic)){const o=new Option(topic,topic);o.dataset.extra='true';select.add(o)}select.value=topic;renderDetails(topic, b.dataset.course);const intake=document.getElementById('intake');if(intake)intake.value=b.dataset.intake||academyIntakes.find(month=>topic.includes(month))||'';document.getElementById('status').textContent='';dialog.showModal()}));document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});document.querySelectorAll('.product').forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter)});const form=document.getElementById('enquiryForm');
const kind=document.getElementById('kind');
const details=document.createElement('fieldset');details.id='serviceDetails';details.style.cssText='border:0;padding:0;margin:20px 0';
const oldIntake=document.getElementById('intake');oldIntake?.previousElementSibling?.remove();oldIntake?.remove();kind.after(details);
const phone=document.createElement('div');phone.innerHTML='<label for="phone">Phone / WhatsApp number</label><input id="phone" name="Phone" type="tel" autocomplete="tel" required maxlength="30" placeholder="e.g. 071 686 5256"><label for="location">Town or suburb</label><input id="location" name="Location" autocomplete="address-level2" required maxlength="100">';document.getElementById('email').after(phone);
const message=document.getElementById('message');message.required=false;message.maxLength=1200;message.previousElementSibling.textContent='Anything else we should know? (optional)';
const field=(id,label,options,required=true)=>`<label for="${id}">${label}${required?'':' (optional)'}</label>`+(Array.isArray(options)?`<select id="${id}" name="${label}" ${required?'required':''}><option value="">Please choose</option>${options.map(o=>`<option>${o}</option>`).join('')}</select>`:`<input id="${id}" name="${label}" ${required?'required':''} maxlength="160" placeholder="${options}">`);
function renderDetails(topic, preferredCourse){
 let html='';let hint='';
 if(/academy|course|intake|December|January|February/i.test(topic)){
 const courseNames = courses.map(course => course.name + ' — ' + formatFee(course.fee));
 html = field('courseLevel', 'Course level', [...courseNames, 'Help me choose'])
   + field('intake', 'Preferred intake', [...academyIntakes, 'Ask about a later intake'])
   + field('experience', 'Repair experience', ['Complete beginner', 'Some self-taught experience', 'Working technician'])
   + field('goal', 'What would you like to achieve?', ['Start a repair business', 'Find repair work', 'Improve my existing skills', 'Learn for personal use'])
   + field('study', 'What would you like help with?', ['Enrolment steps', 'Workshop schedule', 'Payment information', 'Course content and equipment']);
 html += field('funding','Funding plan',['Self-funded','Family support','Employer or sponsor','Still exploring options'])
   + '<label style="display:flex;gap:10px;align-items:flex-start"><input style="width:20px;flex:none" type="checkbox" name="Admissions consent" value="Yes" required> I agree that JR’s may use my details to process this request and contact me about training.</label>'
   + '<label style="display:flex;gap:10px;align-items:flex-start"><input style="width:20px;flex:none" type="checkbox" data-measure> Allow Google and Meta to measure this enquiry (optional).</label>';
 hint = 'Beginner tuition is ' + formatFee(courses[0].fee) + ' with a 50% deposit of ' + formatFee(courses[0].fee/2) + ' after acceptance. This request does not reserve a seat.';
 }else if(/commercial|corporate|business/i.test(topic)){
 html=field('company','Company / organisation','Your business name')+field('sector','Industry',['Education','Retail','Healthcare','Hospitality','Logistics','Office / professional services','Other'])+field('fleet','Approximate device count',['1–10','11–50','51–200','201+'])+field('devices','Device types','e.g. laptops, POS terminals, phones')+field('support','Support needed',['One-off bulk repairs','Ongoing maintenance','Fleet assessment','Device supply','Other'])+field('urgency','When do you need support?',['Urgent — business affected','Within a week','Within a month','Planning ahead']);hint='Tell us about your fleet so we can scope the right support.';
 }else if(/pre-owned|shop|buy|sales|iPhone|Samsung|laptop|tablet/i.test(topic)&&!/repair/i.test(topic)){
 html=field('device','Device wanted',['Cellphone','Tablet','Laptop','Desktop','Other electronics'])+field('model','Preferred brand / model','e.g. iPhone 13, or open to recommendations',false)+field('budget','Budget',['Under R2,000','R2,000–R4,999','R5,000–R9,999','R10,000+','Need advice'])+field('purchase','When are you looking to buy?',['As soon as possible','This month','Just comparing options']);hint='We will help match your budget and needs to available stock.';
 }else if(/repair|screen|battery|diagnos/i.test(topic)){
 html=field('device','Device type',['Cellphone','Tablet','Laptop','Desktop','Gaming console','Other electronics'])+field('brand','Brand','e.g. Apple, Samsung, HP')+field('model','Model','e.g. iPhone 13, or “not sure”')+field('fault','Main problem',['Cracked screen / display','Battery / charging','Not powering on','Liquid damage','Software / performance','Keyboard / buttons','Other / not sure'])+field('power','Does it switch on?',['Yes','Sometimes','No','Not sure'])+field('urgency','How soon do you need help?',['As soon as possible','This week','Flexible'])+field('handover','Preferred handover',['Drop off in Newlands West','Ask about collection / courier','Need advice']);hint='Final pricing follows assessment. Please do not include passwords, PINs or account credentials.';
 }else{html=field('general','What can we help with?','Briefly describe your enquiry');hint='Share a little context and our team will help with the next step.';}
 details.innerHTML='<legend style="font-weight:700">A few details to help us help you</legend><p class="small">'+hint+'</p>'+html;
 if(topic === "Phone screen repair") { details.querySelector("#device").value="Cellphone"; }
 if(topic.startsWith("iPhone ")){
   details.querySelector("#device").value="Cellphone";
   details.querySelector("#brand").value="Apple";
   if(topic.includes("13 Pro Max")){
     details.querySelector("#model").value="iPhone 13 Pro Max";
     details.querySelector("#fault").value="Battery / charging";
   }else{
     details.insertAdjacentHTML("beforeend",field("part","Part preference",["Premium compatible","Genuine Apple","Compare both","Need advice"]));
   }
 }
 form.querySelector('button[type=submit]').textContent = preferredCourse === 'beginner' && details.querySelector('#funding') ? 'Submit application ↗' : 'Send enquiry ↗';
 const selectedCourse = courses.find(course => course.id === preferredCourse);
 if (selectedCourse) {
   details.querySelector('#courseLevel').value = selectedCourse.name + ' — ' + formatFee(selectedCourse.fee);
 }
 document.getElementById('status').textContent='';
}
kind.addEventListener('change',()=>renderDetails(kind.value));renderDetails(kind.value);
const status = document.getElementById("status");
const disposeEnquiry = initializeEnquiryForm(form, status, "intake");
const topics = new Map([
  ["repair", "Repair enquiry"],
  ["academy", "Academy training"],
  ["business", "Commercial services"],
  ["sales", "Pre-owned devices"],
  ["general", "General enquiry"],
]);
const query = new URLSearchParams(window.location.search);
const topic = topics.get(query.get("enquiry"));
if (topic) {
  kind.value = topic;
  renderDetails(topic);
  const product = query.get("product");
  if (topic === "Pre-owned devices" && product) details.querySelector("#model").value = product.slice(0, 160);
  dialog.showModal();
}
return disposeEnquiry;
}
