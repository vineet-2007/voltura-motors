const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=p=>p>=100?'Rs '+(p/100).toFixed(2)+' Cr':'Rs '+p+' L';
const page=location.pathname.split('/').pop()||'index.html';
const PAGES=[['index.html','Home'],['new-cars.html','New Cars'],['pre-owned.html','Pre-Owned'],['car-details.html','Car Details'],['test-drive.html','Test Drive'],['contact.html','Contact']];
const carSVG=c=>`<svg viewBox="0 0 200 80" class="car" role="img" aria-label="Car illustration"><path d="M6 58Q6 46 20 44L50 40L72 22Q76 18 82 18H128Q134 18 138 22L158 40L186 44Q196 46 196 58V62H6Z" fill="${c}"/><path d="M78 24H126L146 40H62Z" fill="rgba(210,235,255,.6)"/><rect x="170" y="48" width="14" height="5" rx="2" fill="#fff7c2"/><g class="w"><circle cx="50" cy="62" r="13" fill="#0a0a0a"/><circle cx="50" cy="62" r="6" fill="#c8c8c8"/><path d="M50 55v14M43 62h14" stroke="#555"/></g><g class="w"><circle cx="152" cy="62" r="13" fill="#0a0a0a"/><circle cx="152" cy="62" r="6" fill="#c8c8c8"/><path d="M152 55v14M145 62h14" stroke="#555"/></g></svg>`;
const logo='<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#0B1114" stroke="#D9B76B" stroke-width="2.5"/><path d="M23 6L12 22h7l-2 12 11-17h-7z" fill="#2EE6A6"/></svg>';

/* shared layout: animated background, header, menu, footer */
document.body.insertAdjacentHTML('afterbegin',`<div class="bg"><i></i><i></i><i></i></div><header class="glass top"><a class="logo" href="index.html">${logo}VOLTURA <small>MOTORS</small></a><button id="mb" aria-expanded="false">&#9776; Menu</button><nav id="nav">${PAGES.map(([h,t])=>`<a href="${h}"${h==page?' class="on"':''}>${t}${h=='test-drive.html'?' <em id="cnt">0</em>':''}</a>`).join('')}</nav></header>`);
document.body.insertAdjacentHTML('beforeend','<footer class="glass">Showroom: Knowledge Park I, Greater Noida | +91 120 000 0000 | hello@voltura.example<br>&copy; 2026 Voltura Motors. Student prototype, prices are indicative.</footer>');
$('#mb').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)};

/* shortlist (kept in localStorage) */
const saved=()=>{try{return JSON.parse(localStorage.vm_s||'[]')}catch(e){return[]}};
function toggleSave(id){let s=saved();s=s.includes(id)?s.filter(x=>x!=id):[...s,id];try{localStorage.vm_s=JSON.stringify(s)}catch(e){}refresh()}
function refresh(){const s=saved();$$('.save').forEach(b=>{const on=s.includes(+b.dataset.id);b.textContent=on?'\u2665 Saved':'\u2661 Save';b.classList.toggle('on',on)});$('#cnt').textContent=s.length;const l=$('#short');if(l)l.innerHTML=s.length?s.map(i=>{const c=CARS.find(x=>x.id==i);return`<li>${c.m} ${c.n}<button data-rm="${i}">Remove</button></li>`}).join(''):'<li>No cars saved yet. Tap Save on any car.</li>'}
document.addEventListener('click',e=>{const b=e.target.closest('.save'),r=e.target.closest('[data-rm]');if(b)toggleSave(+b.dataset.id);if(r)toggleSave(+r.dataset.rm)});

