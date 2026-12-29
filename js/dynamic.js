// Live GitHub, interactive demos, recruiter mode, Cmd+K.
(function(){
 "use strict";
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const copy=$('copy-email');
 if(copy)copy.addEventListener('click',async()=>{
  const email='ujjwalbhatia2819@gmail.com';
  try{await navigator.clipboard.writeText(email)}
  catch(e){const ta=document.createElement('textarea');ta.value=email;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove()}
  copy.textContent='Copied ✓';setTimeout(()=>copy.textContent='Copy email',1600);
 });
 async function live(){
  const el=$('live-github');if(!el)return;
  el.innerHTML='<div class="live-card">Loading live GitHub data…</div>';
  try{
   let repos=null;
   try{const c=localStorage.getItem('gh-repos-v2'),t=+localStorage.getItem('gh-repos-v2-t')||0;
     if(c&&Date.now()-t<3600000)repos=JSON.parse(c)}catch(e){}
   if(!Array.isArray(repos)){
    repos=[];
    for(let page=1;page<=5;page++){
     const r=await fetch('https://api.github.com/users/ujjwalbhatiaa/repos?per_page=100&sort=updated&page='+page,{headers:{Accept:'application/vnd.github+json'}});
     if(!r.ok)throw new Error('GitHub API '+r.status);
     const batch=await r.json();if(!Array.isArray(batch)||!batch.length)break;
     repos.push.apply(repos,batch);if(batch.length<100)break;
    }
    try{localStorage.setItem('gh-repos-v2',JSON.stringify(repos));localStorage.setItem('gh-repos-v2-t',String(Date.now()))}catch(e){}
   }
   const mine=repos.filter(r=>r&&!r.fork&&!['ujjwalbhatiaa','remote-job-asap'].includes(String(r.name||'').toLowerCase()));
   const stars=mine.reduce((a,r)=>a+(r.stargazers_count||0),0);
   const langs={};mine.forEach(r=>{if(r.language)langs[r.language]=(langs[r.language]||0)+1});
   const top=Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>esc(x[0])+' ×'+x[1]).join(' · ')||'—';
   const recent=mine.slice().sort((a,b)=>String(b.pushed_at).localeCompare(String(a.pushed_at))).slice(0,5)
    .map(r=>'<div><a href="'+esc(r.html_url)+'" target="_blank" rel="noopener">'+esc(r.name)+'</a> <small>'+esc(new Date(r.pushed_at).toLocaleDateString())+'</small></div>').join('');
   el.innerHTML='<div class="live-card"><div class="live-num">'+mine.length+'</div>public repos (live)</div><div class="live-card"><div class="live-num">'+stars+'</div>total stars</div><div class="live-card"><strong>Top languages</strong><p>'+top+'</p></div><div class="live-card"><strong>Recently shipped</strong>'+recent+'</div>';
  }catch(e){el.innerHTML='<div class="live-card">Live GitHub data unavailable right now — see <a href="https://github.com/ujjwalbhatiaa" target="_blank" rel="noopener">github.com/ujjwalbhatiaa</a></div>'}
 }
 live();
 const store=new Map(),out=$('kv-out'),inp=$('kv-in');
 function print(s){if(out){out.textContent+=s+'\n';out.scrollTop=out.scrollHeight}}
 if(inp&&out){
  print('tiny-redis demo — try: SET name Ujjwal · GET name · INCR hits · KEYS · DEL name');
  inp.addEventListener('keydown',e=>{
   if(e.key!=='Enter')return;const v=inp.value.trim();inp.value='';if(!v)return;print('> '+v);
   const p=v.split(/\s+/),c=(p[0]||'').toUpperCase();
   if(c==='SET'){if(p.length<3)print('ERR usage: SET key value');else{store.set(p[1],p.slice(2).join(' '));print('OK')}}
   else if(c==='GET'){if(!p[1])print('ERR usage: GET key');else print(store.has(p[1])?'"'+store.get(p[1])+'"':'(nil)')}
   else if(c==='DEL'){if(!p[1])print('ERR usage: DEL key');else print(store.delete(p[1])?'(integer) 1':'(integer) 0')}
   else if(c==='INCR'){if(!p[1])print('ERR usage: INCR key');else{const cur=store.has(p[1])?Number(store.get(p[1])):0;
     if(!Number.isFinite(cur))print('ERR value is not an integer');else{store.set(p[1],String(cur+1));print('(integer) '+(cur+1))}}}
   else if(c==='KEYS')print([...store.keys()].join('\n')||'(empty)');
   else if(c==='PING')print('PONG');
   else if(c==='HELP')print('SET key value · GET key · DEL key · INCR key · KEYS · PING');
   else print('ERR unknown command — try HELP');
  });
 }
 const run=$('dag-run');
 if(run)run.addEventListener('click',()=>{
  if(run.disabled)return;run.disabled=true;
  const nodes=[...document.querySelectorAll('.dag-node')];nodes.forEach(n=>n.className='dag-node');
  const order=[[0],[1,2],[3],[4]];let i=0;
  const step=()=>{if(i>0)order[i-1].forEach(j=>{if(nodes[j])nodes[j].classList.replace('run','done')});
   if(i>=order.length){run.disabled=false;return}
   order[i].forEach(j=>{if(nodes[j])nodes[j].classList.add('run')});i++;setTimeout(step,650)};
  step();
 });
 const nn=$('nn-run');
 if(nn)nn.addEventListener('click',()=>{
  const x=Math.random(),y=Math.random(),h=[Math.tanh(2*x-y),Math.tanh(x+2*y-1),Math.tanh(-x+y)];
  const o=1/(1+Math.exp(-(h[0]+h[1]-h[2]))),el=$('nn-out');
  if(el)el.textContent='input ['+x.toFixed(2)+', '+y.toFixed(2)+'] → hidden tanh ['+h.map(v=>v.toFixed(2)).join(', ')+'] → output '+o.toFixed(3)+' ('+(o>.5?'class A':'class B')+')';
 });
 const pal=$('cmdk'),pin=$('cmdk-in');
 function closePal(){if(pal){pal.classList.remove('open');pal.setAttribute('aria-hidden','true')}}
 document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();
   if(pal){pal.classList.toggle('open');pal.setAttribute('aria-hidden',String(!pal.classList.contains('open')));
    if(pin&&pal.classList.contains('open')){pin.value='';pin.dispatchEvent(new Event('input'));pin.focus()}}}
  if(e.key==='Escape')closePal();
 });
 if(pal)pal.addEventListener('click',e=>{if(e.target===pal||e.target.closest('a'))closePal()});
 if(pin)pin.addEventListener('input',()=>{
  const q=pin.value.trim().toLowerCase();let any=false;
  document.querySelectorAll('#cmdk a').forEach(a=>{const show=!q||a.textContent.toLowerCase().includes(q);a.style.display=show?'block':'none';if(show)any=true});
  let none=$('cmdk-none');
  if(!any&&!none){none=document.createElement('p');none.id='cmdk-none';none.textContent='No matches';none.style.cssText='padding:10px;color:#94a3b8';pin.after(none)}
  if(none)none.style.display=any?'none':'block';
 });
})();
