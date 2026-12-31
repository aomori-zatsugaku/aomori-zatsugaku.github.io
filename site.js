{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const pages=$$('[data-p]'),all=$('#all');let cat='';
const filter=()=>{if(!all)return;const w=$('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;
 for(const c of all.children){const ok=(!cat||c.dataset.cat===cat)&&w.every(x=>c.dataset.t.toLowerCase().includes(x));c.hidden=!ok;n+=ok}
 $('#hit').textContent=n+'本の記事';$('#none').hidden=n>0;
 $$('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat))};
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));const c=h.match(/^cat-(\w+)$/);
 if(c||h==='list'){cat=c?c[1]:'';if(all){$('#q').value='';filter()}}
 if(!pages.length)return;
 const el=h&&document.getElementById(h);if(el&&!el.closest('[data-p]')){el.scrollIntoView();return}
 const key=c?'list':el?el.closest('[data-p]').dataset.p:h;
 const p=pages.find(x=>x.dataset.p===key)||pages[0];
 pages.forEach(x=>x.hidden=x!==p);document.body.dataset.page=p.dataset.p;document.title=p.dataset.title?p.dataset.title+'｜青森の雑学':'青森の雑学';
 if(el)el.scrollIntoView();else scrollTo({top:0,behavior:'instant'})};
if(all){$('#q').addEventListener('input',filter);$$('.chips button').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.c;filter()}))}
addEventListener('hashchange',route);route();
// 同じリンクをもう一度押したときも動くように
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route()}});
const m=$('#menu');$('#menubtn').addEventListener('click',()=>m.showModal());$('#menuclose').addEventListener('click',()=>m.close());
m.addEventListener('click',e=>{if(e.target===m||e.target.closest('a'))m.close()});
const w=$('#work');if(w){const T0=Date.now(),D=$('#workdone'),M=$('#workmsg'),B=$('button',w);
 const back=()=>{D.hidden=true;w.hidden=false};addEventListener('hashchange',back);
 w.addEventListener('submit',async e=>{e.preventDefault();B.disabled=true;M.textContent='';
  // 見えない欄に文字がある・開いて3秒以内の送信は、自動の迷惑送信とみて止める。受け口の返事が {"ok":true} のときだけ「送信完了」にする
  try{if(w.url2.value||Date.now()-T0<3e3)throw 0;
   if('ready'in w.dataset){M.textContent='送信しています…';const r=await fetch(w.action,{method:'POST',body:new URLSearchParams(new FormData(w)),headers:{Accept:'application/json'}});if(!r.ok||(await r.json()).ok!==true)throw 0}
   w.reset();M.textContent='';w.hidden=true;D.hidden=false;D.focus({preventScroll:true});D.scrollIntoView({block:'center'})}
  catch{M.textContent='送信できませんでした。時間をおいて、もう一度お試しください。'}
  B.disabled=false})}
