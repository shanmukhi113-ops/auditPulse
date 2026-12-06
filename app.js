const $=s=>document.querySelector(s),DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],SH=['Morning','General','Evening','Night'],
ERR=['Compliance','Probing','Tone','Process','Empathy','Documentation','Dead air','Closing'],
TABS=[['home','⌂','Home'],['team','☷','Roster'],['chk','✓','Check-in'],['pro','§','Rules'],['mail','✉','Mail']];
const nm=()=>({done:0,avg:80,g:0,a:0,r:0,e:[]});
const def=()=>({mode:'std',tab:'home',cycle:0,fd:3,hi:85,lo:75,disp:48,k:3,wd:22,brush:'g',qf:'all',mq:'0.0',
lines:[{name:'CPS',n:120,names:'',qcs:[{n:'Santosh E',sh:'General'},{n:'Shravan Kumar',sh:'General'},{n:'Shankhajit Roy',sh:'General'}]},{name:'SMB',n:42,names:'',qcs:[{n:'Prudhvi',sh:'General'},{n:'Ravi Varma',sh:'General'}]}],adv:{},man:{}});
let S;try{S=JSON.parse(localStorage.getItem('tz1'))}catch(e){}S=S||def();let M,HV=false;
const eff=a=>a.s!=null?a.s:a.st?({g:S.hi+4,a:(S.hi+S.lo)/2,r:S.lo-7})[a.st]:null;
const tier=a=>a.s!=null?(a.s>=S.hi?'g':a.s>=S.lo?'a':'r'):a.st||null;
const avg=l=>l.length?Math.round(l.reduce((a,b)=>a+b,0)/l.length):0;
function model(){const q=[],adv=[];
 S.lines.forEach((L,li)=>{const n=L.qcs.length,names=L.names.split('\n').map(x=>x.trim()).filter(Boolean);
  L.qcs.forEach((c,qi)=>q.push({key:li+'.'+qi,li,qi,name:c.n,sh:c.sh,line:L.name,advs:[]}));
  for(let i=0;i<L.n;i++){const id=li+'-'+i,qi=(i+S.cycle)%n,a={id,li,qi,name:names[i]||L.name+'-'+String(i+1).padStart(3,'0'),...(S.adv[id]||{})};
   adv.push(a);q.find(x=>x.li==li&&x.qi==qi).advs.push(a)}});
 const buf=S.cycle%4>=S.k,man=S.mode=='lite'||S.mode=='std';
 q.forEach(c=>{const au=c.advs.filter(tier);c.target=buf?c.advs.filter(a=>a.re).length:c.advs.length;const m=S.man[c.key]||nm();
  if(man){c.done=m.done;c.avg=m.avg;c.g=m.g;c.a=m.a;c.r=m.r}
  else{c.done=au.length;c.avg=avg(au.map(eff));['g','a','r'].forEach(t=>c[t]=au.filter(a=>tier(a)==t).length)}
  c.e=m.e});
 const T={done:0,target:0,g:0,a:0,r:0};q.forEach(c=>['done','target','g','a','r'].forEach(k=>T[k]+=c[k]));
 T.avg=T.done?Math.round(q.reduce((s,c)=>s+c.avg*c.done,0)/T.done):0;return{q,adv,buf,T}}
function cyc(){const t=new Date().getDay(),st=(S.fd+1)%7,cut=(S.fd+6)%7,el=(t-st+7)%7;return{t,st,cut,el,left:(cut-t+7)%7,frac:(el+1)/7}}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const stp=(f,c,v,l,x='')=>`<div class=stp><span>${l} <small class=mut>${x}</small></span><button data-a=st data-t=m data-k="${c.key}" data-f=${f} data-d=-1>−</button><b>${v}</b><button data-a=st data-t=m data-k="${c.key}" data-f=${f} data-d=1>+</button></div>`;
function hive(){const a=M.adv.filter(x=>S.qf=='all'||S.qf==M.q.find(c=>c.li==x.li&&c.qi==x.qi).key);let h=`<div class="hive rv ${HV?'in':'first'}">`;
 for(let i=0;i<a.length;i+=10)h+=`<div class=hr style="${(i/10)%2?'margin-left:4.75%':''}">`+a.slice(i,i+10).map((x,j)=>`<i class="hx ${tier(x)||''}${x.re?' re':''}" data-a=hx data-id="${x.id}" style="--i:${i+j}" title="${x.name}"></i>`).join('')+'</div>';return h+'</div>'}
