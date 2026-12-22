/* Timeline behavior. For content edits, modify js/content.js instead. */
(() => {
'use strict';
const data = window.PORTFOLIO_DATA;
const $ = (selector,root=document) => root.querySelector(selector);
const $$ = (selector,root=document) => Array.from(root.querySelectorAll(selector));
if (!data) { document.body.textContent = 'Portfolio content could not be loaded.'; return; }
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const p = data.profile;
const abbreviations={cpu:'PCB',droplets:'CFD',settings:'MBD',gauge:'1D',fan:'MOTOR',boxes:'CAD',thermometer:'THERM',cog:'GEAR',wrench:'CAD',server:'ELEC',activity:'TEST','train-front':'DRIVE',factory:'MFG','car-front':'ATV',waves:'AQUA',bot:'BOT'};
const fallbackLabel = pr => abbreviations[pr.icon] || 'CAE';
function safeImage(path){return typeof path==='string' && /^assets\/approved\/[a-zA-Z0-9_.\/-]+$/.test(path);}
function cardImage(pr,wide=false){
 const src=pr.image || pr.gallery?.[0]?.src;
 const placeholder=`<span class="placeholder-graphic" aria-hidden="true">${esc(fallbackLabel(pr))}</span><span class="thumbnail-label">IMAGE NOT INSTALLED · APPROVAL REQUIRED</span>`;
 return `<div class="${wide?'dialog-hero ':''}card-image placeholder">${placeholder}${safeImage(src)?`<img src="${esc(src)}" alt="${esc(pr.title)} project visual" loading="lazy" onload="this.parentElement.classList.add('has-image')" onerror="this.remove()">`:''}</div>`;
}
let galleryIndex=0, currentGallery=[];
function galleryMarkup(pr){currentGallery=pr.gallery?.length?pr.gallery:(pr.image?[{src:pr.image,title:pr.title,notice:''}]:[]);galleryIndex=0;return currentGallery.length?`<section class="project-gallery" aria-label="Project image gallery"><div id="gallery-slide"></div><div class="gallery-controls"><button type="button" data-gallery="prev" aria-label="Previous image">← Previous</button><span id="gallery-count" aria-live="polite"></span><button type="button" data-gallery="next" aria-label="Next image">Next →</button></div><p class="gallery-notice"></p></section>`:cardImage(pr,true);}
function renderGallery(){const item=currentGallery[galleryIndex], el=$('#gallery-slide');if(!item||!el)return;el.innerHTML=`<div class="gallery-head">${currentGallery.map((g,i)=>`<h3 class="gallery-title" aria-hidden="${i!==galleryIndex}">${esc(g.title)}</h3>`).join("")}</div><div class="gallery-frame"><span>Image not installed. Add the approved file to assets/approved/.</span>${safeImage(item.src)?`<img src="${esc(item.src)}" alt="${esc(item.title)}" onload="this.parentElement.classList.add('has-image')" onerror="this.remove()">`:''}</div>`;$('.gallery-notice').textContent=item.notice||'';$('#gallery-count').textContent=`${galleryIndex+1} / ${currentGallery.length}`;$$('[data-gallery]').forEach(b=>b.disabled=currentGallery.length<2);}
function changeGallery(delta){if(!currentGallery.length)return;galleryIndex=(galleryIndex+delta+currentGallery.length)%currentGallery.length;renderGallery();}
function card(pr){return `<button class="project-card" type="button" data-project="${esc(pr.id)}" aria-label="Open ${esc(pr.title)} project details">${cardImage(pr)}<div class="card-text"><div class="card-meta"><span>${esc(pr.period)}</span></div><h3>${esc(pr.title)}</h3><p>${esc(pr.summary)}</p><div class="card-footer"><span>${esc(pr.employer)}</span><b>View project ↗</b></div></div></button>`;}
const sorted=[...data.projects].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
let activeFilter='All';
function renderTimeline(){const list=$('#timeline-list');list.innerHTML='';const items=sorted.filter(pr=>activeFilter==='All'||pr.group===activeFilter);let group='',position='';items.forEach((pr,index)=>{
  const employer=pr.milestoneEmployer||pr.employer;
  if(employer!==group){group=employer;position='';const el=document.createElement('div');el.className='milestone employer-milestone reveal';el.innerHTML=`<span>${esc(employer)}<small>${esc(data.periods[employer]||"")}</small></span>`;list.appendChild(el);}
  const nextPosition=pr.position||'';
  if(nextPosition!==position){
    position=nextPosition;
    if(position){const el=document.createElement('div');el.className='milestone position-milestone reveal';el.innerHTML=`<span>${esc(position)}</span>`;list.appendChild(el);}
  }
  const e=document.createElement('div');e.className=`timeline-entry ${index%2===0?'left':'right'} reveal`;e.innerHTML=`<div class="timeline-pin" aria-hidden="true"></div><div class="entry-inner">${card(pr)}</div>`;list.appendChild(e);
 });if(!items.length)list.innerHTML='<p>No projects in this category.</p>';}
const projectOverlay=$('#project-overlay'),skillsOverlay=$('#skills-overlay');let previousFocus=null;
function modalOpen(overlay){$('.dialog',overlay).scrollTop=0;previousFocus=document.activeElement;overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');$('.dialog',overlay).focus();}
function modalClose(overlay){overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');if(!$('.overlay.is-open'))document.body.classList.remove('modal-open');previousFocus?.focus?.();}
function openProject(id){const pr=data.projects.find(x=>x.id===id);if(!pr)return;let html=galleryMarkup(pr)+`<div class="dialog-body"><p class="dialog-eyebrow">${esc(pr.employer)} · ${esc(pr.period)}</p><h2 id="project-dialog-title">${esc(pr.title)}</h2>`;
 if(pr.overview)html+=`<h3>Description</h3><p class="lead">${esc(pr.overview)}</p>`;
 if(pr.descriptionBullets?.length)html+=`<h3>Description</h3><ul>${pr.descriptionBullets.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`;
 if(pr.contributions?.length)html+=`<h3>Key Contributions</h3><ul>${pr.contributions.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`;
 if(pr.achievement)html+=`<h3>Achievement</h3><p>${esc(pr.achievement)}</p>`;
 html+=`<h3>Tools &amp; Methods</h3><div class="tag-list">${(pr.tools||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
 if(pr.video && /^https:\/\/(youtu\.be|www\.youtube\.com)\//.test(pr.video))html+=`<p><a class="btn btn-outline" href="${esc(pr.video)}" target="_blank" rel="noopener noreferrer">Watch project video ↗</a></p>`;
 html+=`<p class="disclosure">Project contributions and achievements are reproduced from the December 2026 portfolio source. Representative images are identified by their captions.</p></div>`;
 $('#project-dialog-content').innerHTML=html;renderGallery();modalOpen(projectOverlay);
}
$('#project-dialog-content').addEventListener('click',e=>{const b=e.target.closest('[data-gallery]');if(b)changeGallery(b.dataset.gallery==='next'?1:-1);});
function renderSkills(activeIndex=0){const groups=data.skillGroups;$('#skills-dialog-content').innerHTML=`<div class="skills-layout"><div class="skills-tabs" role="tablist" aria-label="Technical competency categories">${groups.map((g,i)=>`<button class="skill-tab ${i===activeIndex?'active':''}" type="button" role="tab" data-skill="${i}" aria-selected="${i===activeIndex}" id="skill-tab-${i}" aria-controls="skills-panel">${esc(g.name)}</button>`).join('')}</div><div class="skill-content" role="tabpanel" id="skills-panel" aria-labelledby="skill-tab-${activeIndex}"><h3>${esc(groups[activeIndex].name)}</h3><h4>TOOLS & SOFTWARE</h4><div class="tag-list">${groups[activeIndex].tools.map(x=>`<span>${esc(x)}</span>`).join('')}</div><h4>COMPETENCIES & APPLICATIONS</h4><ul>${groups[activeIndex].details.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;}
function openSkills(){renderSkills();modalOpen(skillsOverlay);}
$$('#skills-nav,#skills-hero,#skills-section').forEach(b=>b.addEventListener('click',()=>{openSkills();$('.nav-links').classList.remove('open');}));
$('#timeline-list').addEventListener('click',e=>{const btn=e.target.closest('[data-project]');if(btn)openProject(btn.dataset.project);});
$('#skills-dialog-content').addEventListener('click',e=>{const btn=e.target.closest('[data-skill]');if(!btn)return;renderSkills(+btn.dataset.skill);$(`#skill-tab-${btn.dataset.skill}`)?.focus();});
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>modalClose(b.dataset.close==='project'?projectOverlay:skillsOverlay)));
document.addEventListener('keydown',e=>{
 const overlay=$('.overlay.is-open');if(!overlay)return;
 if(overlay===projectOverlay && ['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeGallery(e.key==='ArrowRight'?1:-1);return;}
 if(e.key==='Escape'){modalClose(overlay);return;}
 if(e.key==='Tab'){const focusable=$$('button:not([disabled]),a[href],input:not([disabled])',overlay).filter(el=>el.getClientRects().length);if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
});
$$('.filter-button').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;$$('.filter-button').forEach(x=>{const on=x===b;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',String(on));});renderTimeline();}));
const key='nikunj-portfolio-theme';const systemDark=window.matchMedia?.('(prefers-color-scheme: dark)').matches;let savedTheme;try{savedTheme=localStorage.getItem(key);}catch{}let dark=(savedTheme|| (systemDark?'dark':'light'))==='dark';
function renderTheme(){document.documentElement.setAttribute('data-theme',dark?'dark':'light');$('#theme-icon').textContent=dark?'☀':'☾';$('#theme-toggle').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
$('#theme-toggle').addEventListener('click',()=>{dark=!dark;try{localStorage.setItem(key,dark?'dark':'light');}catch{}renderTheme();});renderTheme();
$('#mobile-menu').addEventListener('click',()=>{const menu=$('.nav-links');const open=menu.classList.toggle('open');$('#mobile-menu').setAttribute('aria-expanded',String(open));});$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{$('.nav-links').classList.remove('open');$('#mobile-menu').setAttribute('aria-expanded','false');}));
$('#hero-role').textContent=p.role;$('#hero-specialties').textContent=p.specialties;$('#hero-tagline').textContent=p.tagline;$('#hero-intro').textContent=p.intro;$('#hero-title').innerHTML=`${esc(p.name)}<span class="suffix">, ${esc(p.designation)}</span>`;$('#footer-name').textContent=`${p.name}, ${p.designation}`;$('#copyright').textContent=`© ${new Date().getFullYear()}`;
if(p.resume && /^assets\/approved\/[a-zA-Z0-9_.\/-]+$/.test(p.resume)){const a=$('#resume-link');a.href=p.resume;a.classList.remove('hidden');}
const contact=[];if(p.linkedin && /^https:\/\//.test(p.linkedin))contact.push(`<a class="btn btn-primary" href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn profile ↗</a>`);if(p.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email))contact.push(`<a class="btn btn-outline" href="mailto:${esc(p.email)}">Email me ✉</a>`);$('#contact-actions').innerHTML=contact.join('');
renderTimeline();
})();

(() => {
  const list = document.querySelector('#cert-list');
  const entries = [...(window.CERTIFICATES || [])].sort((a,b)=>b.date.localeCompare(a.date));
  const trigger = document.querySelector('#cert-nav');
  const dialog = document.querySelector('#certificates');
  if (!entries.length) {
    trigger.hidden = true;
    return;
  }
  trigger.onclick = () => {
    document.querySelector('.nav-links').classList.remove('open');
    document.querySelector('#mobile-menu').setAttribute('aria-expanded','false');
    dialog.showModal();
    list.scrollTop = 0;
  };
  dialog.addEventListener('close', () => {
    (trigger.getClientRects().length ? trigger : document.querySelector('#mobile-menu')).focus({preventScroll:true});
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  const preview = document.querySelector('#preview');
  const format = new Intl.DateTimeFormat('en-CA', {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  for (const item of entries) {
    const card = document.createElement('article');
    card.innerHTML = '<button class="cert-open"><img loading="lazy" alt=""></button><div><p></p><h3></h3></div>';
    const button = card.querySelector('button');
    button.setAttribute('aria-label','Enlarge '+item.title);
    button.querySelector('img').src = item.image;
    card.querySelector('p').textContent = [item.issuer,format.format(new Date(item.date))].filter(Boolean).join(' · ');
    card.querySelector('h3').textContent = item.title;
    button.onclick = () => {
      preview.querySelector('h3').textContent = item.title;
      preview.querySelector('img').src = item.image;
      preview.querySelector('img').alt = item.title+' certificate';
      preview.showModal();
    };
    if (/^https?:\/\//i.test(item.url)) {
      const a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'View credential ↗';
      a.setAttribute('aria-label','View credential for '+item.title);
      card.querySelector('div').append(a);
    }
    list.append(card);
  }
})();