const sl=$('#hot');for(const sl of $$('.slide')){const P=$('#'+sl.id+'prev'),N=$('#'+sl.id+'next'),go=d=>{const c=sl.children;sl.scrollBy({left:d*(c[1].offsetLeft-c[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 const st=()=>{P.disabled=sl.scrollLeft<8;N.disabled=sl.scrollLeft+sl.clientWidth>sl.scrollWidth-8};
 P.addEventListener('click',()=>go(-1));N.addEventListener('click',()=>go(1));sl.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);
 sl.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}})}
// 順位（スプレッドシート）を読んで、トップ5とフキダシを並べ替える。読めないときは最初の並びのまま
const rk=document.body.dataset.rank,sk=$('#stock');if(rk&&sk&&sl)(async()=>{try{
 const r=await fetch(rk,{cache:'no-store'});if(!r.ok)return;const t=await r.text();
 const has=k=>sk.content.querySelector('[data-s="'+k+'"]');
 let L=t.trim()[0]==='{'?JSON.parse(t).order:t.split(/\r?\n/).map(x=>x.match(/^"?\d+"?,"?([a-z0-9-]+)"?/)?.[1]);
 L=[...new Set(L)].filter(k=>k&&/^[a-z0-9-]+$/.test(k)&&has(k));if(!L.length)return;
 const D=$$('[data-s]',sk.content).map(x=>x.dataset.s),now=$$('[data-s]',sl).map(x=>x.dataset.s);
 const top=[...L,...now.filter(k=>!L.includes(k)),...D.filter(k=>!L.includes(k)&&!now.includes(k))].slice(0,5);
 if(top.join()===now.join())return;
 const C=$$('.crown',sl),cp=k=>has(k).cloneNode(true);
 sl.replaceChildren(...top.map((k,i)=>{const c=cp(k);c.prepend(C[i]);return c}));sl.scrollLeft=0;
 $('.bubs').replaceChildren(...top.slice(0,4).map(k=>sk.content.querySelector('[data-b="'+k+'"]').cloneNode(true)));
 $('#rest').replaceChildren(...D.filter(k=>!top.includes(k)).slice(0,6).map(cp));$('#rest').scrollLeft=0;dispatchEvent(new Event('resize'))}catch{}})();
// ---- 遊び心 ----
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a);
// りんごを押すと「なんで？」がひとつ出る
const ap=$('#apple'),ga=$('#gacha');if(ap&&sk){let last='';
 let from=ap;const roll=k=>{const L=$$('.card',sk.content).filter(c=>k?c.dataset.s===k:c.dataset.s!==last),c=L[Math.random()*L.length|0];last=c.dataset.s;const q=document.createElement('small');q.textContent='ヒント：'+$('[data-b="'+last+'"]',sk.content).dataset.h;
  const p=document.createElement('p'),a=document.createElement('a'),b=document.createElement('button'),x=document.createElement('button');
  p.innerHTML=$('h3',c).innerHTML;a.href=$('a',c).getAttribute('href');a.className='btn';a.textContent='答えを読む';b.type=x.type='button';b.textContent='ほかのも見る';b.className='re';x.textContent='×';x.className='x';x.setAttribute('aria-label','閉じる');
  b.addEventListener('click',e=>{e.stopPropagation();roll();$('.re',ga).focus()});x.addEventListener('click',()=>{ga.hidden=true;from.focus()});
  ga.replaceChildren(x,p,q,a,b);ga.hidden=false;
  if(!calm){ap.classList.remove('jump');ap.getBoundingClientRect();ap.classList.add('jump');ga.animate([{transform:'translateX(-50%) scale(.6)',opacity:0},{transform:'translateX(-50%) scale(1.05)',opacity:1,offset:.7},{transform:'translateX(-50%) scale(1)'}],{duration:280,easing:'ease-out'})}};
 ap.addEventListener('click',()=>{from=ap;roll()});ap.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();from=ap;roll()}});
 // フキダシも、すぐに記事へ飛ばさず、まずカードを開く
 $('.bubs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();from=a;roll(a.parentNode.dataset.b);$('.btn',ga).focus({preventScroll:true})});
 document.addEventListener('click',e=>{if(!ga.hidden&&!e.target.closest('#gacha,#apple'))ga.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')ga.hidden=true})}
// 季節で変わる：冬は雪、春は桜、夏はねぷたの灯り、秋は落ち葉
const fl=$('.fall');const mo=new Date().getMonth()+1,season=mo<4||mo>11?'snow':mo<6?'sakura':mo<9?'light':'leaf';if(fl&&!calm){fl.classList.add(season);
 fl.append(...Array.from({length:18},()=>{const i=document.createElement('i');i.style.cssText=`left:${rnd(0,100)}%;--s:${rnd(.6,1.25)};--x:${rnd(-40,40)}px;animation-duration:${rnd(7,13)}s;animation-delay:-${rnd(0,13)}s`;return i}))}
// 点線の道を歩く・記事を読んだ分だけりんごが進む
const cl=(x)=>Math.min(1,Math.max(0,x));
// 波の上を、船がすすみ、りんごが転がる
const riders=calm?[]:$$('.rider').map(r=>{const w=r.nextElementSibling,p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d',$('path',w).getAttribute('d').replace(/^M0 60V(\d+)/,'M0 $1').replace(/V60Z$/,''));return{r,w,m:r.firstElementChild,p,n:p.getTotalLength(),roll:r.classList.contains('r-roll')}});
const ride=H=>{for(const o of riders){const b=o.w.getBoundingClientRect();if(!b.width||b.bottom<-120||b.top>H+120)continue;
 const s=o.m.offsetWidth,h=o.m.offsetHeight,k=cl(o.roll?(H*.95-b.top)/(H*.8):(H-b.top)/(H*.8)),x=10+k*(b.width-s-20),L=(x+s/2)/b.width*o.n,a=o.p.getPointAtLength(L),z=o.p.getPointAtLength(L+8),y=b.top-o.r.getBoundingClientRect().top+a.y*b.height/60;
 o.m.style.transform=o.roll?`translate(${x}px,${y-h*.92}px) rotate(${x/(s*.42)}rad)`:`translate(${x}px,${y-h*.86+Math.sin(k*30)*2}px) rotate(${Math.atan2((z.y-a.y)*b.height/60,(z.x-a.x)*b.width/1440)*57.3+Math.sin(k*30)*5}deg)`}};
// カードはぽんっと出る。記事の見出しには黄色いマーカーが引かれる
$$('.body>h2').forEach(h=>{const s=document.createElement('span');s.className='mk';s.append(...h.childNodes);h.append(s)});
if('IntersectionObserver'in window){const io=new IntersectionObserver(E=>{let i=0;for(const e of E)if(e.isIntersecting){io.unobserve(e.target);if(e.target.className==='mk')e.target.classList.add('on');
  else if(!calm&&scrollY>40)e.target.animate([{transform:'translateY(38px) scale(.9) rotate('+(i%2?2:-2)+'deg)'},{transform:'translateY(-6px) scale(1.02)',offset:.65},{transform:'none'}],{duration:460,delay:70*i++,easing:'ease-out',fill:'backwards'})}},{rootMargin:'0px 0px -6% 0px'});
 $$('.mk,.cats li').forEach(x=>io.observe(x))}
const pg=$('.prog');let tick=0;const move=()=>{tick=0;const H=innerHeight;
 if(!calm)for(const t of $$('.trail')){const b=t.getBoundingClientRect();if(!b.height||b.bottom<-50||b.top>H+50)continue;
  const k=Math.min(1,Math.max(0,(H*.92-b.top)/(H*.62))),m=$('img',t);m.style.offsetDistance=6+k*80+'%';m.style.rotate=Math.sin(k*26)*9+'deg';t.classList.toggle('end',k>=.98)}
 ride(H);
 const A=$$('.body').find(x=>x.offsetParent);pg.hidden=!A;if(A){const b=A.getBoundingClientRect(),k=Math.min(1,Math.max(0,(H*.5-b.top)/(b.height-H*.5))),w=pg.offsetWidth;$('i',pg).style.transform=`scaleX(${k})`;$('img',pg).style.transform=`translateX(${k*(w-34)}px) rotate(${calm?0:Math.sin(k*90)*9}deg)`}};
const ask=()=>tick||=requestAnimationFrame(move);addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('hashchange',()=>setTimeout(ask,30));move();
// へぇ〜ボタン（数はこの画面の中だけ）
const say=[[1,'へぇ、いただきました'],[5,'いい反応！'],[10,'そんなに！？'],[20,'もう誰かに話すしかない'],[50,'りんごが照れています']];
$$('.hee').forEach(h=>{let n=0;const b=$('button',h),o=$('output',h);b.addEventListener('click',()=>{n++;const t=say.filter(x=>x[0]<=n).pop()[1];o.textContent=n+'へぇ　'+t;
 if(calm)return;b.animate([{transform:'scale(1)'},{transform:'scale(.9) rotate(-3deg)'},{transform:'scale(1.06) rotate(2deg)'},{transform:'scale(1)'}],240);
 const f=document.createElement('span');f.textContent='へぇ';f.setAttribute('aria-hidden','true');h.append(f);f.animate([{transform:'translate(-50%,0) scale(.7)',opacity:1},{transform:`translate(calc(-50% + ${rnd(-110,110)}px),${rnd(-120,-70)}px) scale(1.25) rotate(${rnd(-25,25)}deg)`,opacity:0}],{duration:900,easing:'ease-out'}).finished.finally(()=>f.remove())})});
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const s=$('span',b);try{await navigator.clipboard.writeText(b.dataset.copy+'\n'+location.href);s.textContent='コピーしました！'}catch{s.textContent='コピーできませんでした'}setTimeout(()=>s.textContent='誰かに話す（リンクをコピー）',2500)}));
}
