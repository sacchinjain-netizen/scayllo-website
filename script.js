// Scayllo — static site behaviour. No backend, no tracking by default.
const INDUSTRIES = [
  ["restaurants","🍽️ Restaurants, Cafés & Cloud Kitchens","Peak-hour calls go unanswered and table bookings are lost.","Answers menu and timing questions, takes table bookings, shares location and offers, and asks for reviews after the visit.",["Call or WhatsApp enquiry","Menu / booking question answered","Table reserved + reminder","Review request sent"]],
  ["clinics","🩺 Clinics, Dental & Aesthetic","Reception is busy; appointment and follow-up requests slip.","Books and reschedules appointments, sends reminders to cut no-shows, answers routine questions and hands medical questions to your team.",["Appointment request received","Slot booked / rescheduled","Reminder sent","Human handover for medical queries"]],
  ["salons-fitness","💇 Salons, Spas, Fitness & Gyms","Trial and membership enquiries need fast, friendly follow-up.","Books services and trial sessions, answers price and timing questions, sends reminders and rebooking nudges.",["Enquiry received","Service / trial booked","Reminder sent","Rebooking follow-up"]],
  ["home-services","🔧 Home Services","Urgent jobs go to whoever answers first — plumbing, AC, cleaning, pest control, maintenance.","Captures job details and photos on WhatsApp, checks service area, schedules the visit and follows up on quotes.",["Urgent request captured","Job details + photos collected","Visit scheduled","Quote follow-up sent"]],
  ["automotive","🚗 Automotive","Test-drive, service and stock enquiries pile up across channels.","Answers stock and price questions, books test drives and service slots, and sends service reminders and review requests.",["Enquiry received","Stock / service question answered","Test drive or service booked","Reminder + review request"]],
  ["education","🎓 Education, Coaching & Training","Admission enquiries ask the same fee and batch questions all day.","Answers course, fee and batch questions, books demo classes and hands serious students to a counsellor.",["Course enquiry received","Fee / batch answered","Demo class booked","Counsellor handover"]],
  ["hotels-travel","🏨 Hotels, Holiday Homes & Travel","Availability and rate questions arrive around the clock.","Answers availability and rate questions, takes booking requests, shares check-in instructions and follows up for reviews.",["Availability enquiry","Rate and options shared","Booking request captured","Check-in info + review follow-up"]],
  ["legal","⚖️ Legal, Immigration & Business Setup","Consultation requests need careful, confidential handling.","Books consultations, shares document checklists and pre-screens eligibility. The AI never gives legal advice — qualified humans do.",["Consultation request","Document checklist shared","Appointment booked","Confidential human handover"]],
  ["ecommerce-retail","🛍️ E-commerce, D2C & Local Retail","Product, stock and order-status questions flood WhatsApp and social inboxes.","Answers product and stock questions, shares order updates, handles routine returns questions and follows up abandoned enquiries.",["Product question received","Stock / price answered","Order update shared","Abandoned-enquiry follow-up"]],
  ["events","🎉 Events, Wedding Venues & Banquets","Date-availability enquiries are time-sensitive and high value.","Checks date interest, shares packages, books site visits and follows up quotes until a decision is made.",["Date enquiry received","Package shared","Site visit booked","Quote follow-up"]],
  ["financial","💳 Financial Services, Insurance & Mortgage Brokers","Enquiries need documents and appointments, with strict compliance.","Captures enquiries, collects document checklists and books appointments. Regulated advice is given only by licensed humans, never by AI.",["Enquiry captured","Document checklist shared","Appointment booked","Licensed-human handover"]]
];

const nav = document.getElementById('industry-nav');
const grid = document.getElementById('industry-grid');
const select = document.getElementById('industry-select');
if (nav && grid) {
  INDUSTRIES.forEach(([id, title, pain, role, steps]) => {
    const a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = title.replace(/^\S+\s/, '');
    nav.appendChild(a);
    const card = document.createElement('article');
    card.className = 'card industry-card';
    card.id = id;
    card.innerHTML = `<h3>${title}</h3><p class="pain">${pain}</p><p>${role}</p><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><a href="#register">Register interest →</a>`;
    grid.appendChild(card);
  });
}
if (select) {
  select.innerHTML = '<option value="">Select your industry</option>' +
    INDUSTRIES.map(([, title]) => `<option>${title.replace(/^\S+\s/, '')}</option>`).join('') +
    '<option>Other local service business</option>';
}

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const mainNav = document.getElementById('main-nav');
if (toggle && mainNav) {
  toggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  mainNav.addEventListener('click', e => { if (e.target.tagName === 'A') mainNav.classList.remove('open'); });
}

// Register-interest form: no backend — opens WhatsApp with details pre-filled. Nothing is stored.
const form = document.getElementById('audit-form');
function auditText() {
  const d = new FormData(form);
  const services = d.getAll('service').join(', ') || '-';
  return `Hi Scayllo, I want to register interest / enquire.
Name: ${d.get('name')}
Business/organisation: ${d.get('business') || '-'}
I am a: ${d.get('audience')}
Country: ${d.get('country')}
Services: ${services}
Preferred language: ${d.get('language') || '-'}
Problem to solve: ${d.get('message') || '-'}
I understand this is register-interest/enquiry only and nothing is bought or booked today.`;
}
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('form-note').textContent = 'Opening WhatsApp with your register-interest message pre-filled…';
    window.open('https://wa.me/919779752889?text=' + encodeURIComponent(auditText()), '_blank', 'noopener');
  });
}
document.getElementById('year').textContent = new Date().getFullYear();

// PWA: service worker (offline shell) + install prompt.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
let deferredInstallPrompt = null;
const installBtn = document.getElementById("install-app");
const installHelp = document.getElementById("install-help");
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installBtn && !isStandalone) installBtn.hidden = false;
});
if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.hidden = true;
  });
}
window.addEventListener("appinstalled", () => { if (installBtn) installBtn.hidden = true; if (installHelp) installHelp.hidden = true; });
if (installHelp && !isStandalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) installHelp.hidden = false;
