// Live GitHub, certifications, interactive demos, recruiter mode, Cmd+K.
(function(){
 const $=id=>document.getElementById(id);
 // Recruiter copy-email
 const copy=$('copy-email'); if(copy) copy.onclick=async()=>{await navigator.clipboard.writeText('ujjwalbhatia2819@gmail.com');copy.textContent='Copied ✓';setTimeout(()=>copy.textContent='Copy email',1600)};
 // Live GitHub (public API, cached 1h, graceful fallback)
 async function live(){
  const el=$('live-github'); if(!el) return;
  try{
   let repos; const c=localStorage.getItem('gh-repos'); const t=+localStorage.getItem('gh-repos-t')||0;
   if(c&&Date.now()-t<3600000) repos=JSON.parse(c);
   else{const r=await fetch('https://api.github.com/users/ujjwalbhatiaa/repos?per_page=100&sort=updated'); if(!r.ok) throw 0; repos=await r.json(); localStorage.setItem('gh-repos',JSON.stringify(repos)); localStorage.setItem('gh-repos-t',Date.now())}
   const stars=repos.reduce((a,r)=>a+(r.stargazers_count||0),0);
   const langs={}; repos.forEach(r=>{if(r.language)langs[r.language]=(langs[r.language]||0)+1});
   const top=Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]+' ×'+x[1]).join(' · ');
   const recent=repos.slice(0,5).map(r=>`<div><a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a> <small>${new Date(r.pushed_at).toLocaleDateString()}</small></div>`).join('');
   el.innerHTML=`<div class="live-card"><div class="live-num">${repos.length}</div>public repos (live)</div><div class="live-card"><div class="live-num">${stars}</div>total stars</div><div class="live-card"><strong>Top languages</strong><p>${top}</p></div><div class="live-card"><strong>Recently shipped</strong>${recent}</div>`;
  }catch(e){el.innerHTML='<div class="live-card">Live GitHub data unavailable right now — see <a href="https://github.com/ujjwalbhatiaa">github.com/ujjwalbhatiaa</a></div>'}
 }
 live();
 // tiny-redis / lsm-kv in-browser terminal
 const store=new Map(), out=$('kv-out'), inp=$('kv-in');
 function print(s){if(out){out.textContent+=s+'\n';out.scrollTop=out.scrollHeight}}
 if(inp){print('tiny-redis demo — try: SET name Ujjwal · GET name · INCR hits · KEYS · DEL name');
  inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=inp.value.trim();inp.value='';print('> '+v);const p=v.split(/\s+/),c=(p[0]||'').toUpperCase();
   if(c==='SET'){store.set(p[1],p.slice(2).join(' '));print('OK')}
   else if(c==='GET')print(store.has(p[1])?'"'+store.get(p[1])+'"':'(nil)');
   else if(c==='DEL')print(store.delete(p[1])?'(integer) 1':'(integer) 0');
   else if(c==='INCR'){const n=(+store.get(p[1])||0)+1;store.set(p[1],String(n));print('(integer) '+n)}
   else if(c==='KEYS')print([...store.keys()].join('\n')||'(empty)');
   else if(c==='PING')print('PONG'); else print('ERR unknown command — SET/GET/DEL/INCR/KEYS/PING')});}
 // dagrunner visualizer
 const run=$('dag-run'); if(run) run.onclick=()=>{const nodes=[...document.querySelectorAll('.dag-node')];nodes.forEach(n=>n.className='dag-node');
  const order=[[0],[1,2],[3],[4]];let i=0;const step=()=>{if(i>0)order[i-1].forEach(j=>nodes[j].classList.replace('run','done'));
   if(i>=order.length)return;order[i].forEach(j=>nodes[j].classList.add('run'));i++;setTimeout(step,650)};step()};
 // neural playground: tiny MLP forward pass visual
 const nn=$('nn-run'); if(nn) nn.onclick=()=>{const x=Math.random(),y=Math.random();const h=[Math.tanh(2*x-y),Math.tanh(x+2*y-1),Math.tanh(-x+y)];const o=1/(1+Math.exp(-(h[0]+h[1]-h[2])));
  $('nn-out').textContent=`input [${x.toFixed(2)}, ${y.toFixed(2)}] → hidden tanh [${h.map(v=>v.toFixed(2)).join(', ')}] → output ${o.toFixed(3)} (${o>.5?'class A':'class B'})`};
 // Cmd+K palette
 const pal=$('cmdk'),pin=$('cmdk-in');
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.add('open');pin.focus()}
  if(e.key==='Escape')pal.classList.remove('open')});
 if(pal) pal.addEventListener('click',e=>{if(e.target===pal)pal.classList.remove('open')});
 if(pin) pin.addEventListener('input',()=>{const q=pin.value.toLowerCase();document.querySelectorAll('#cmdk a').forEach(a=>a.style.display=a.textContent.toLowerCase().includes(q)?'block':'none')});
})();