function insights(){const o=[],c0=cyc();
 const L=S.lines.map(l=>({n:l.name,x:l.n*S.k/l.qcs.length}));
 if(L.length>1){const h=L.reduce((a,b)=>a.x>b.x?a:b),l=L.reduce((a,b)=>a.x<b.x?a:b);if(h.x/l.x>1.25)o.push(`${h.n} QCs carry ${(h.x/l.x).toFixed(1)}× the ${l.n} load (${Math.round(h.x)} vs ${Math.round(l.x)} audits a month). Borrowing ${l.n} QC hours would even this out.`)}
 M.q.forEach(c=>{if(c.target&&c.done/c.target<c0.frac-.25)o.push(`${c.name} has ${c.target-c.done} audits to go with ${c0.left} day${c0.left==1?'':'s'} to cutoff.`)});
 if(M.T.r)o.push(`${M.T.r} advocate${M.T.r>1?'s':''} below ${S.lo}. They get a 1:1 within ${S.disp} hours and a re-audit next cycle.`);
 if(M.buf)o.push('Buffer week: only re-audits of flagged reds are due this cycle.');
 return o.length?o.map(x=>`<div class="ins rv">${x}</div>`).join(''):'<div class="ins rv">All quiet. Nothing needs your attention.</div>'}
function home(){const c0=cyc(),T=M.T,pc=T.target?Math.round(T.done/T.target*100):0,tot=T.g+T.a+T.r||1;
 const lab=c0.el==6?'Feedback day':c0.left==0?'Cutoff today':`Cutoff in ${c0.left}d`;
 return `<div class="card rv"><div class=ch><b class=d style=font-size:18px>Cycle ${S.cycle+1}</b><span class=tag>${M.buf?'Buffer week':'Week '+(S.cycle%4+1)+' of 4'}</span></div>
 <div class=days>${[0,1,2,3,4,5,6].map(j=>{const d=(c0.st+j)%7,k=j==5?'cut':j==6?'fd':'';return `<div class="dy ${k} ${d==c0.t?'today':''}"><b>${DAYS[d]}</b>${j==5?'Cutoff':j==6?'Send':'Audit'}</div>`}).join('')}</div>
 <p style="margin-top:10px"><b>${lab}.</b> <span class=mut>Feedback goes out on ${DAYS[S.fd]}, the next cycle starts ${DAYS[(S.fd+1)%7]}.</span></p></div>
 <div class="stats">${[[M.adv.length,'advocates'],[M.adv.length*S.k,'audits a month'],[pc,'% of cycle done'],[T.avg,'average score']].map(x=>`<div class="rv z"><div class="big d" data-n=${x[0]}>${x[0]}</div><span class=mut>${x[1]}</span></div>`).join('')}</div>
 <h2 class="sec d rv l">QC pace</h2><div class="card rv"><div class=rings>${M.q.map(c=>{const p=c.target?Math.min(100,c.done/c.target*100):0;return `<div class=ring><svg viewBox="0 0 64 64"><circle class=t cx=32 cy=32 r=26 fill=none stroke-width=8 /><circle class=v cx=32 cy=32 r=26 fill=none stroke-width=8 style="--d:${p*1.634}"/></svg><div><b>${c.name}</b></div><small class=mut>${c.done}/${c.target} · ${c.line}</small></div>`}).join('')}</div></div>
 <h2 class="sec d rv l">Tier mix</h2><div class="card rv"><div class=mix><i style="width:${T.g/tot*100}%;background:var(--g)"></i><i style="width:${T.a/tot*100}%;background:var(--a)"></i><i style="width:${T.r/tot*100}%;background:var(--r)"></i></div>
 <p style="margin-top:8px"><span class=sw style=background:var(--g)></span>${T.g} at ${S.hi}+ &nbsp;<span class=sw style=background:var(--a)></span>${T.a} at ${S.lo}–${S.hi-1} &nbsp;<span class=sw style=background:var(--r)></span>${T.r} below ${S.lo}</p></div>
 ${S.mode=='full'||S.mode=='exc'?`<h2 class="sec d rv l">The hive</h2><p class="mut rv">Each cell is an advocate. Tap one for details.</p>${hive()}`:''}
 <h2 class="sec d rv l">Needs a look</h2>${insights()}
 <div class="card rv"><b>Close this cycle</b><p class=mut>Flags reds for re-audit, rotates advocates to a different QC and resets the counters.</p><button class="pri" style="width:100%;margin-top:8px" data-a=newcycle>${S.arm?'Tap again to confirm':'Start next cycle'}</button></div>`}
