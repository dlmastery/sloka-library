// The mala of the gods: a wheel of pictures to choose a god by, and a slim bar that follows the long list (user, 1 Jan 2027)
const MALA=(()=>{
const TAU=Math.PI*2,SHOW=16,mod=(a,n)=>((a%n)+n)%n;
const petal=(r1,r2,w)=>`M0 ${-r1}C${w} ${-(r1+(r2-r1)*.35)} ${w*.8} ${-(r1+(r2-r1)*.75)} 0 ${-r2}C${-w*.8} ${-(r1+(r2-r1)*.75)} ${-w} ${-(r1+(r2-r1)*.35)} 0 ${-r1}Z`;
const art=`<svg class="mw-yan" viewBox="-250 -250 500 500" aria-hidden="true"><g class="mw-lotus">${Array.from({length:16},(_,i)=>`<path d="${petal(104,152,17)}" transform="rotate(${i*22.5})"/>`).join('')}</g><circle r="205" class="mw-thread"/><g class="mw-108">${Array.from({length:108},(_,i)=>{const a=i/108*TAU;return `<circle cx="${(Math.sin(a)*205).toFixed(1)}" cy="${(-Math.cos(a)*205).toFixed(1)}" r="${i%9?2.6:4}"/>`}).join('')}</g></svg>`;
const sumeru=`<svg class="mw-sum" viewBox="0 0 60 92" aria-hidden="true"><circle cx="30" cy="16" r="13"/><path d="M22 30h16l3 10H19z"/><path d="M19 42h22l5 46-6-5-4 7-6-6-6 6-4-7-6 5z"/></svg>`;
const arrow=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
// what goes in the top of the page, and the bar under it
const html=({REALM,A,bi})=>({wheel:`<div class="mw" data-mw><div class="mw-ring" tabindex="0" role="group" aria-roledescription="wheel" aria-label="The gods as beads of a mala. Turn it with the arrow keys; Enter opens the book.">${art}<div class="mw-wave" aria-hidden="true"><i></i><i></i><i></i></div><a class="mw-mid" draggable="false"><span class="mw-pic"></span></a><div class="mw-beads"></div>${sumeru}</div><div class="mw-cap"><button class="mw-go" data-d="-1" aria-label="Previous god">${arrow(-1)}</button><div class="mw-txt"></div><button class="mw-go" data-d="1" aria-label="Next god">${arrow(1)}</button></div></div>`,
fam:`<div class="mw-fam" role="group" aria-label="Families of the gods">${REALM.map(R=>{const L=A.filter(x=>x.realm===R.k);return L.length?`<button data-r="${R.k}" aria-pressed="false"><img src="pics/s/${L[0].pic}.jpg" alt=""><span><b>${bi(R.te,R.en)}</b><i>${L.length}</i></span></button>`:''}).join('')}</div>`,
bar:`<div class="mb" data-mb><div class="mb-fam" role="group" aria-label="Families of the gods">${REALM.map(R=>{const L=A.filter(x=>x.realm===R.k);return L.length?`<button data-r="${R.k}" aria-pressed="false" aria-label="${R.en}" title="${R.en}"><img src="pics/s/${L[0].pic}.jpg" alt=""></button>`:''}).join('')}</div><div class="mb-strip" role="group" aria-label="Gods of this family"></div></div>`});
function start({root,A,bi,dt,esc,enc,cardOf}){
 const q=s=>root.querySelector(s),ring=q('.mw-ring'),beads=q('.mw-beads'),mid=q('.mw-mid'),pic=q('.mw-pic'),txt=q('.mw-txt'),turn=q('.mw-108'),lotus=q('.mw-lotus'),mw=q('.mw'),hero=q('.mmhero'),strip=q('.mb-strip'),bar=q('.mb');
 let L=[],realm='',pos=0,goal=0,vel=0,down=null,shown='',els=[],touched=false,over=false,last=performance.now(),idle=last,R=0,spyOff=0,pend=0,seeks=0;
 const still=()=>!FX.on(),now=()=>L[mod(Math.round(pos),L.length)];
 const size=()=>{R=ring.clientWidth*.41;put()};
 // the ring holds sixteen places; a longer family flows in and out behind the big bead at the foot
 function put(){const n=L.length;if(!n)return;const S=Math.min(SHOW,n),half=S/2;els.forEach((e,i)=>{let o=mod(i-pos+n/2,n)-n/2;const a=Math.abs(o);if(a>half){if(e.v){e.style.visibility='hidden';e.v=0}return}const th=o/S*TAU,near=Math.max(0,1-a),s=.74+.5*near*near*(3-2*near),f=n>SHOW?Math.min(1,Math.max(0,(half-a)*1.6)):1;e.style.transform=`translate(-50%,-50%) translate(${(Math.sin(th)*R).toFixed(1)}px,${(-Math.cos(th)*R).toFixed(1)}px) scale(${(s*(.55+.45*f)).toFixed(3)})`;e.style.opacity=f.toFixed(2);e.style.zIndex=near>.5?3:1;if(!e.v){e.style.visibility='visible';e.v=1;const im=e.firstChild;if(!im.src)im.src=im.dataset.s}});turn.setAttribute('transform',`rotate(${(-pos*360/S).toFixed(2)})`);lotus.setAttribute('transform',`rotate(${(pos*360/S*.35).toFixed(2)})`)}
 function show(x){if(!x||shown===x.k)return;shown=x.k;const d=dt(x.pic),m=x.m[x.c||0];els.forEach((e,i)=>e.classList.toggle('on',L[i]===x));
  const im=new Image;im.alt='';im.draggable=false;im.style.objectPosition=`50% ${d.f}%`;im.src=`pics/${x.pic}.jpg`;im.className='in';pic.append(im);const old=[...pic.children].slice(0,-1);setTimeout(()=>old.forEach(o=>o.remove()),still()?0:700);
  hero.style.setProperty('--god',d.c||'#7a1d2b');mid.href=x.href||'#/book/moola-'+enc(x.k);mid.setAttribute('aria-label',x.href?'Open the book: '+x.en:'Open the moola mantra book of '+x.en);
  txt.innerHTML=`<p class="mw-n">${bi(x.te,x.en)}</p><p class="mw-m" lang="sa">${esc(m[2])}</p><p class="mw-t" lang="te">${esc(m[3])}</p><p class="mw-a"><a href="${x.href||'#/book/moola-'+enc(x.k)}">${bi('పుస్తకం','Open the book')}</a><button data-find>${bi('జాబితాలో చూడండి','Show in the list')}</button></p>`;
  const w=q('.mw-wave');w.classList.remove('go');void w.offsetWidth;w.classList.add('go')}
 // the bar: the same gods in one line
 function line(){strip.innerHTML=L.map((x,i)=>`<button data-i="${i}" aria-label="${esc(x.en)}"><img src="pics/s/${x.pic}.jpg" alt="" loading="lazy"><span>${bi(x.te,x.en)}</span></button>`).join('')}
 function mark(x){[...strip.children].forEach((b,i)=>{const on=L[i]===x;if(on===(b.getAttribute('aria-current')==='true'))return;on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');if(on){const mid=()=>b.isConnected&&b.hasAttribute('aria-current')&&strip.scrollTo({left:b.offsetLeft+b.offsetWidth/2-strip.clientWidth/2,behavior:still()?'auto':'smooth'});mid();setTimeout(mid,400)}})}
 function press(r){root.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===r))}
 function fill(list,r,at=0){L=list;realm=r;press(r);beads.innerHTML='';els=L.map((x,i)=>{const b=document.createElement('button');b.tabIndex=-1;b.dataset.i=i;b.setAttribute('aria-label',x.en);b.title=x.en;b.style.setProperty('--d',dt(x.pic).c||'#7a1d2b');b.style.visibility='hidden';b.innerHTML=`<img alt="" draggable="false" data-s="pics/s/${x.pic}.jpg">`;beads.append(b);return b});pos=goal=at;vel=0;shown='';line();mw.classList.toggle('none',!L.length);if(!L.length)return;put();show(L[at]);mark(L[at]);
  if(!still())els.forEach((e,i)=>{if(e.v)e.firstChild.animate([{transform:'scale(0)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:520,delay:Math.abs(mod(i-at+L.length/2,L.length)-L.length/2)*34,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})})}
 const family=(r,at=0)=>fill(A.filter(x=>x.realm===r),r,at);
 // turn to one god, the shorter way round
 function to(i,far){const n=L.length;let d=mod(i-goal,n);if(d>n/2)d-=n;goal=Math.round(goal)+Math.round(d);vel=0;if(still()||far&&Math.abs(goal-pos)>SHOW)pos=goal;put();mark(L[mod(goal,n)]);if(still())show(now())}
 const step=d=>{touched=true;to(mod(goal+d,L.length))};
 function seek(x,jump=true){if(!x)return;spyOff=performance.now()+1900;const c=cardOf(x.k);if(c&&jump){const at=()=>c.getBoundingClientRect().top+scrollY-bar.offsetHeight-parseFloat(getComputedStyle(bar).top||0)-14,y=at(),n=++seeks;scrollTo({top:y,behavior:still()||Math.abs(y-scrollY)>6000?'instant':'smooth'});
   // rows above may change height while they come into view: settle on the card itself
   [700,1200,1700].forEach(ms=>setTimeout(()=>{if(n===seeks&&c.isConnected&&Math.abs(at()-scrollY)>4)scrollTo({top:at(),behavior:'instant'})},ms));c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit')}}
 FX.add(ring,t=>{const dtm=Math.min(50,t-last)/1000;last=t;if(!L.length)return;if(!down){if(Math.abs(vel)>.35){pos+=vel*dtm;vel*=Math.exp(-2.6*dtm);goal=Math.round(pos+vel*.16);if(Math.abs(vel)<=.35)mark(now())}else{vel=0;const e=goal-pos;if(Math.abs(e)>.002)pos+=e*(1-Math.exp(-9*dtm));else if(pos!==goal){pos=goal}}
   if(!touched&&!over&&FX.on()&&pos===goal&&t-idle>3800){idle=t;goal+=1;mark(L[mod(goal,L.length)])}if(pos!==goal)idle=t}
  put();if(Math.abs(vel)<5)show(now())});
 // hand: a mouse turns it like a wheel, a finger swipes it sideways (up and down still scrolls the page)
 const ang=e=>{const b=ring.getBoundingClientRect();return Math.atan2(e.clientX-b.left-b.width/2,-(e.clientY-b.top-b.height/2))};
 ring.onpointerdown=e=>{if(e.button)return;down={id:e.pointerId,a:ang(e),x:e.clientX,y:e.clientY,t:performance.now(),moved:false};vel=0};
 ring.onpointermove=e=>{if(!down||e.pointerId!==down.id)return;if(!down.moved){if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<7)return;down.moved=true;touched=true;ring.setPointerCapture(e.pointerId);ring.classList.add('drag')}
  let d;const S=Math.min(SHOW,L.length);if(e.pointerType==='touch'){d=-(e.clientX-down.x)/52}else{let a=ang(e)-down.a;if(a>Math.PI)a-=TAU;if(a<-Math.PI)a+=TAU;d=-a/TAU*S}down.a=ang(e);down.x=e.clientX;const t=performance.now(),k=Math.max(8,t-down.t);down.t=t;vel=Math.max(-22,Math.min(22,vel*.6+d/k*1000*.4));pos+=d;goal=Math.round(pos);if(still()){put();show(now())}};
 const up=e=>{if(!down)return;const m=down.moved;if(performance.now()-down.t>90||still())vel=0;down=null;ring.classList.remove('drag');goal=Math.round(pos+vel*.16);if(m){ring.cut=performance.now();mark(L[mod(goal,L.length)]);if(still()){pos=goal;put();show(now())}}};ring.onpointerup=ring.onpointercancel=up;
 ring.addEventListener('click',e=>{if(performance.now()-(ring.cut||0)<80){e.preventDefault();e.stopPropagation();return}const b=e.target.closest('.mw-beads button');if(b){touched=true;to(+b.dataset.i)}},true);
 ring.onkeydown=e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();step(k)}else if(e.key==='Enter'&&e.target===ring)location.hash=mid.getAttribute('href')};
 mw.onpointerenter=()=>over=true;mw.onpointerleave=()=>{over=false;idle=performance.now()};mw.addEventListener('focusin',()=>over=true);mw.addEventListener('focusout',()=>over=false);
 mw.addEventListener('click',e=>{const g=e.target.closest('.mw-go');if(g)step(+g.dataset.d);if(e.target.closest('[data-find]')){touched=true;seek(now())}});
 root.querySelectorAll('.mw-fam [data-r]').forEach(b=>b.onclick=()=>{touched=true;if(api.clear)api.clear();family(b.dataset.r)});
 bar.querySelectorAll('.mb-fam [data-r]').forEach(b=>b.onclick=()=>{touched=true;if(api.clear)api.clear();family(b.dataset.r);seek(L[0])});
 strip.onclick=e=>{const b=e.target.closest('button');if(b){touched=true;to(+b.dataset.i,true);seek(L[+b.dataset.i])}};
 // the bar follows the list
 const spy=()=>{pend=0;if(!root.isConnected){removeEventListener('scroll',onS);return}const edge=bar.getBoundingClientRect().bottom,stuck=hero.getBoundingClientRect().bottom<edge-bar.offsetHeight+2;bar.classList.toggle('stuck',stuck);if(!stuck||performance.now()<spyOff)return;
  const lx=root.querySelector('#mml').getBoundingClientRect().left+30,hit=y=>document.elementsFromPoint(lx,y).find(x=>x.closest?.('.mmk'))?.closest('.mmk'),el=hit(edge+60)||hit(edge+110)||hit(edge+190);if(!el)return;const x=A.find(y=>y.k===el.dataset.k);if(!x)return;touched=true;let i=L.indexOf(x);if(i<0){family(x.realm,A.filter(y=>y.realm===x.realm).indexOf(x));return}if(mod(Math.round(goal),L.length)!==i)to(i,true)};
 const onS=()=>{if(!pend)pend=requestAnimationFrame(spy)};addEventListener('scroll',onS,{passive:true});for(const k of['wheel','touchstart','keydown'])root.addEventListener(k,()=>{seeks++;if(k!=='keydown')spyOff=0},{passive:true});
 new ResizeObserver(size).observe(ring);
 const api={family,only:list=>fill(list,'',0),realm:()=>realm,clear:null};family(A[0]?.realm);size();return api}
return{html,start}})();
