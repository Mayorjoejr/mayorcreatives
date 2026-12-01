(() => {
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const signal=(name,detail={})=>document.dispatchEvent(new CustomEvent('studio:'+name,{detail}));
const menu=$('#menu'),toggle=$('#menubtn');
function setMenu(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'}
toggle.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}});
const filters=$$('.filters button'), industry=$('.industry select');
function filter(){const service=filters.find(b=>b.getAttribute('aria-pressed')==='true').dataset.filter;let count=0;
for(const card of $$('.workcard')){card.hidden=!( (service==='All'||(service==='UI/UX'&&card.dataset.ui==='true')||card.dataset.service===service)&&(!industry.value||card.dataset.niche===industry.value));if(!card.hidden)count++}
$('.result').textContent=count?count+' matching '+(count===1?'study':'studies'):'No studies match these filters. Try another industry or select All.'}
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));industry?.addEventListener('change',filter);
$$('[data-lab]').forEach(b=>b.addEventListener('click',()=>{$$('[data-lab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const img=$('.labimg');img.src='/public/media/'+b.dataset.lab;img.alt=b.textContent+' design board for Mornride';signal('experience_lab',{stage:b.textContent})}));
$$('[data-zoom]').forEach(a=>a.addEventListener('click',e=>{if(typeof HTMLDialogElement==='undefined')return;e.preventDefault();const d=document.createElement('dialog'),img=new Image(),btn=document.createElement('button');d.setAttribute('aria-label','Enlarged interface design');img.src=a.href;img.alt=$('img',a).alt;btn.textContent='Close image';btn.onclick=()=>d.close();d.append(btn,img);document.body.append(d);d.addEventListener('close',()=>{d.remove();a.focus()},{once:true});d.showModal()}));
$$('a.btn').forEach(a=>a.addEventListener('click',()=>signal('cta_click',{label:a.textContent})));
$$('[data-state]').forEach(button=>button.addEventListener('click',()=>{for(const b of $$('[data-state]')){const active=b===button;b.setAttribute('aria-pressed',String(active));document.getElementById(b.dataset.state).hidden=!active}signal('design_comparison',{view:button.dataset.state})}));
if(location.pathname.startsWith('/work/')&&location.pathname!=='/work/')signal('case_study_view',{path:location.pathname});
if(location.pathname.startsWith('/services/'))signal('service_visit',{path:location.pathname});
const form=$('#brief');if(!form)return;
const fs=$$('fieldset',form),back=$('#back'),next=$('#next'),send=$('#send'),status=$('#status');let step=0;
const params=new URLSearchParams(location.search),field=n=>form.elements.namedItem(n);
if(params.has('service'))field('service').value=params.get('service');
field('project').value=(params.get('project')||'').slice(0,120);
const recommended={'Food & nutrition':'food-delivery','Cycling & mobility':'mornride','Real estate':'property','AI & productivity':'ai-voice','Fitness & wellness':'fitness','Technology':'drone','Health & care':'optician','Fashion & retail':'aurora','Home & garden':'plants','Travel & hospitality':'rail','Finance':'finance','Education':'learning','Agriculture':'agriculture','Social & entertainment':'social','Automotive':'electric-mobility'};
function render(){fs.forEach((f,i)=>f.hidden=i!==step);back.hidden=step===0;next.hidden=step===2;send.hidden=step!==2;$('.stepnote').textContent='Project brief / Step '+(step+1)+' of 3';if(step===1){const a=document.createElement('a');a.href='/work/'+(recommended[field('industry').value]||({'web-design':'aurora','ui-ux-design':'ai-voice'}[field('service').value]||'mornride'))+'/';a.target='_blank';a.rel='noopener';a.textContent='Explore a relevant case study';$('#match').replaceChildren(a)}}
function valid(){return $$('input,select,textarea',fs[step]).every(x=>x.reportValidity())}
function move(n){step+=n;render();fs[step].querySelector('select,input,textarea')?.focus()}
back.onclick=()=>move(-1);next.onclick=()=>{if(valid())move(1)};render();form.addEventListener('focusin',()=>signal('builder_start'),{once:true});
function fallback(d){const body=['Project enquiry',...['name','email','company','service','industry','goal','timeline','budget','reference','project'].filter(k=>d[k]).map(k=>k+' — '+d[k])].join('\n');const a=document.createElement('a');a.href='mailto:mayoremails@gmail.com?subject='+encodeURIComponent('Project enquiry from '+d.name)+'&body='+encodeURIComponent(body);a.textContent='Open prepared email';a.className='btn lime';const p=document.createElement('p');p.textContent='Your brief is ready. Open it in your email app and press Send to deliver it to Mayowa.';const copy=document.createElement('button');copy.type='button';copy.textContent='View or copy brief';copy.onclick=()=>{const t=document.createElement('textarea');t.readOnly=true;t.value=body;t.setAttribute('aria-label','Project brief to copy');status.append(t);t.select();copy.remove()};status.replaceChildren(p,a,copy)}
form.addEventListener('submit',async e=>{e.preventDefault();if(step<2){if(valid())move(1);return}if(!valid())return;const data=Object.fromEntries(new FormData(form));send.disabled=true;status.textContent='Preparing your brief…';signal('builder_complete');
try{const res=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(res.ok&&res.headers.get('content-type')?.includes('application/json')&&(await res.json()).sent===true){status.textContent='Your enquiry has been sent to Mayowa.';signal('inquiry_sent');send.hidden=true;back.hidden=true;return}fallback(data)}catch{fallback(data)}finally{send.disabled=false}});
})();
