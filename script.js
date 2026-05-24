// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Services data
// const services = [
//   { icon:'🏠', title:'Standard Home', desc:'Routine top-to-bottom clean for everyday tidy living.', price:'from $89' },
//   { icon:'✦',  title:'Deep Clean',    desc:'Detailed scrub of every surface, baseboard, and grout line.', price:'from $189' },
//   { icon:'🚚', title:'Move In / Out', desc:'Empty-home detail so you get the deposit back — guaranteed.', price:'from $249' },
//   { icon:'🏢', title:'Office & Retail',desc:'Recurring overnight crews for spaces that need to shine.', price:'custom' },
//   { icon:'🛋️', title:'Upholstery & Rugs', desc:'Steam extraction for sofas, mattresses, and area rugs.', price:'from $129' },
//   { icon:'🌿', title:'Green Add-on',  desc:'Swap to all-natural, fragrance-free supplies for any service.', price:'+ $15' },
// ];
// document.getElementById('servicesGrid').innerHTML = services.map(s => `
//   <div class="card reveal">
//     <div class="icon-box">${s.icon}</div>
//     <h3>${s.title}</h3>
//     <p>${s.desc}</p>
//     <div class="card-foot"><span class="strong">${s.price}</span><span class="arrow">Book →</span></div>
//   </div>`).join('');
const services = [
  {
  icon: 'fa-solid fa-house',
  title: 'Standard Home',
  desc: 'Routine top to bottom clean for everyday tidy living.',
  price: 'from $89'
},

  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Deep Clean',
    desc: 'Detailed scrub of every surface, baseboard, and grout line.',
    price: 'from $189'
  },

  {
    icon: 'fa-solid fa-truck',
    title: 'Move In / Out',
    desc: 'Empty home detail so you get the deposit back guaranteed.',
    price: 'from $249'
  },

  {
    icon: 'fa-solid fa-building',
    title: 'Office & Retail',
    desc: 'Recurring overnight crews for spaces that need to shine.',
    price: 'custom'
  },

  {
    icon: 'fa-solid fa-couch',
    title: 'Upholstery & Rugs',
    desc: 'Steam extraction for sofas, mattresses, and area rugs.',
    price: 'from $129'
  },

  {
    icon: 'fa-solid fa-leaf',
    title: 'Green Add-on',
    desc: 'Swap to all natural, fragrance free supplies for any service.',
    price: '+ $15'
  },
];

const servicesGrid = document.getElementById('servicesGrid');

servicesGrid.innerHTML = services.map(service => `
  <article class="card reveal">
    
    <div class="icon-box">
      <i class="${service.icon}"></i>
    </div>

    <h3>${service.title}</h3>

    <p>${service.desc}</p>
  
    <div class="card-foot">
      <span>${service.price}</span>
      <a href="login.html" class="arrow">
        Book →
      </a>
    </div>

  </article>
`).join('');


// Steps
const steps = [
  { n:'01', t:'Tell us about your space', d:'Square footage, rooms, frequency 60 seconds, no signup.' },
  { n:'02', t:'Pick a time that fits', d:'Same week slots in most neighborhoods. Reschedule any time.' },
  { n:'03', t:'We arrive & sparkle', d:'Vetted pros bring eco supplies and follow your custom checklist.' },
  { n:'04', t:'Love it or we reclean', d:"Not perfect? We're back within 24 hours, free of charge." },
];
document.getElementById('stepsList').innerHTML = steps.map(s => `
  <li class="step reveal"><span class="step-num">${s.n}</span><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`).join('');

// Pricing
const sizes = [
  { id:'studio', label:'Studio', mult:.85 },
  { id:'1-2',    label:'1–2 bed', mult:1 },
  { id:'3-4',    label:'3–4 bed', mult:1.4 },
  { id:'5+',     label:'5+ bed',  mult:1.85 },
];
const tiers = [
  { name:'Tidy',    base:89,  features:['Kitchen & baths','Vacuum & mop','Trash & tidy','Up to 2 hours'] },
  { name:'Refresh', base:149, features:['Everything in Tidy','Interior windows','Baseboards & doors','Up to 4 hours'], featured:true },
  { name:'Renew',   base:249, features:['Everything in Refresh','Inside oven & fridge','Cabinet fronts','Up to 6 hours'] },
];
let activeSize = '1-2';
const sizePicker = document.getElementById('sizePicker');
const pricingGrid = document.getElementById('pricingGrid');
function renderPricing(){
  sizePicker.innerHTML = sizes.map(s => `<button class="size-btn ${s.id===activeSize?'active':''}" data-id="${s.id}">${s.label}</button>`).join('');
  sizePicker.querySelectorAll('.size-btn').forEach(b => b.addEventListener('click', () => { activeSize = b.dataset.id; renderPricing(); }));
  const mult = sizes.find(s => s.id===activeSize).mult;
  pricingGrid.innerHTML = tiers.map(t => `
    <div class="card tier ${t.featured?'featured':''} reveal">
      ${t.featured?'<span class="badge">Most loved</span>':''}
      <h3>${t.name}</h3>
      <div class="price">$${Math.round(t.base*mult)}<small>/visit</small></div>
      <ul class="features">${t.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <div class="card-foot"><span></span><a href="login.html" class="arrow">Book ${t.name} →</a></div>
    </div>`).join('');
  bindReveal();
}
renderPricing();

// Reviews
const reviews = [
  { name:'Maya R.', area:'Brooklyn', text:'I came home and actually gasped. The kitchen looked like the day we moved in.' },
  { name:'Daniel K.', area:'Austin', text:'Booked Sunday night, cleaned Monday morning. The team was kind, fast, and thorough.' },
  { name:'Priya S.', area:'Seattle', text:'Eco supplies smell amazing and my toddler can crawl right after. Worth every dollar.' },
];
document.getElementById('reviewsList').innerHTML = reviews.map(r => `
  <figure class="review reveal">
    <div class="stars">★★★★★</div>
    <blockquote>"${r.text}"</blockquote>
    <figcaption><span class="name">${r.name}</span> · ${r.area}</figcaption>
  </figure>`).join('');

// Reveal on scroll
function bindReveal(){
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin:'-50px' });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
}
bindReveal();
