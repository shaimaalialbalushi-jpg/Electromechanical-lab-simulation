/* Exam mode: random circuit, timer, wiring checker, AI questions and grading, answers */
{
const B=window.BENCH,C=window.CIRCUITS,DUR=300000;
const $=id=>document.getElementById(id);
function h(tag,props,...kids){const e=document.createElement(tag);if(props)for(const k in props){if(props[k]==null)continue;if(k==='class')e.className=props[k];else if(k==='style')e.style.cssText=props[k];else if(k.startsWith('on'))e[k]=props[k];else e.setAttribute(k,props[k])}for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
const nm=k=>(B.terms[k]?B.terms[k].name:k);
const S=()=>B.S();
let SAMPLE=null,sampleTried=false;
async function getSample(){if(sampleTried)return SAMPLE;sampleTried=true;try{const p=window.claude?.use?.('sample');if(!p)return null;SAMPLE=await Promise.race([p,new Promise(r=>setTimeout(()=>r(null),4000))])}catch(e){SAMPLE=null}return SAMPLE}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);

/* ---------- checker ---------- */
function netsWithInternal(leads){const p={};const f=k=>{p[k]??=k;while(p[k]!==k){p[k]=p[p[k]];k=p[k]}return k};const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)p[a]=b};
 ['ps:N1','ps:N2','ps:N3','ps:N4'].forEach(n=>u('ps:N1',n));leads.forEach(l=>u(l.a,l.b));return f}
function* combos(n){for(let m=0;m<(1<<n);m++)yield m}
function evalSpec(spec,leads,ctl){
 const f=netsWithInternal(leads);let best=null;
 const roleNames=Object.keys(spec.roles||{});
 const roleOpts=roleNames.map(r=>{const R=spec.roles[r],o=[];R.cands.forEach(c=>{o.push({c,t:c.t});if(c.t.length===2)o.push({c,t:[c.t[1],c.t[0]]})});return o});
 const pick=(i,acc)=>{if(i===roleOpts.length){tryRoles(acc);return}roleOpts[i].forEach(o=>pick(i+1,acc.concat([o])))};
 function tryRoles(sel){
  const map={};roleNames.forEach((r,i)=>{map[r+':a']=sel[i].t[0];map[r+':b']=sel[i].t[1]});
  const sw=spec.swaps||[];
  for(const m of combos(sw.length)){
   const sub={},warns=[];sw.forEach((s,i)=>{if(m&(1<<i)){sub[s[0]]=s[1];sub[s[1]]=s[0];if(s[2])warns.push(s[2])}});
   const R=k=>{k=map[k]||k;return sub[k]||k};
   const groups=spec.groups.map(g=>({why:g.why,t:g.g.map(R)}));
   const errs=[];
   groups.forEach(g=>{const n0=f(g.t[0]);const off=g.t.filter(t=>f(t)!==n0);if(off.length)errs.push({type:'miss',g,off})});
   const owner={};groups.forEach((g,i)=>{const ns=new Set(g.t.map(f));ns.forEach(n=>{(owner[n]??=[]).push(i)})});
   const seen=new Set();for(const n in owner){const o=[...new Set(owner[n])];for(let i=0;i<o.length;i++)for(let j=i+1;j<o.length;j++){const key=o[i]+'-'+o[j];if(seen.has(key))continue;seen.add(key);errs.push({type:'short',a:groups[o[i]],b:groups[o[j]],n})}}
   roleNames.forEach((r,i)=>{const c=sel[i].c;if(c.sw&&c.sw.some((s,k)=>!!ctl[s]!==c.need[k]))errs.push({type:'role',msg:spec.roles[r].msg})});
   const score=errs.length*10+warns.length+(spec.penalty||0)*5;
   if(!best||score<best.score)best={score,errs,warns,groups,f};
  }
 }
 pick(0,[]);return best;
}
function check(c,leads,ctl){
 let best=null;c.spec.forEach(sp=>{const r=evalSpec(sp,leads,ctl);if(!best||r.score<best.score)best=r});
 const msgs=[],warns=[...best.warns];const f=best.f;
 const used=new Set(best.groups.flatMap(g=>g.t));
 best.errs.forEach(e=>{
  if(e.type==='miss'){const n0=f(e.g.t[0]);const base=e.g.t.filter(t=>f(t)===n0);msgs.push(`Missing connection: ${e.g.why}. ${e.off.map(nm).join(', ')} ${e.off.length>1?'are':'is'} not connected to ${base.map(nm).join(', ')}.`)}
  else if(e.type==='short'){const ta=e.a.t.find(t=>f(t)===e.n),tb=e.b.t.find(t=>f(t)===e.n);msgs.push(`Wrong connection: ${nm(ta)} is joined to ${nm(tb)}, but they must stay separate (${e.a.why.toLowerCase()} / ${e.b.why.toLowerCase()}).`)}
  else msgs.push(e.msg)});
 const extra=new Set();leads.forEach(l=>[l.a,l.b].forEach(t=>{if(!used.has(t)&&!['ps:N2','ps:N3','ps:N4'].includes(t))extra.add(t)}));
 extra.forEach(t=>warns.push(`${nm(t)} is not part of this circuit: that lead is not needed.`));
 const setw=[];(c.set||[]).forEach(s=>{const v=ctl[s.c];const ok=s.max!=null?v<=s.max:!!v===s.v;setw.push({ok,msg:s.msg})});
 return {ok:msgs.length===0,msgs,warns:[...new Set(warns)],setw};
}
window.EXAM_CHECK=check;window.EXAM_KW=(q,a)=>kwGrade(q,a);

