// Live GitHub, certifications, interactive demos, recruiter mode, Cmd+K.
(function(){
 const $=id=>document.getElementById(id);
 // Recruiter copy-email
 const copy=$('copy-email'); if(copy) copy.onclick=async()=>{await navigator.clipboard.writeText('ujjwalbhatia2819@gmail.com');copy.textContent='Copied ✓';setTimeout(()=>copy.textContent='Copy email',1600)};
 // Repo stats come from js/projects.js (one GitHub fetch for the whole page,
 // exposed as window.GH_REPOS_PROMISE). This file makes no GitHub API call.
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