function team(){let h=`<h2 class="sec d rv">The roster</h2><p class="mut rv">Edit anything. Loads, allotments and shifts recalculate instantly.</p>
 <div class="card rv"><div class=stp><span>Audits per advocate a month</span><button data-a=st data-t=k data-d=-1>−</button><b>${S.k}</b><button data-a=st data-t=k data-d=1>+</button></div>
 <div class=stp><span>Working days a month</span><button data-a=st data-t=wd data-d=-1>−</button><b>${S.wd}</b><button data-a=st data-t=wd data-d=1>+</button></div></div>`;
 S.lines.forEach((L,li)=>{const qs=M.q.filter(c=>c.li==li),mx=Math.max(...qs.map(c=>c.advs.length));
  h+=`<div class="card rv l"><input type=text value="${L.name}" data-c=ln data-i=${li} class=d style="font-size:20px">
  <div class=stp><span>Advocates</span><button data-a=st data-t=n data-i=${li} data-d=-10>−10</button><button data-a=st data-t=n data-i=${li} data-d=-1>−</button><input type=number value=${L.n} data-c=lnum data-i=${li}><button data-a=st data-t=n data-i=${li} data-d=1>+</button><button data-a=st data-t=n data-i=${li} data-d=10>+10</button></div>
  <p class="mut" style="margin:8px 0 4px">QCs on ${L.name}</p>`+L.qcs.map((c,j)=>`<div class=stp><input type=text value="${c.n}" data-c=qn data-i=${li} data-j=${j}><select data-c=qs data-i=${li} data-j=${j} style=width:110px>${SH.map(s=>`<option${s==c.sh?' selected':''}>${s}</option>`).join('')}</select><button data-a=delqc data-i=${li} data-j=${j} ${L.qcs.length<2?'disabled':''}>×</button></div>`).join('')+
  `<button class=ghost style="width:100%;margin-top:6px" data-a=addqc data-i=${li}>Add a QC</button>
  <table style="margin-top:12px"><tr><th>QC<th>Advocates<th>Per month<th>Per day</tr>${qs.map(c=>`<tr><td><b>${c.name}</b><br><small class=mut>${c.sh}</small><td>${c.advs.length}<td>${c.advs.length*S.k}<td>${(c.advs.length*S.k/S.wd).toFixed(1)}</tr><tr><td colspan=4><div class=bar><i style="--w:${c.advs.length/mx*100}%"></i></div></tr>`).join('')}</table>
  <details><summary>Who is allotted to whom (this cycle)</summary><div>${qs.map(c=>`<p><b>${c.name}</b></p><div class=chips>${c.advs.map(a=>`<span class=chip>${a.name}</span>`).join('')}</div>`).join('')}</div></details>
  <details><summary>Advocate names (optional)</summary><div><textarea data-c=lnames data-i=${li} placeholder="One name per line, in order. Blank lines use ${L.name}-001 style ids.">${L.names}</textarea></div></details></div>`});
 return h+`<div class="card rv"><b>Backup</b><p class=mut>Copy this text into Notes. Paste it back and tap outside to restore.</p><textarea data-c=restore>${JSON.stringify(S).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</textarea>
 <button class=ghost style="width:100%;margin-top:8px" data-a=reset>${S.arm2?'Tap again to erase everything':'Reset to demo data'}</button></div>`}
