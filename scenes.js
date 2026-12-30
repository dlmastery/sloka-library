// Story and scene paintings: one on a page, only where the subject truly matches. They are extra pictures; the deity pictures in pics/ stay as they are.
window.SCENE=(()=>{
// key: [Telugu title, English title, Telugu line, English line]
const P={
'narasimha':['నరసింహస్వామి, ప్రహ్లాదుడు','Narasimha and Prahlada','స్తంభం నుండి వచ్చిన స్వామి, ఎదుట చేతులు జోడించిన బాల భక్తుడు ప్రహ్లాదుడు.','The Lord has come out of the pillar, and the child Prahlada stands before him with folded hands.'],
'radha-krishna':['వెన్నెలలో రాధాకృష్ణులు','Radha and Krishna by moonlight','పున్నమి రాత్రి కృష్ణుని వేణుగానం, పక్కన రాధ.','Krishna plays the flute on a full moon night, with Radha beside him.'],
'butter-krishna':['వెన్నదొంగ కృష్ణుడు','Krishna, the butter thief','స్నేహితుల భుజాలపై నిలబడి ఉట్టిలోని వెన్న అందుకుంటున్న బాలకృష్ణుడు.','The child Krishna stands on his friends\u2019 shoulders to reach the butter pot.'],
'rama-forest':['సీతారాములు, హనుమంతుడు','Rama, Sita and Hanuman','సీతారాముల సన్నిధిలో, రాముని పాదాల వద్ద హనుమంతుడు.','Hanuman at the feet of Rama, in the company of Sita and Rama.'],
'rama-home':['ఇంటికి విచ్చేసిన సీతారాములు','Rama and Sita visit a home','దీపాలు, ముగ్గు, తోరణంతో సీతారాములకు స్వాగతం.','A family welcomes Rama and Sita with lamps, a muggu and a garland on the door.'],
'churning':['క్షీరసాగర మథనం','The churning of the ocean','కూర్మావతారం మందర పర్వతాన్ని మోయగా, సముద్రం నుండి లక్ష్మీదేవి ఆవిర్భవించింది.','Vishnu as the tortoise Kurma bears the mountain, and Lakshmi rises from the ocean.'],
'shiva-dance':['కైలాసంపై శివపార్వతుల నృత్యం','Shiva and Parvati dance on Kailasa','సంధ్యవేళ శివుని నాట్యం, డమరుకం, త్రిశూలం, తోడుగా పార్వతి, గణాల సందడి.','Shiva dances at dusk with drum and trident, while Parvati and the ganas join him.'],
'ratha-saptami':['రథసప్తమి: సూర్యరథంపై శ్రీనివాసుడు','Ratha Saptami: the Lord on the sun chariot','ఏడు గుర్రాల సూర్యప్రభ వాహనంపై వేంకటేశ్వరస్వామి.','Venkateswara rides the sun chariot drawn by seven horses.'],
'temple-hill':['కొండపై కోవెల','The temple on the hill','మెట్ల దారి మెల్లగా కోవెలకు తీసుకువెళుతుంది.','A path of steps leads gently up to the temple.'],
'darshan':['దర్శనం','Darshan','తెరిచిన ఆలయ ద్వారాల నుండి వెలుగు.','Light pours from the open temple doors.'],
'devotion':['భజన','Devotion in song','మండపంలో తంబురా, తాళాలు, తాళపత్రాలు, దీపం.','A tambura, cymbals, palm leaf books and a lamp in a temple hall.'],
'festival':['రథోత్సవం','The temple chariot','అలంకరించిన తేరు వీధిలో సాగుతుంది.','The decorated chariot moves through the street.'],
'liberation':['మోక్ష ద్వారం','The gate of liberation','హంసలు దివ్య గోపురం వైపు ఎగురుతున్నాయి.','Swans fly towards a gopuram in the sky.'],
'lila':['కృష్ణ లీల','Krishna\u2019s play','యమునా తీరంలో వెన్న కుండలు, వేణువు, నెమలి పింఛం.','Butter pots, a flute and a peacock feather by the river.'],
'names':['శంఖం, చక్రం, పద్మం','Conch, discus and lotus','విష్ణువు దివ్య చిహ్నాలు.','The signs of Vishnu.'],
'plea':['మూసిన తలుపు ముందు దీపం','A lamp before a closed door','తలుపు తెరవమని భక్తుని విన్నపం.','The devotee waits and asks for the door to open.'],
'praise':['పుష్ప వృష్టి','A shower of flowers','బంగారు గోపురంపై పూల వాన.','Petals rain upon a golden gopuram.'],
'boat':['సంసార సాగరం','The ocean of life','అలల మధ్య నావ, దూరాన ఒడ్డున దీపం.','A boat among the waves, and a lamp on the far shore.'],
'surrender':['శరణాగతి','Surrender','దోసిలిలో పద్మాన్ని సమర్పించడం.','A lotus offered in two cupped hands.'],
'monkey':['మనసు అనే కోతి','The mind, a restless monkey','కొమ్మ నుండి కొమ్మకు దూకే మనసును భగవంతుని వైపు తిప్పాలి.','The mind leaps from branch to branch, and must be turned towards God.'],
'mother':['అమ్మవారి సన్నిధి','Before the Mother','దీపం, కుంకుమ, పద్మం, అందెలు.','A lamp, kumkuma, a lotus and anklets.']};
const A=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const img=(k,lazy=true)=>{const x=P[k],wide=k==='temple-hill';return `<img src="scenes/${k}.webp" width="${wide?1280:720}" height="${wide?720:960}"${lazy?' loading="lazy"':''} decoding="async" alt="${A(`${x[1]} (painting). ${x[0]} (చిత్రం)`)}">`};
const two=(t,e)=>`<span class="tl" lang="te">${t}</span><span class="el">${e}</span>`;
const words=k=>{const x=P[k];return `<h2>${two(x[0],x[1])}</h2><p>${two(x[2],x[3])}</p><small>${two('చిత్రం','Painting')}</small>`};
const figure=k=>`<figure class="scn${k==='temple-hill'?' wide':''}" data-scene="${k}">${img(k)}<figcaption>${words(k)}</figcaption></figure>`;
// ---- which prayer gets which scene: first the prayer itself, then its god
const PRAYER=[[/^apaduddharana/,'plea'],[/^(shivaparadha_kshamapana|kshama_prarthana|n07_aparadha)/,'boat'],[/venkatesha_(prapatti|karavalamba)/,'surrender'],[/^bhaja_govindam/,'monkey'],[/^akrurakrta_dashavatara/,'churning'],[/pradosha|pradosa|^shiva_tandava/,'shiva-dance'],[/ratha_saptami/,'ratha-saptami'],[/^sita_rama_stotram/,'rama-home'],[/^madhurashtakam/,'lila']];
const GOD={narasimha:'narasimha',radha:'radha-krishna',krishna2:'radha-krishna',balakrishna:'butter-krishna',rama:'rama-forest',rama2:'rama-forest',hanuman:'rama-forest',hanuman2:'rama-forest',kurma:'churning',nataraja:'shiva-dance'};
const forPrayer=v=>{if(!v?.id)return;const b=(v.n?v.id:v.id.replace(/-[sv]$/,'')).replace(/^(hymn|names)-/,'');return (PRAYER.find(r=>r[0].test(b))||[])[1]||GOD[v.i]};
// a painted leaf in the book: after its second spread, so the pages the reader is sent to keep their places
function book(v,S,spread){const k=forPrayer(v);if(!k||S.length<3||v.i==='x')return S;const tab=(S[1].match(/data-tab="([^"]+)"/)||[])[1]||'open';return [...S.slice(0,2),spread(tab,img(k),`<div class="tpage scnp">${words(k)}</div>`,{lc:'plate'}),...S.slice(2)]}
// ---- a slide show of the gods in place of the painted doors (user, 30 Dec 2026): each picture opens the page of that god
const NAMES='Names of the gods',KW={[NAMES]:['నామావళి','Namavali'],Slokas:['శ్లోకాలు','Slokas','sloka','ఈ దేవుని శ్లోకాలు'],Hymns:['స్తోత్రాలు','Hymns','hymn','ఈ దేవుని స్తోత్రాలు'],Haratis:['హారతులు','Haratis','harati','ఈ దేవుని హారతులు'],Kavachams:['కవచాలు','Kavachams','kavacham','ఈ దేవుని కవచాలు']};
function godShow(sel,set,lib){const at=document.querySelector(sel);if(!at||document.querySelector('#main .gshow')||!window.SITE)return;const{seatAll,PRAYERS,dt,esc,both}=SITE;
 const Q=seatAll(set?PRAYERS.filter(p=>p.x.set===set):PRAYERS).map(t=>t.g.flatMap(g=>g.gods).filter(g=>!dt(g.k).x&&g.k!=='peace')),G=[];while(Q.some(q=>q.length))Q.forEach(q=>q.length&&G.push(q.shift()));if(G.length<2)return;      // one family after another, so that neighbours differ
 const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,PLAY='M8 5l11 7-11 7z',STOP='M8 5v14M16 5v14';
 at.insertAdjacentHTML('afterend',`<section class="scn gshow" data-scene="darshan" aria-roledescription="carousel" aria-label="Pictures of the gods"><a class="gsp"></a><div class="gst"><p class="gsk"><span class="tl" lang="te">${lib?'గ్రంథాలయం':KW[set]?.[0]||'దర్శనం'}</span><span class="el">${lib?'Library':KW[set]?.[1]||'Darshan'}</span></p><h2></h2><p class="gsn"></p><a class="btn gso"></a><div class="gsc"><button class="gsb" aria-label="Previous god">${ic('M15 5l-7 7 7 7')}</button><button class="gsb" aria-label="Pause"></button><button class="gsb" aria-label="Next god">${ic('M9 5l7 7-7 7')}</button><span class="gsi"></span></div></div></section>`);
 const el=at.nextElementSibling,$1=q=>el.querySelector(q),box=$1('.gsp'),go=$1('.gso'),[pv,pp,nx]=el.querySelectorAll('.gsb');let i=0,on=typeof FX==='undefined'||FX.on(),hold=false,seen=true,t=0,turn=0;
 const src=g=>`pics/${g.k}.jpg`,show=(n,by)=>{i=(n+G.length)%G.length;const g=G[i],best=set===NAMES&&(g.L.find(p=>p.x.n===108)||[...g.L].sort((a,b)=>(b.x.n||0)-(a.x.n||0))[0]),h=best?'#/watch/'+encodeURIComponent(best.x.id):(lib?'#/books/':'#/deity/')+encodeURIComponent(g.en),my=++turn,im=new Image();im.alt=g.en;im.style.objectPosition=`50% ${dt(g.k).f}%`;im.src=src(g);
  const put=()=>{if(my!==turn||!el.isConnected)return;box.querySelectorAll('img').forEach(o=>{o.classList.remove('on');setTimeout(()=>o.remove(),1100)});box.append(im);im.offsetWidth;im.classList.add('on');box.href=go.href=h;box.setAttribute('aria-label',best?`Hear the names of ${g.en}`:`Open the page of ${g.en}`);$1('h2').innerHTML=`<span class="tl" lang="te">${esc(g.te)}</span><span class="el">${esc(g.en)}</span>`;$1('.gsn').textContent=best?best.x.t:KW[set]?`${g.L.length} ${KW[set][2]}${g.L.length===1?'':'s'}`:lib?`${g.L.length} ${g.L.length===1?'book':'books'}`:both(g.L);go.innerHTML=`<span class="tl" lang="te">${best?'నామాలు వినండి':KW[set]?.[3]||(lib?'ఈ దేవుని పుస్తకాలు':'ఈ దేవుని పేజీ తెరవండి')}</span><span class="el">${best?'Hear the names':KW[set]?`See the ${KW[set][2]}s`:lib?'See the books':'Open this page'}</span>`;$1('.gsi').textContent=`${i+1} / ${G.length}`;new Image().src=src(G[(i+1)%G.length])};im.decode?im.decode().then(put,put):im.onload=put;wait()};
 const wait=()=>{clearTimeout(t);if(!el.isConnected)return;t=setTimeout(()=>{if(!el.isConnected)return;on&&!hold&&seen&&!document.hidden?show(i+1):wait()},4500)},mark=()=>{pp.innerHTML=ic(on?STOP:PLAY);pp.setAttribute('aria-label',on?'Pause':'Play')};
 [box,go].forEach(a=>a.addEventListener('click',()=>{if(set&&set!==NAMES)try{sessionStorage.setItem('gkind',set)}catch{}}));pv.onclick=()=>show(i-1);nx.onclick=()=>show(i+1);pp.onclick=()=>{on=!on;mark();if(on)show(i+1)};box.onpointerenter=()=>hold=true;box.onpointerleave=()=>hold=false;el.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hold=true});el.addEventListener('focusout',()=>hold=false);
 el.tabIndex=-1;el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});let x0=null;box.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-(x0??0);if(x0!==null&&Math.abs(d)>45){e.preventDefault();show(i+(d<0?1:-1))}x0=null;hold=false});
 new IntersectionObserver(E=>seen=E[E.length-1].isIntersecting).observe(el);mark();show(0)}
