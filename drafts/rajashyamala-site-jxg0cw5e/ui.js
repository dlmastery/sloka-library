/* light under the finger, language switch, menu sheet, lamp comparison */
(()=>{const d=document,h=d.documentElement;
const light=e=>{const t=e.target.closest?.('.lit,.btn,.tile,.door .leaf');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')};
addEventListener('pointermove',light,{passive:true});addEventListener('pointerdown',light,{passive:true});
window.setLang=l=>{h.dataset.lang=l;h.lang=l;d.querySelectorAll('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===l))};
d.addEventListener('click',e=>{const l=e.target.closest('[data-setlang]');if(l)setLang(l.dataset.setlang);
 if(e.target.closest('[data-menu]'))d.querySelector('.sheet').showModal();
 if(e.target.closest('.sheet a,[data-close]'))d.querySelector('.sheet').close();
 const p=e.target.closest('[data-lamp]');if(p)lamp(+p.dataset.lamp)});
window.lamp=n=>{d.querySelectorAll('[data-lamp]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lamp===n));
 d.querySelectorAll('.compare tr').forEach(r=>[...r.children].forEach((c,i)=>i&&c.toggleAttribute('data-on',i===n+1)))};

/* a soft temple bell, made in the browser; sounds only on a tap */
let ac;function bell(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;
 [[523,.22],[1046,.09],[1417,.07],[2137,.03]].forEach(([f,g])=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+3.2);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+3.3)})}
d.addEventListener('click',e=>{const b=e.target.closest('[data-bell]');if(b){bell();const a=b.closest('.altar')||b;a.classList.remove('ringing');void a.offsetWidth;a.classList.add('ringing');setTimeout(()=>a.classList.remove('ringing'),2200)}
 const l=e.target.closest('[data-deepam]');if(l)l.setAttribute('aria-pressed',l.getAttribute('aria-pressed')!=='true')});
/* toran: hang one swaying strand every 40px */
const strand=i=>"url(\"data:image/svg+xml,"+encodeURIComponent(i%2?"<svg xmlns='http://www.w3.org/2000/svg' width='40' height='42'><path d='M20 3C9 13 13 27 20 40C27 27 31 13 20 3Z' fill='#168a52'/><path d='M20 8V36' stroke='#a9dc7a'/><circle cx='20' cy='5' r='5' fill='#b90f68'/></svg>":"<svg xmlns='http://www.w3.org/2000/svg' width='40' height='42'><circle cx='20' cy='10' r='9' fill='#ff8a00'/><circle cx='20' cy='10' r='5' fill='#ffc21a'/><circle cx='20' cy='25' r='6.5' fill='#ffc21a'/><circle cx='20' cy='25' r='3' fill='#ff8a00'/><circle cx='20' cy='36' r='4' fill='#fffaf0'/></svg>")+"\")";
const hang=()=>d.querySelectorAll('.toranam').forEach(t=>{t.classList.add('live-toran');t.innerHTML='';for(let i=0;i<Math.ceil(t.clientWidth/40);i++){const s=d.createElement('s');s.style.backgroundImage=strand(i);s.style.animationDelay=-(i%7)*.7+'s';t.append(s)}});
hang();addEventListener('resize',hang);
/* the flame follows the chosen tab */
const flame=()=>{const f=d.querySelector('.tabflame'),a=d.querySelector('.topbar [aria-current]');if(f&&a)f.style.transform=`translateX(${a.offsetLeft+a.offsetWidth/2-7}px)`};
addEventListener('resize',flame);d.addEventListener('click',()=>requestAnimationFrame(flame));(d.fonts?d.fonts.ready:Promise.resolve()).then(flame);
/* one door at a time wakes, slowly, while the doors are on screen */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let n=0;setInterval(()=>{const a=[...d.querySelectorAll('.door')].filter(x=>{const r=x.getBoundingClientRect();return r.height&&r.top>0&&r.bottom<innerHeight});d.querySelectorAll('.door.awake').forEach(x=>x.classList.remove('awake'));if(a.length)a[n++%a.length].classList.add('awake')},3200)}
/* today's god, by weekday */
const G=[['surya','సూర్యుడు','Surya'],['shiva','శివుడు','Shiva'],['hanuman','హనుమంతుడు','Hanuman'],['ganesha','గణపతి','Ganesha'],['dakshinamurthy','గురు దక్షిణామూర్తి','Dakshinamurthy'],['lakshmi','లక్ష్మీదేవి','Lakshmi'],['shani','శనీశ్వరుడు','Shani']][new Date().getDay()];
const im=d.querySelector('[data-today-img]');if(im){im.src='img/art-'+G[0]+'.jpg';im.alt=G[2];d.querySelector('[data-today-name]').innerHTML=`<span class="te">${G[1]}</span><span class="en">${G[2]}</span>`}
})();