function chk(){const md={lite:'Lite',std:'Standard',full:'Full',exc:'Exception'},man=S.mode=='lite'||S.mode=='std',ds={lite:'Per QC: audits done and average. About a minute.',std:'Lite plus tier counts and error tags. Powers the email.',full:'Tap each advocate and set an exact score.',exc:'Paint only the advocates who are red or green. Everyone else stays unaudited.'};
 let h=`<h2 class="sec d rv">Weekly check-in</h2><div class="seg rv">${Object.keys(md).map(k=>`<button class="${S.mode==k?'on':''}" data-a=mode data-m=${k}>${md[k]}</button>`).join('')}</div><p class="mut rv" style="margin:8px 0">${ds[S.mode]}</p>`;
 if(man)h+=`<div class="card rv"><b>Paste a QC update</b><textarea data-c=paste style="min-height:70px" placeholder="Santosh | 24 audits | avg 81 | 5 green 14 amber 5 red | misses: compliance, probing"></textarea></div>`;
 else h+=`<div class="chips rv"><button class="chip ${S.qf=='all'?'on':''}" data-a=qf data-k=all>Everyone</button>${M.q.map(c=>`<button class="chip ${S.qf==c.key?'on':''}" data-a=qf data-k="${c.key}">${c.name}</button>`).join('')}</div>
 ${S.mode=='exc'?`<div class="brush card"><div class=chips style=margin:0>${[['g','Green'],['a','Amber'],['r','Red'],['x','Erase']].map(b=>`<button class="chip ${S.brush==b[0]?'on':''}" data-a=brush data-b=${b[0]}>${b[1]}</button>`).join('')}</div></div>`:''}${hive()}`;
 M.q.forEach(c=>{const m=S.man[c.key]||nm();h+=`<div class="card rv"><div class=ch><b>${c.name}</b><span class=tag>${c.line} · ${c.sh}</span></div>`+(man?stp('done',c,m.done,'Audits done','of '+c.target)+`<div class=stp><span>Average <b id="av${c.key}">${m.avg}</b></span></div><input type=range min=40 max=100 value=${m.avg} data-c=mf data-k="${c.key}" data-f=avg data-live="av${c.key}">`+(S.mode=='std'?stp('g',c,m.g,'At '+S.hi+'+')+stp('a',c,m.a,S.lo+'–'+(S.hi-1))+stp('r',c,m.r,'Below '+S.lo):''):`<p>${c.done}/${c.target} audited · average ${c.avg||'–'} · ${c.g} green ${c.a} amber ${c.r} red</p>`)+(S.mode!='lite'?`<p class=mut style="margin-top:8px">Where they lose marks</p><div class=chips>${ERR.map((e,i)=>`<button class="chip ${m.e.includes(i)?'on':''}" data-a=err data-k="${c.key}" data-e=${i}>${e}</button>`).join('')}</div>`:'')+'</div>'});return h}