// ---- pages
const DEITY={narasimha:'narasimha',radha:'radha-krishna',krishna2:'radha-krishna',balakrishna:'butter-krishna',rama:'rama-forest',hanuman:'rama-forest',sita:'rama-home',kurma:'churning',lakshmi:'churning',nataraja:'shiva-dance',shivaparvati:'shiva-dance',shiva:'shiva-dance',surya:'ratha-saptami',venkateswara:'ratha-saptami',vishnu:'names',krishna:'lila',lalita:'mother'};
const FEST={mukkoti:'liberation',rathasaptami:'ratha-saptami',shivaratri:'shiva-dance',holi:'radha-krishna',ramanavami:'rama-home',hanumanjayanti:'rama-forest',narasimhajayanti:'narasimha',gurupurnima:'devotion',varalakshmi:'mother',janmashtami:'butter-krishna',navaratri:'mother',deepavali:'churning',karthika:'shiva-dance'};
const SET={'Slokas':'devotion','Hymns':'liberation','Names of the gods':'praise','Daily prayers':'darshan'};
function put(k,sel,where='afterend'){const e=document.querySelector(sel);if(k&&e&&!document.querySelector(`#main [data-scene="${k}"]`))e.insertAdjacentHTML(where,figure(k))}
function page(a,b){
 if(!a)return put('temple-hill','#main .mission','beforebegin');
 if(a==='deity'||a==='books'&&b){const k=Object.keys(DEITY).find(k=>typeof DEITIES!=='undefined'&&DEITIES[k]?.en===b);return put(DEITY[k],'#main #solo')}
 if(a==='festivals')return b?put(FEST[b],'#main .fone'):put('festival','#main .fhero');
 if(a==='set')return KW[b]?godShow('#main .top',b):SET[b]==='darshan'?godShow('#main .top'):put(SET[b],'#main .top');
 if(a==='deities'||a==='all'||a==='shorts')return godShow('#main .top');
 if(a==='books')return godShow('#main #libh','',1);
 if(a==='about')return put('surrender','#main #abt');
 // quiet and empty states
 const h=document.querySelector('#main .empty h2')?.textContent||'';
 if(a==='saved')return put('surrender','#main .empty');
 if(a==='search')return put('monkey','#main .empty');
 if(/not here/.test(h))return put('plea','#main .empty')}
return{page,book,figure,forPrayer,P}})();