/* ---------- questions and grading ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function bankQs(c){return [c.bank[0],...shuffle(c.bank.slice(1)).slice(0,4)].map(([q,a,p])=>({q,a,p}))}
function ctxText(c){return `Circuit: ${c.title} (${c.exp}).\nHow it works: ${c.explain}\nProcedure: ${c.setup}\nExpected results: ${c.tables.map(t=>t.title+': '+t.rows.slice(0,6).map(r=>r.join(' / ')).join('; ')).join(' | ')}. ${c.calc.join('; ')}`}
async function aiQs(c){
 const s=await getSample();if(!s)return null;
 const prompt=`You write lab-exam questions for MCTE3210 Electromechanical Systems and Actuators (Lab-Volt EMS bench, 50 Hz, 4-pole machines). The student has just wired this circuit on the bench from a bare diagram.\n\n${ctxText(c)}\n\nExample questions, for style only, do not copy them:\n${c.bank.map(b=>'- '+b[0]).join('\n')}\n\nWrite exactly 5 NEW analysis and understanding questions about this circuit. Mix: 1) identify the connection, a winding or a meter's role; 2) predict or describe a measured behaviour or graph shape; 3) explain the physics (flux, slip, phase shift, counter-EMF...); 4) a short calculation with numbers you give in the question; 5) a comparison, safety or application question. Each must be answerable in 1–3 sentences. Never name the motor type or the connection in a question (for example do not write "series motor" or "capacitor-start"): identifying it is part of the test, so say "this motor" or "this circuit". Question 1 should ask the student to identify it. Make this set different from usual (variation ${Math.floor(Math.random()*1e6)}).\nReturn JSON only: {"questions":[{"q":"question","answer":"model answer in 1-3 sentences","points":["key point","key point"]}]}`;
 try{const v=await withTimeout(s.json(prompt,{modelTier:'default'}),40000);const qs=v&&Array.isArray(v.questions)?v.questions:null;
  if(!qs)return null;const out=qs.map(x=>({q:String(x&&x.q||''),a:String(x&&x.answer||''),p:Array.isArray(x&&x.points)?x.points.map(String).slice(0,5):[]})).filter(x=>x.q&&x.a);
  return out.length>=5?out.slice(0,5):null}
 catch(e){return null}
}
const SYN=[
 [/\b(decreas\w*|drop\w*|fall\w*|fell|reduc\w*|lower\w*|less|smaller|slow\w*|declin\w*|weak\w*)\b|يقل|تقل|ينخفض|تنخفض|ينقص|تنقص|يهبط|تهبط|أقل|اقل|انخفاض|نقص|يضعف|ضعيف/g,' zdec '],
 [/\b(increas\w*|rise\w*|rising|rose|grow\w*|higher|more|larger|bigger|greater|strong\w*|high)\b|يزيد|تزيد|يرتفع|ترتفع|أكثر|اكثر|أعلى|اعلى|أكبر|اكبر|زيادة|ارتفاع|عالي|عالية|قوي/g,' zinc '],
 [/\bseries\b|توالي|التوالي/g,' zser '],[/\b(parallel|across|shunt)\b|توازي|التوازي/g,' zpar '],
 [/\b(flux|field|magnetic\w*|magneti\w*)\b|فيض|الفيض|مجال|المجال|مغناطيس\S*/g,' zflux '],
 [/\b(currents?|amps?|amperes?)\b|تيار|التيار/g,' zcur '],[/\b(voltages?|volts?)\b|جهد|الجهد|فولت\S*/g,' zvolt '],
 [/\b(speeds?|rpm)\b|r\/min|سرعة|السرعة|سرعه/g,' zspd '],[/\btorques?\b|عزم|العزم/g,' ztrq '],
 [/\b(rotat\w*|revolv\w*|turn\w*|spin\w*)\b|دوار|دوران|يدور|تدور|الدوران/g,' zrot '],
 [/\bcapacit\w*\b|مكثف\S*/g,' zcap '],[/\b(winding\w*|coils?)\b|ملف|الملف|ملفات/g,' zwind '],[/\bslip\b|انزلاق|الانزلاق/g,' zslip '],
 [/\b(linear\w*|straight)\b|خطي\S*|مستقيم/g,' zlin '],[/\b(constant|steady|unchanged|same)\b|ثابت\S*|نفس/g,' zconst '],
 [/\b(zero|none|nothing|disappear\w*)\b|صفر|يختفي|تختفي|ينعدم/g,' zzero '],[/\blead\w*\b|يسبق|متقدم|تسبق/g,' zlead '],[/\blag\w*\b|يتأخر|متأخر|يتاخر|تأخر/g,' zlag '],
 [/\b(start\w*)\b|بدء|يبدأ|البدء|إقلاع|اقلاع/g,' zstart '],[/\b(inductive|inductance|inductor)\b|حثي\S*|محاثة/g,' zind '],[/\b(resistive|resistance|resistor)\b|مقاوم\S*/g,' zres '],
 [/\brunaway\b|جموح|تنفلت|انفلات/g,' zrun '],[/\b(load\w*)\b|حمل|الحمل/g,' zload '],[/\b(armature)\b|المنتج|عضو الإنتاج/g,' zarm '],
 [/\bdegrees?\b|°|درجة/g,' zdeg '],[/\b(heat\w*|overheat\w*|hot)\b|حرارة|سخون\S*|يسخن/g,' zheat ']];