function pro(){const d=DAYS[S.fd],c=DAYS[(S.fd+6)%7],s=DAYS[(S.fd+1)%7];
 return `<h2 class="sec d rv">The rules</h2><p class="mut rv">Change a number and every screen follows.</p>
 <div class="card rv"><div class=stp><span>Benchmark score</span><input type=number value=${S.hi} data-c=hi></div><div class=stp><span>Priority below</span><input type=number value=${S.lo} data-c=lo></div><div class=stp><span>Dispute window (hours)</span><input type=number value=${S.disp} data-c=disp></div>
 <div class=stp><span>Feedback day</span><select data-c=fd style=width:100px>${DAYS.map((x,i)=>`<option value=${i}${i==S.fd?' selected':''}>${x}</option>`).join('')}</select></div></div>
 <details open class=rv><summary><span class=sw style=background:var(--g)></span>${S.hi} and above</summary><div>No improvement feedback. One line of recognition and a shout-out in the weekly email.</div></details>
 <details class=rv><summary><span class=sw style=background:var(--a)></span>${S.lo} to ${S.hi-1}</summary><div>Email names one or two specific improvement areas. No escalation. Three cycles in a row here triggers a “stuck in the middle” nudge.</div></details>
 <details class=rv><summary><span class=sw style=background:var(--r)></span>Below ${S.lo}</summary><div>Priority. A 1:1 within ${S.disp} hours of the email and a re-audit in the next cycle. Two cycles in a row: formal coaching plan. Three: flagged to you.</div></details>
 <details class=rv><summary>The weekly cycle</summary><div>Audits run ${s} to ${DAYS[(S.fd+5)%7]}. <b>${c}</b> is the hard cutoff and data freezes. <b>${d}</b> is feedback day: the QC sends the common email and holds a 15-minute huddle for the red group. ${s} starts the next cycle, and anything audited on ${d} rolls into it. Audits spread across ${S.k} weeks, week ${Math.min(S.k+1,4)<=4&&S.k<4?S.k+1:'–'} is a buffer for re-audits, disputes and calibration.</div></details>
 <details class=rv><summary>The common email</summary><div>One email per QC per cycle: snapshot, quartile view, what is going well, why Q4 is struggling, focus areas for the middle group, next steps. It never names low scorers. Those scores go in private lines or 1:1s.</div></details>
 <details class=rv><summary>Disputes and calibration</summary><div>Advocates have ${S.disp} hours to contest. A different QC re-checks it. A QC who scores much higher or lower than peers is flagged for calibration.</div></details>
 <details class=rv><summary>Allotment</summary><div>Advocates are split evenly across the QCs of each line and rotate to a different QC every cycle. Red advocates are always re-audited first.</div></details>`}
function mailTxt(c){const sc=c.advs.map(eff).filter(x=>x!=null).sort((a,b)=>b-a),Q=[0,1,2,3].map(i=>{const s=sc.slice(Math.floor(i*sc.length/4),Math.floor((i+1)*sc.length/4));return s.length?avg(s):null}),
 er=c.e.map(i=>ERR[i]),top=c.advs.filter(a=>tier(a)=='g').sort((a,b)=>eff(b)-eff(a)).slice(0,3).map(a=>a.name),
 nf=new Date(Date.now()+((S.fd-new Date().getDay()+7)%7)*864e5).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'});
 const t=`Subject: [${c.line}] Cycle ${S.cycle+1} quality digest

Hi team,

SNAPSHOT
Audits done: ${c.done} of ${c.target}. Average score: ${c.avg||'n/a'}.
${S.hi}+: ${c.g} | ${S.lo}-${S.hi-1}: ${c.a} | below ${S.lo}: ${c.r}

QUARTILES
${Q[0]==null?'Quartile view needs Full or Exception mode.':Q.map((q,i)=>`Q${i+1}: ${q==null?'-':q}`).join('  ')}

WHAT IS GOING WELL
${top.length?'Shout-out to '+top.join(', ')+' for clearing '+S.hi+'.':c.g+' advocates cleared '+S.hi+'. Keep it up.'}

WHY THE BOTTOM QUARTILE IS LOSING MARKS
${er.length?'Most misses are in '+er.slice(0,2).join(' and ')+'.':'Add error tags in Check-in to fill this section.'}

FOCUS FOR THE ${S.lo}-${S.hi-1} GROUP
${er.length?'Work on '+er[0]+' first. Small gains there move people past '+S.hi+'.':'One improvement area per advocate this cycle.'}

NEXT
Individual scores go out in private. Anyone who wants to contest an audit has ${S.disp} hours. Next feedback day: ${nf}.

Regards,
${c.name}`;return{t,Q}}
function mail(){const c=M.q.find(c=>c.key==S.mq)||M.q[0],{t,Q}=mailTxt(c);
 return `<h2 class="sec d rv">The common email</h2><div class="chips rv">${M.q.map(x=>`<button class="chip ${x.key==c.key?'on':''}" data-a=mq data-k="${x.key}">${x.name}</button>`).join('')}</div>
 <div class="card rv"><b>Quartile view</b>${Q.map((q,i)=>`<div>Q${i+1} <b>${q==null?'–':q}</b><div class=bar><i style="--w:${q||0}%"></i></div></div>`).join('')}</div>
 <div class="card rv"><textarea id=mt style="min-height:380px" readonly>${t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</textarea><div class=row><button class=pri data-a=copy>Copy email</button><a class=ghost style="text-align:center;text-decoration:none" href="mailto:?subject=${encodeURIComponent(t.split('\n')[0].slice(9))}&body=${encodeURIComponent(t.split('\n').slice(2).join('\n'))}">Open in mail</a></div></div>`}