const card=(c,i)=>`<article class="car-card glass" style="animation-delay:${i*70}ms" data-fuel="${c.f}" data-make="${c.m}" data-name="${(c.m+' '+c.n).toLowerCase()}"><span class="tag ${c.f}">${c.u?c.y:c.f}</span><div class="stage">${carSVG(c.c)}</div><div class="info"><small>${c.m}</small><h3>${c.n}</h3><p>${c.s}</p><div class="row"><b>${money(c.p)}</b><button class="save" data-id="${c.id}"></button></div><div class="row"><a class="btn sm" href="test-drive.html?car=${c.id}">Book Test Drive</a><a class="btn ghost sm" href="car-details.html?id=${c.id}">Details</a></div></div></article>`;
const mount=(sel,list)=>{$(sel).innerHTML=list.map(card).join('')};

/* home: driving cars + featured EVs */
if($('#road')){$('#road').innerHTML=[['#3b82f6',0,10],['#2EE6A6',-4,13],['#D9B76B',-8,16]].map(([c,d,t])=>`<div class="drive" style="animation-delay:${d}s;animation-duration:${t}s">${carSVG(c)}</div>`).join('')+'<div class="line"></div>';mount('#feat',CARS.filter(c=>c.f=='electric').slice(0,3))}

/* new cars / pre-owned: tabs, make filter, search */
if($('#grid')){const used=page=='pre-owned.html';mount('#grid',CARS.filter(c=>!!c.u==used));let fuel=used?'':'electric',make='',q='';
function applyFilters(){let n=0;$$('.car-card',$('#grid')).forEach(el=>{const ok=(!fuel||el.dataset.fuel==fuel)&&(!make||el.dataset.make==make)&&el.dataset.name.includes(q);el.hidden=!ok;n+=ok});$('#count').textContent=n+(n==1?' car shown':' cars shown')}
$$('.tab').forEach(t=>t.onclick=()=>{fuel=t.dataset.fuel;$$('.tab').forEach(x=>x.classList.toggle('on',x==t));applyFilters()});
$('#q').oninput=e=>{q=e.target.value.toLowerCase().trim();applyFilters()};$('#mk').onchange=e=>{make=e.target.value;applyFilters()};applyFilters()}

/* car details */
if($('#detail')){const c=CARS.find(x=>x.id==new URLSearchParams(location.search).get('id'))||CARS[0];$('#detail').innerHTML=`<div class="glass big" style="position:relative"><span class="tag ${c.f}">${c.u?'Pre-owned '+c.y:c.f}</span>${carSVG(c.c)}</div><div class="glass pad"><h1>${c.m} ${c.n}</h1><ul class="list"><li>Fuel type <b>${c.f}</b></li><li>Highlights <b>${c.s}</b></li><li>Indicative price <b>${money(c.p)}</b></li><li>Condition <b>${c.u?'Pre-owned':'New'}</b></li></ul><p><a class="btn" href="test-drive.html?car=${c.id}">Book Test Drive</a><button class="save btn ghost" data-id="${c.id}"></button><a class="btn ghost" href="contact.html">Enquire Now</a></p></div>`}

/* test drive: car list, EMI calculator, shortlist */
if($('#car')){const o='<option value="">Select a car</option>'+CARS.map(c=>`<option value="${c.id}">${c.m} ${c.n}</option>`).join('');$('#car').innerHTML=o;$('#ec').innerHTML=CARS.map(c=>`<option value="${c.id}">${c.m} ${c.n}</option>`).join('');
const pre=new URLSearchParams(location.search).get('car');if(pre){$('#car').value=pre;$('#ec').value=pre}
function calcEmi(){const c=CARS.find(x=>x.id==$('#ec').value),L=c.p*1e5*(1-$('#dn').value/100),r=$('#rt').value/1200,n=$('#yr').value*12,e=r?L*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):L/n,f=v=>Math.round(v).toLocaleString('en-IN');$('#emi').innerHTML=`Monthly EMI <b>Rs ${f(e)}</b><br><small>Loan amount Rs ${f(L)}</small>`}
$('#ec').closest('section').addEventListener('input',calcEmi);calcEmi()}
refresh();