const STOP=new Set(['about','because','which','their','there','these','those','with','that','this','from','into','only','than','then','when','while','also','must','will','would','should','motor','circuit']);
function toks(t){t=' '+String(t||'').toLowerCase().replace(/[×÷=()\[\],.;:!?"“”'’]/g,' ')+' ';SYN.forEach(([r,c])=>{t=t.replace(r,c)});
 return new Set((t.match(/[a-z0-9.]+|[\u0600-\u06ff]+/g)||[]).filter(w=>(w.length>3&&!STOP.has(w))||/^z[a-z]+$/.test(w)||/\d/.test(w)).map(w=>/^z[a-z]+$/.test(w)||/\d/.test(w)?w:w.replace(/(ing|ed|es|s)$/,'')))}
function kwGrade(q,ans){
 if(!ans||ans.trim().length<3)return {score:0,fb:'No answer given.'};
 const A=toks(ans),pts=q.p.length?q.p:[q.a];const miss=[];let hit=0;
 pts.forEach(p=>{const w=[...toks(p)];const n=w.filter(x=>A.has(x)||[...A].some(y=>y.length>4&&x.length>4&&(y.startsWith(x.slice(0,5))))).length;const dir=w.filter(x=>['zinc','zdec','zlead','zlag'].includes(x)),dirOk=dir.every(x=>A.has(x));if(w.length===0||(dirOk&&n>=Math.ceil(w.length/2)))hit++;else miss.push(p)});
 const score=Math.round(2*hit/pts.length);return {score,fb:miss.length?'Missing: '+miss.join('; ')+'. Compare with the model answer in Show answer.':'Covers the key points.'};
}
async function grade(c,qs,answers){
 const s=await getSample();
 if(s){try{
  const items=qs.map((q,i)=>`${i+1}. Question: ${q.q}\nModel answer: ${q.a}\nKey points: ${q.p.join('; ')}\nStudent answer: ${answers[i]?answers[i]:'(empty)'}`).join('\n\n');
  const prompt=`You grade short written answers in a university electrical-machines lab exam (MCTE3210). Circuit: ${c.title}.\nBe fair: accept any wording that shows the right physics. Score 2 = complete and correct, 1 = partly correct or a key point missing, 0 = wrong or empty. Feedback: one short sentence to the student ("you"), saying what was right or what was missing or wrong.\n\n${items}\n\nReturn JSON only: {"grades":[{"score":0,"feedback":"..."}]} with exactly ${qs.length} items in the same order.`;
  const v=await withTimeout(s.json(prompt,{modelTier:'default'}),45000);
  if(v&&Array.isArray(v.grades)&&v.grades.length===qs.length)return {by:'Claude',g:v.grades.map(x=>({score:Math.max(0,Math.min(2,Math.round(+x.score||0))),fb:String(x.feedback||'')}))};
 }catch(e){}}
 return {by:'keyword match',g:qs.map((q,i)=>kwGrade(q,answers[i]))};
}

/* ---------- charts ---------- */
const NSV='http://www.w3.org/2000/svg';
function svgEl(t,a,p){const e=document.createElementNS(NSV,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function stext(p,x,y,s,o={}){const e=svgEl('text',Object.assign({x,y,'font-size':o.z||12,'text-anchor':o.a||'middle',fill:'currentColor'},o.at||{}),p);e.textContent=s;return e}
function nice(max){const p=Math.pow(10,Math.floor(Math.log10(max||1)));const m=max/p;return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
function lineChart(g){
 const W=560,H=250,l=58,r=16,t=14,b=44,svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',role:'img','aria-label':g.title});
 const xs=g.x,ys=g.y.concat(g.y2||[]);const xmin=Math.min(0,...xs),xmax=nice(Math.max(...xs));const ymax=nice(Math.max(...ys)*1.05),ymin=g.y0===0?0:0;
 const X=v=>l+(v-xmin)/(xmax-xmin)*(W-l-r),Y=v=>H-b-(v-ymin)/(ymax-ymin)*(H-t-b);
 for(let i=0;i<=4;i++){const v=ymin+(ymax-ymin)*i/4,y=Y(v);svgEl('line',{x1:l,x2:W-r,y1:y,y2:y,stroke:'currentColor','stroke-opacity':.12},svg);stext(svg,l-6,y+4,+v.toFixed(2)+'',{a:'end',z:11})}
 for(let i=0;i<=4;i++){const v=xmin+(xmax-xmin)*i/4;stext(svg,X(v),H-b+16,+v.toFixed(2)+'',{z:11})}
 svgEl('line',{x1:l,x2:l,y1:t,y2:H-b,stroke:'currentColor','stroke-opacity':.5},svg);svgEl('line',{x1:l,x2:W-r,y1:H-b,y2:H-b,stroke:'currentColor','stroke-opacity':.5},svg);
 stext(svg,(l+W-r)/2,H-6,g.xl,{z:12});stext(svg,14,(t+H-b)/2,g.yl,{z:12,at:{transform:`rotate(-90 14 ${(t+H-b)/2})`}});
 const draw=(arr,col,lab,ly)=>{svgEl('polyline',{points:xs.map((x,i)=>X(x)+','+Y(arr[i])).join(' '),fill:'none',stroke:col,'stroke-width':2.5,'stroke-linejoin':'round'},svg);xs.forEach((x,i)=>svgEl('circle',{cx:X(x),cy:Y(arr[i]),r:3.2,fill:col},svg));if(lab){svgEl('rect',{x:W-r-110,y:ly-9,width:12,height:4,fill:col},svg);stext(svg,W-r-92,ly-3,lab,{a:'start',z:12})}};
 draw(g.y,'#1f5fc8',g.l1,t+10);if(g.y2)draw(g.y2,'#d62828',g.l2,t+28);return svg}
function phasor(g){
 const W=300,H=260,cx=150,cy=130,R=105,svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',style:'max-width:340px',role:'img','aria-label':g.title});
 svgEl('circle',{cx,cy,r:R,fill:'none',stroke:'currentColor','stroke-opacity':.12},svg);svgEl('line',{x1:cx-R-10,x2:cx+R+10,y1:cy,y2:cy,stroke:'currentColor','stroke-opacity':.25},svg);svgEl('line',{x1:cx,x2:cx,y1:cy-R-10,y2:cy+R+10,stroke:'currentColor','stroke-opacity':.25},svg);
 const cols=['#444','#1f5fc8','#d62828','#2f9e44'];
 g.phasors.forEach(([lab,m,ang,v],i)=>{const a=ang*Math.PI/180,x=cx+Math.cos(a)*R*m,y=cy-Math.sin(a)*R*m,col=v?'currentColor':cols[i%4];
  svgEl('line',{x1:cx,y1:cy,x2:x,y2:y,stroke:col,'stroke-width':v?3:2.5},svg);
  const ah=9,b1=a+Math.PI-0.4,b2=a+Math.PI+0.4;svgEl('path',{d:`M${x} ${y} L${x+Math.cos(b1)*ah} ${y-Math.sin(b1)*ah} L${x+Math.cos(b2)*ah} ${y-Math.sin(b2)*ah}Z`,fill:col},svg);
  stext(svg,x+Math.cos(a)*16,y-Math.sin(a)*16+4,lab,{z:13,at:{fill:col,'font-weight':600}})});
 return svg}
function tableEl(t){return h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,t.cols.map(c=>h('th',null,c)))),h('tbody',null,t.rows.map(r=>h('tr',null,r.map(v=>h('td',null,v)))))))}

/* ---------- UI ---------- */
const ex=$('exam'),fr=$('free');
function setMode(m){const st=S();if(st.mode===m)return;
 if(m==='exam'){st.freeLeads=st.leads;st.freeCtl=st.ctl;st.leads=st.examLeads||[];st.ctl=st.examCtl||B.defaults()}
 else{if(st.ex&&st.ex.showing)hideAnswer(true);st.examLeads=st.leads;st.examCtl=st.ctl;st.leads=st.freeLeads||[];st.ctl=st.freeCtl||B.defaults()}
 st.mode=m;B.refresh();render()}
$('mFree').onclick=()=>setMode('free');$('mExam').onclick=()=>setMode('exam');

let tick=null;
function fmt(ms){const neg=ms<0;ms=Math.abs(ms);const s=Math.floor(ms/1000);return (neg?'+':'')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function timer(){const e=S().ex,el=$('tm');if(!e||!el)return;const left=e.end!=null?DUR-(e.end-e.start):DUR-(Date.now()-e.start);
 el.textContent=fmt(left);el.classList.toggle('over',left<0);const up=$('up');if(up)up.style.display=left<0&&!e.result?'block':'none'}

async function startExam(){
 const st=S(),exps=st.exps||['Experiments 1 & 2','Experiment 3','Experiment 4'];
 const pool=C.filter(c=>exps.includes(c.exp));const last=st.ex&&st.ex.cid;
 const choices=pool.filter(c=>c.id!==last);const c=(choices.length?choices:pool)[Math.floor(Math.random()*(choices.length?choices:pool).length)];
 if(st.ex&&st.ex.showing)hideAnswer(true);
 st.leads=[];st.ctl=B.defaults();B.refresh();B.view(0,0,2000,1040);
 st.ex={cid:c.id,qs:null,ans:['','','','',''],start:null,loading:true};B.save();render();
 let qs=await aiQs(c);const src=qs?'Claude':'question bank';if(!qs)qs=bankQs(c);
 if(!S().ex||S().ex.cid!==c.id)return;
 Object.assign(S().ex,{qs,src,loading:false,start:Date.now()});B.save();render();
}
async function submit(){
 const e=S().ex,c=C.find(x=>x.id===e.cid);if(!e||e.grading)return;
 const leads=e.showing?e.bak.leads:S().leads,ctl=e.showing?e.bak.ctl:S().ctl;
 e.end=e.end??Date.now();e.grading=true;render();
 const w=check(c,leads,ctl);const g=await grade(c,e.qs,e.ans);
 e.result={w,g,total:g.g.reduce((a,x)=>a+x.score,0)};e.grading=false;B.save();render();
}
function showAnswer(){const e=S().ex,c=C.find(x=>x.id===e.cid),st=S();
 e.bak={leads:st.leads,ctl:st.ctl};const ctl=Object.assign(B.defaults(),c.solCtl||{});(c.set||[]).forEach(s=>{ctl[s.c]=s.max!=null?0:s.v});
 st.leads=c.sol.map(([a,b],i)=>({id:90000+i,a,b,c:B.colorFor(a)}));st.ctl=ctl;e.showing=true;B.refresh();render();
 setTimeout(()=>{const s=$('solTop');if(s)s.scrollIntoView({behavior:'smooth',block:'start'})},50)}
function hideAnswer(quiet){const e=S().ex,st=S();if(!e||!e.showing)return;st.leads=e.bak.leads;st.ctl=e.bak.ctl;e.showing=false;delete e.bak;B.refresh();if(!quiet)render()}

function render(){
 const st=S(),m=st.mode||'free';$('mFree').classList.toggle('on',m==='free');$('mExam').classList.toggle('on',m==='exam');
 fr.style.display=m==='free'?'flex':'none';ex.style.display=m==='exam'?'block':'none';
 if(m!=='exam'){clearInterval(tick);tick=null;return}
 ex.textContent='';const e=st.ex,c=e&&C.find(x=>x.id===e.cid);
 if(!e){
  const exps=st.exps||['Experiments 1 & 2','Experiment 3','Experiment 4'];
  ex.append(h('div',{class:'card intro'},
   h('h3',null,'Exam'),
   h('p',null,'You get a random circuit from your experiments, drawn bare like the exam paper, and 5 new written questions. Wire it on the bench and answer the questions. Submit checks your wiring and grades your answers.'),
   h('p',{class:'sm'},'Include:'),
   h('div',{class:'chips2'},['Experiments 1 & 2','Experiment 3','Experiment 4'].map(x=>h('button',{class:'chip2','aria-pressed':String(exps.includes(x)),onclick:()=>{let a=st.exps||['Experiments 1 & 2','Experiment 3','Experiment 4'];a=a.includes(x)?a.filter(y=>y!==x):a.concat([x]);if(!a.length)return;st.exps=a;B.save();render()}},x))),
   h('button',{class:'b p big',onclick:startExam},'Start exam')));
  return}
 const top=h('div',{class:'top'},h('div',null,h('b',{style:'font-size:15px'},'Exam'),h('span',{class:'sm'},e.showing||e.result?' · '+c.exp:' · random circuit')),
  h('div',{class:'btns'},
   e.result?null:h('button',{class:'b p',onclick:submit,disabled:e.loading||e.grading?'':null},e.grading?'Checking…':'Submit'),
   h('button',{class:'b',onclick:()=>{e.showing?hideAnswer():showAnswer()},disabled:e.loading?'':null},e.showing?'Hide answer':'Show answer'),
   h('button',{class:'b',onclick:startExam},'New exam')));
 ex.append(top);
 const cc=h('div',{class:'card'},h('h3',null,'Connect this circuit on the bench'));const holder=h('div',{class:'cirw'});holder.innerHTML=c.svg;cc.append(holder);ex.append(cc);
 if(e.loading){ex.append(h('div',{class:'card'},h('p',{class:'sm',style:'margin:0'},'Writing 5 new questions for this circuit…')));return}
 const qc=h('div',{class:'card'},h('h3',null,'Questions ',h('span',{class:'sm'},e.src==='Claude'?'· new set written for this attempt':'· from the question bank')));
 e.qs.forEach((q,i)=>{const r=e.result&&e.result.g.g[i];const ta=h('textarea',{id:'qa'+i,'aria-label':'Answer '+(i+1)});ta.value=e.ans[i]||'';if(e.result)ta.readOnly=true;ta.oninput=()=>{e.ans[i]=ta.value;B.save()};
  qc.append(h('div',{class:'q'},h('p',null,(i+1)+'. '+q.q),ta,r?h('p',{class:'fb s'+r.score},h('b',null,r.score+'/2 '),r.fb):null))});
 ex.append(qc);
 if(e.grading)ex.append(h('div',{class:'card'},h('p',{class:'sm',style:'margin:0'},'Checking your wiring and grading your answers…')));
 if(e.result){const R=e.result,w=R.w;
  ex.append(h('div',{class:'card res'},h('h3',null,'Result'),
   h('div',{class:'score'},h('div',null,h('span',{class:'big2'},R.total+'/10'),h('span',{class:'sm'},' answers')),h('div',null,h('span',{class:'pill '+(w.ok?'ok':'bad')},w.ok?'Wiring correct':'Wiring: '+w.msgs.length+' mistake'+(w.msgs.length>1?'s':'')))),
   w.msgs.length?h('ul',{class:'lst bad'},w.msgs.map(m=>h('li',null,m))):null,
   w.warns.length?h('ul',{class:'lst warn'},w.warns.map(m=>h('li',null,m))):null,
   w.setw.length?h('div',null,h('p',{class:'sm',style:'margin:8px 0 4px'},'Setup before power-on'),h('ul',{class:'lst'},w.setw.map(s=>h('li',{class:s.ok?'okk':'warn1'},(s.ok?'✓ ':'✗ ')+s.msg)))):null,
   h('p',{class:'sm',style:'margin:8px 0 0'},'Answers graded by '+R.g.by+'.')))}
 if(e.showing){const sol=h('div',{id:'solTop'});
  sol.append(h('div',{class:'card'},h('h3',null,c.title),h('p',{class:'sm',style:'margin:0'},c.exp+' · the correct leads are now on the bench. Hide answer gives you back your own wiring.')));
  sol.append(h('div',{class:'card'},h('h3',null,'Correct wiring'),tableEl({cols:['#','From','To'],rows:c.sol.map(([a,b],i)=>[i+1,nm(a),nm(b)])}),h('p',{class:'sm',style:'margin:8px 0 0'},'Setup: '+c.setup)));
  sol.append(h('div',{class:'card'},h('h3',null,'Model answers'),h('ol',{class:'ma'},e.qs.map(q=>h('li',null,h('span',{class:'qq'},q.q),h('br'),q.a)))));
  sol.append(h('div',{class:'card'},h('h3',null,'How the circuit works'),h('p',{class:'tx2'},c.explain)));
  c.tables.forEach(t=>sol.append(h('div',{class:'card'},h('h3',null,t.title),tableEl(t),h('p',{class:'sm',style:'margin:6px 0 0'},'Expected values, typical for this equipment. Real readings vary a little from bench to bench.'))));
  c.graphs.forEach(g=>sol.append(h('div',{class:'card'},h('h3',null,g.title),g.phasors?phasor(g):lineChart(g))));
  sol.append(h('div',{class:'card'},h('h3',null,'Calculations'),h('ul',{class:'lst'},c.calc.map(x=>h('li',null,x)))));
  sol.append(h('div',{class:'card'},h('h3',null,'Equations'),h('div',{class:'eq'},c.eq.map(x=>h('div',null,x)))));
  ex.append(sol)}
}
B.onReady(()=>{const st=S();if(st.ex&&st.ex.showing&&!st.ex.bak)st.ex.showing=false;if(st.ex&&st.ex.loading){st.ex=null}render()});
}