const V={home,team,chk,pro,mail};
function sheet(){const el=$('#sheet'),a=M.adv.find(x=>x.id==S.sel);if(!a){el.classList.remove('open');return}
 const c=M.q.find(c=>c.li==a.li&&c.qi==a.qi),v=a.s!=null?a.s:Math.round((S.hi+S.lo)/2);
 el.innerHTML=`<div class=grab></div><div class=d style=font-size:20px>${a.name}</div><p class=mut>${S.lines[a.li].name} · QC ${c.name}${a.p!=null?' · last '+Math.round(a.p):''}${a.re?' · re-audit due':''}</p><div class="big d" id=sv style=margin:8px 0>${v}</div><input type=range min=40 max=100 value=${v} data-c=sc data-id=${a.id} data-live=sv><div class=row><button class=ghost data-a=clr>Clear</button><button class=pri data-a=close>Done</button></div>`;el.classList.add('open')}
function R(top){const y=top?0:scrollY;M=model();$('#app').innerHTML=V[S.tab]();$('#hero').style.display=S.tab=='home'?'':'none';
 $('#nav').innerHTML=TABS.map(t=>`<button class="${S.tab==t[0]?'on':''}" data-a=tab data-t=${t[0]}><i>${t[1]}</i>${t[2]}</button>`).join('');
 $('#hs').textContent=`Audit planning for ${M.adv.length} advocates and ${M.q.length} QCs`;sheet();
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));scrollTo(0,y);try{localStorage.setItem('tz1',JSON.stringify(S))}catch(e){}}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');if(t.classList.contains('hive'))HV=true;t.querySelectorAll('[data-n]').forEach(cnt);if(t.dataset.n)cnt(t);io.unobserve(t)}}),{threshold:.1});
function cnt(el){const to=+el.dataset.n,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function parse(txt){txt.split('\n').forEach(l=>{const p=l.split('|');if(p.length<2)return;const f=p[0].trim().toLowerCase().split(' ')[0],c=M.q.find(c=>c.name.toLowerCase().startsWith(f));if(!c)return;const m=S.man[c.key]=S.man[c.key]||nm(),g=r=>{const x=l.match(r);return x?+x[1]:null};
 const d=g(/(\d+)\s*audits?/i),v=g(/avg\D*(\d+)/i),gr=g(/(\d+)\s*green/i),am=g(/(\d+)\s*amber/i),rd=g(/(\d+)\s*red/i),e=l.match(/miss(?:es)?:\s*(.*)$/i);
 if(d!=null)m.done=d;if(v!=null)m.avg=v;if(gr!=null)m.g=gr;if(am!=null)m.a=am;if(rd!=null)m.r=rd;if(e)m.e=ERR.map((x,i)=>e[1].toLowerCase().includes(x.toLowerCase().split(' ')[0])?i:-1).filter(i=>i>=0)})}
const A={tab:t=>{S.tab=t.dataset.t;S.sel=null;R(1)},mode:t=>{S.mode=t.dataset.m;R()},qf:t=>{S.qf=t.dataset.k;R()},brush:t=>{S.brush=t.dataset.b;R()},mq:t=>{S.mq=t.dataset.k;R()},close:()=>{S.sel=null;R()},
 st:t=>{const d=+t.dataset.d,T=t.dataset.t;if(T=='n'){const L=S.lines[t.dataset.i];L.n=cl(L.n+d,1,3000)}else if(T=='k')S.k=cl(S.k+d,1,4);else if(T=='wd')S.wd=cl(S.wd+d,10,31);else{const m=S.man[t.dataset.k]=S.man[t.dataset.k]||nm();m[t.dataset.f]=cl(m[t.dataset.f]+d,0,999)}R()},
 addqc:t=>{const L=S.lines[t.dataset.i];L.qcs.push({n:'QC '+(L.qcs.length+1),sh:'General'});S.man={};R()},
 delqc:t=>{const L=S.lines[t.dataset.i];if(L.qcs.length>1){L.qcs.splice(t.dataset.j,1);S.man={};R()}},
 err:t=>{const m=S.man[t.dataset.k]=S.man[t.dataset.k]||nm(),e=+t.dataset.e,i=m.e.indexOf(e);i<0?m.e.push(e):m.e.splice(i,1);R()},
 hx:t=>{const id=t.dataset.id;if(S.mode=='exc'){const o=S.adv[id]=S.adv[id]||{};delete o.s;if(S.brush=='x')delete o.st;else o.st=S.brush}else S.sel=id;R()},
 clr:()=>{const o=S.adv[S.sel]||{};delete o.s;delete o.st;S.sel=null;R()},
 newcycle:()=>{if(!S.arm){S.arm=1;R();return}S.arm=0;M.adv.forEach(a=>{const o=S.adv[a.id]={};if(tier(a)=='r')o.re=1;const e=eff(a);if(e!=null)o.p=e});S.man={};S.cycle++;R(1)},
 reset:()=>{if(!S.arm2){S.arm2=1;R();return}S=def();R(1)},
 copy:t=>{const x=$('#mt');x.select();let ok=0;try{ok=document.execCommand('copy')}catch(e){}if(!ok&&navigator.clipboard)navigator.clipboard.writeText(x.value).catch(()=>{});t.textContent='Copied'}};
const C={ln:e=>S.lines[e.dataset.i].name=e.value||'Line',lnum:e=>S.lines[e.dataset.i].n=cl(+e.value||1,1,3000),lnames:e=>S.lines[e.dataset.i].names=e.value,qn:e=>S.lines[e.dataset.i].qcs[e.dataset.j].n=e.value||'QC',qs:e=>S.lines[e.dataset.i].qcs[e.dataset.j].sh=e.value,
 hi:e=>S.hi=cl(+e.value||85,S.lo+1,100),lo:e=>S.lo=cl(+e.value||75,1,S.hi-1),disp:e=>S.disp=cl(+e.value||48,1,240),fd:e=>S.fd=+e.value,
 sc:e=>{const o=S.adv[e.dataset.id]={...S.adv[e.dataset.id],s:+e.value};delete o.st},mf:e=>{(S.man[e.dataset.k]=S.man[e.dataset.k]||nm())[e.dataset.f]=+e.value},paste:e=>parse(e.value),restore:e=>{try{const x=JSON.parse(e.value);if(x&&x.lines)S=x}catch(x){}}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a]){if(S.arm&&t.dataset.a!='newcycle')S.arm=0;if(S.arm2&&t.dataset.a!='reset')S.arm2=0;A[t.dataset.a](t)}});
document.addEventListener('change',e=>{const c=e.target.dataset.c;if(c&&C[c]){C[c](e.target);R()}});
document.addEventListener('input',e=>{const l=e.target.dataset.live;if(l)document.getElementById(l).textContent=e.target.value});
$('#go').onclick=()=>$('#app').scrollIntoView({behavior:'smooth'});
$('#mq').textContent=Array(6).fill('CPS ✦ SMB ✦ keep going above benchmark ✦ sharpen the middle ✦ priority below the floor ✦ measure what matters ✦ ').join('');
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;$('#pb').style.width=(y/h*100)+'%';
 if(y<innerHeight*1.2){document.querySelectorAll('[data-p]').forEach(e=>e.style.transform=`translate3d(0,${y*e.dataset.p}px,0) rotate(${y*(e.dataset.r||0)}deg)`);$('#mq').style.transform=`translateX(${-y*.7}px)`}})},{passive:true});
R(1);
