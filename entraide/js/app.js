/* ================= DATA ================= */
const I=p=>`<svg class="i" viewBox="0 0 24 24">${p}</svg>`;
const IC={back:'<path d="M15 5l-7 7 7 7"/>',aback:'<path d="M20 12H4M10 6l-6 6 6 6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',phone:'<path d="M6.5 3.5h3l1.5 4-2 1.3a10.5 10.5 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.5 5.6a2 2 0 0 1 2-2.1z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',list:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h2M3 9h15a3 3 0 0 0-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',check:'<path d="M5 12l5 5L19 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',cam:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-3h4l1.5 3"/>',chev:'<path d="M9 5l7 7-7 7"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',nav:'<path d="M12 3l7 18-7-4-7 4z"/>',flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',turn:'<path d="M5 20V11a4 4 0 0 1 4-4h10M15 3l4 4-4 4"/>',euro:'<path d="M17 6.5A6.5 6.5 0 0 0 7 12a6.5 6.5 0 0 0 10 5.5M4 10h9M4 14h8"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',heart:'<path d="M12 20s-8-4.7-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.3 12 20 12 20z"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.6-.6-2.1z"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',gift:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',send:'<path d="M12 19V5M5 12l7-7 7 7"/>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
const ico=(k,c='')=>I(IC[k]).replace('class="i"','class="i '+c+'"');
const STAR=(on)=>`<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="${on?'#000':'#e2e2e2'}"/></svg>`;
const CATS=[['brico','Bricolage'],['dem','Déménagement'],['jar','Jardinage'],['menage','Ménage'],['course','Courses'],['info','Informatique']];
const CN=k=>CATS.find(c=>c[0]===k)[1];
const C3=k=>`img/c_${k}.jpg`;
const CPH={brico:'img/etageres.jpg',dem:'img/cartons.jpg',jar:'img/jardin.jpg',menage:'img/cartons.jpg',course:'img/cartons.jpg',info:'img/etageres.jpg'};
const FDESC={brico:'Jusqu\'à 1 h 30 · petit matériel inclus',dem:'2 aidants · 2 h · sans véhicule',jar:'Tonte et taille · jusqu\'à 2 h',menage:'2 h · produits inclus',course:'Jusqu\'à 30 articles',info:'Installation ou dépannage · 1 h'};
const ETA={brico:4,dem:9,jar:7,menage:6,course:5,info:8};
const HELP=[{id:'k',n:'Karim B.',img:'img/karim.jpg',km:'0,8',r:'4,92',m:248,rad:5,sk:'Bricolage · montage',eq:'Perceuse, niveau laser, échelle'},{id:'l',n:'Lina D.',img:'img/lina.jpg',km:'1,4',r:'4,88',m:131,rad:8,sk:'Bricolage · ménage',eq:'Visseuse, kit ménage'},{id:'y',n:'Yanis T.',img:'img/yanis.jpg',km:'2,1',r:'4,85',m:96,rad:10,sk:'Déménagement · bricolage',eq:'Diable, sangles'}];

/* Catalogue : catégorie > rubrique > prestation. Prix = forfait catégorie (admin) x coefficient. */
const P=[
['b1','brico','Fixation murale','Fixer des étagères','Jusqu\'à 4 étagères, chevilles incluses',1,'1 h',1,'étagère mur perceuse'],
['b2','brico','Fixation murale','Accrocher une TV au mur','Support fourni par vous, câbles cachés',1.3,'1 h 30',1,'télé écran support'],
['b3','brico','Fixation murale','Poser des tableaux ou miroirs','Jusqu\'à 6 éléments',.7,'45 min',1,'cadre miroir'],
['b4','brico','Montage de meubles','Monter un meuble en kit','Armoire, lit, bureau, commode',1.2,'1 h 30',1,'ikea armoire lit bureau'],
['b5','brico','Montage de meubles','Monter une cuisine ou un dressing','Sur devis, prix proposé par vous',0,'',2,'cuisine dressing'],
['b6','brico','Petites réparations','Changer un robinet','Robinet fourni par vous',1,'1 h',1,'plomberie fuite'],
['b7','brico','Petites réparations','Remplacer une prise ou un luminaire','Courant coupé par l\'aidant',.9,'45 min',1,'électricité lampe'],
['b8','brico','Petites réparations','Réparer une porte ou un placard','Charnières, poignées, réglages',.8,'45 min',1,'porte charnière'],
['d1','dem','Porter','Porter un meuble lourd','Canapé, frigo, machine à laver',.6,'1 h',2,'canapé frigo escalier'],
['d2','dem','Porter','Aide au déménagement','2 aidants, sans véhicule',1,'2 h',2,'cartons camion'],
['d3','dem','Emballer','Emballer et faire les cartons','Cartons fournis par vous',.7,'2 h',1,'cartons'],
['d4','dem','Évacuer','Descendre des encombrants','Jusqu\'au trottoir ou à la cave',.5,'1 h',2,'déchets cave'],
['j1','jar','Entretien','Tondre la pelouse','Jusqu\'à 300 m²',1,'1 h 30',1,'gazon herbe'],
['j2','jar','Entretien','Tailler une haie','Jusqu\'à 15 m',1.3,'2 h',1,'haie taille'],
['j3','jar','Entretien','Désherber et nettoyer','Massifs, allées',.9,'1 h 30',1,'mauvaises herbes'],
['j4','jar','Balcon','Planter et rempoter','Plantes fournies par vous',.7,'1 h',1,'plantes pots'],
['m1','menage','Logement','Ménage complet','Jusqu\'à 60 m², produits inclus',1,'2 h',1,'nettoyage appartement'],
['m2','menage','Logement','Ménage fin de bail','État des lieux, sur devis',0,'',1,'état des lieux'],
['m3','menage','Ciblé','Nettoyer les vitres','Jusqu\'à 10 fenêtres',.7,'1 h',1,'fenêtres vitres'],
['m4','menage','Ciblé','Repassage','Jusqu\'à 2 paniers',.6,'1 h 30',1,'linge'],
['c1','course','Courses','Faire mes courses','Jusqu\'à 30 articles, livrés chez vous',1,'1 h',1,'supermarché'],
['c2','course','Courses','Pharmacie ou colis à récupérer','Retrait et livraison',.8,'45 min',1,'colis poste'],
['i1','info','Installation','Installer box et Wi-Fi','Box, répéteur, imprimante',1,'1 h',1,'internet wifi box'],
['i2','info','Dépannage','Dépanner un ordinateur','Lenteur, virus, mises à jour',1.2,'1 h',1,'pc mac lent'],
['i3','info','Accompagnement','Prendre en main un téléphone','Pour un proche, à domicile',.8,'1 h',1,'smartphone senior'],
].map(x=>({id:x[0],cat:x[1],g:x[2],n:x[3],d:x[4],k:x[5],du:x[6],nb:x[7],kw:x[8]}));
const PP=id=>P.find(p=>p.id===id)||P[0];
const PX=p=>p.k?Math.round(S.cfg.forf[p.cat]*p.k):0;
const DESC={b1:'Fixer 3 étagères au mur du salon, chevilles fournies.',b2:'TV 55 pouces, mur en placo, support déjà acheté.',b4:'Armoire 2 portes en kit, notice fournie.',d1:'Canapé 3 places à monter au 3e étage, sans ascenseur.',m1:'Appartement de 50 m², 2 chambres.',j1:'Jardin d\'environ 200 m², tondeuse sur place.'};
const DAYS=[['Aujourd\'hui','20 déc.'],['Demain','21 déc.'],['Mar.','22 déc.'],['Mer.','23 déc.'],['Jeu.','24 déc.'],['Sam.','26 déc.'],['Dim.','27 déc.']];
const SLOTS=['08:00 – 10:00','10:00 – 12:00','12:00 – 14:00','14:00 – 16:00','16:00 – 18:00','18:00 – 20:00'];
const PLAN=()=>S.draft.when==='plan';
const WHENT=(short)=>PLAN()?(S.draft.day<2?DAYS[S.draft.day][0]:DAYS[S.draft.day][0]+' '+DAYS[S.draft.day][1])+(short?' · '+SLOTS[S.draft.slot].slice(0,5):' · '+SLOTS[S.draft.slot]):'Maintenant';
const NORM=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const POP=['b1','b4','d1','m1','j1'];
const POS=[[64,38],[26,30],[76,70]];

const fresh=()=>({inApp:false,stack:[],onb:0,role:'dem',name:'Sarah',last:'Martin',mail:'sarah.martin@email.fr',tel:'6 12 34 56 78',otp:['','','',''],
 draft:{when:'now',day:1,slot:3,pid:'b1',cat:'brico',pm:'forfait',price:40,other:false,desc:'Fixer 3 étagères au mur du salon, chevilles fournies.',addr:'12 rue des Lilas, Lyon 3e',vid:true,ph:[0]},
 cfg:{com:15,delay:30,tries:3,radius:5,forf:{brico:45,dem:90,jar:35,menage:40,course:15,info:30}},
 attempts:[],cur:null,prop:0,phase:0,left:30,t0:0,eta:6,ms:'route',wt:0,stars:5,cmp:['Ponctuel','Soigné'],tip:2,
 reqs:[{id:1,t:'Monter une armoire',cat:'brico',price:45,h:'k',st:'done',d:'Hier · 16:20',rate:5,tip:2},{id:2,t:'Tondre la pelouse',cat:'jar',price:35,h:'y',st:'done',d:'12 déc. · 10:05',rate:5,tip:0},{id:3,t:'Porter un canapé',cat:'dem',price:90,h:'y',st:'done',d:'2 déc. · 14:30',rate:4,tip:5}],
 rid:null,threads:{k:[['h','Bonjour Sarah ! Merci encore pour l\'armoire, n\'hésitez pas si besoin.']],cl:[['h','Bonjour, je suis au 3e étage, interphone Roche.']]},th:'k',unread:1,typing:0,
 online:false,radius:5,skills:['Bricolage','Montage de meubles','Déménagement'],gains:186.4,week:[42,0,68.5,34,0,76.9,0],hist:[['Monter une armoire','Hier',38.25,'brico'],['Tondre la pelouse','12 déc.',29.75,'jar'],['Porter un canapé','2 déc.',76.5,'dem']],
 dstep:'',code:'',codeErr:false,crate:5,doff:0});
let S=fresh();
const tp=()=>S.stack[S.stack.length-1];
const PRICE=()=>S.draft.pm==='forfait'?PX(PP(S.draft.pid)):(S.draft.price||0);
const NET=p=>Math.round(p*(100-S.cfg.com))/100;
const curH=()=>HELP.find(h=>h.id===(S.cur&&S.cur.h))||HELP[0];

/* ================= NAV ================= */
function go(s){S.stack.push(s);render()}
function back(){const b=document.querySelector('#ov .bsheet');if(b){dropSheet(b);return}if(S.stack.length>1){S.stack.pop();render()}else goHome()}
function reset(s){S.stack=[s];render()}
function goHome(){S.inApp=false;closeOv();render()}
function openApp(){S.inApp=true;if(!S.stack.length)S.stack=['splash'];render()}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2000)}
const ov=h=>$('#ov').innerHTML=h,closeOv=()=>$('#ov').innerHTML='';
const sp=()=>`<div style="height:${dev.sb}px;flex:none"></div>`;
const bsp=(x=8)=>`<div style="height:${dev.bot+x}px;flex:none"></div>`;
function nav(title,o={}){return `<div class="nav">${o.back===false?'<span style="width:44px"></span>':`<button class="ibtn" data-act="back" aria-label="Retour">${ico(os==='ios'?(o.x?'close':'back'):'aback')}</button>`}<b>${title||''}</b>${o.right||''}</div>`}
const TABS={dem:[['home','Accueil','home'],['services','Services','grid'],['activity','Activité','list'],['account','Compte','user']],aid:[['dhome','Accueil','home'],['dgains','Gains','wallet'],['msgs','Messages','chat'],['account','Compte','user']]};
const tabbar=on=>`<div class="tabbar" style="padding-bottom:${dev.bot+(os==='and'?4:0)}px">${TABS[S.role].map(([k,l,i])=>`<button class="${k===on?'on':''}" data-tab="${k}">${ico(i)}${l}${k==='msgs'&&S.unread?`<span class="bdg">${S.unread}</span>`:''}</button>`).join('')}</div>`;
const avatar=(h,sz=44)=>`<img class="av" src="${h.img}" style="width:${sz}px;height:${sz}px" alt="">`;
function mapL(inner,mapH){return `<div class="map" style="${mapH?'bottom:auto;height:'+mapH+'px':''}"><img class="bg" src="img/map2.jpg" alt="">${inner||''}</div>`}
const helpPins=(act=-1)=>HELP.map((x,i)=>`<img class="hp ${i===act||act===-2?'':'dim'}" src="${x.img}" style="left:${POS[i][0]}%;top:${POS[i][1]}%" alt="">`).join('');
const route=(d)=>`<svg class="rt" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
const R1='M44 62 L44 50 L58 50 L58 40 L64 38';

/* ================= SCREENS ================= */
const V={};
V.splash=()=>{later(()=>{if(tp()==='splash')reset('onb')},1400);return{light:1,h:`<div class="splash"><div class="w">entraide<i>.</i></div></div>`}};
const ONB=[['img/o1.jpg','Un voisin qualifié chez vous en quelques minutes','Bricolage, déménagement, jardin, ménage. Décrivez, payez, c\'est réglé.'],['img/o2.jpg','Un prix clair avant de commander','Forfait par service ou votre propre prix. Aucune surprise.'],['img/o3.jpg','Payé seulement quand c\'est fait','Votre paiement reste bloqué. L\'aidant est payé avec votre code de fin.']];
V.onb=()=>{const o=ONB[S.onb];return{light:1,h:`<div class="hero"><img src="${o[0]}" alt=""><div class="wm" style="top:${dev.sb+6}px">entraide<i>.</i></div></div>
 <div class="px" style="padding-top:20px;display:flex;flex-direction:column;gap:12px;flex:none"><div class="dots">${ONB.map((_,i)=>`<i class="${i===S.onb?'on':''}"></i>`).join('')}</div><h1 class="h1">${o[1]}</h1><p class="m" style="margin:0;font-size:15.5px">${o[2]}</p>
 <div class="sp"></div><button class="btn" data-act="onbNext">${S.onb<2?'Continuer':'Commencer'}</button></div>${bsp(14)}`}};
V.phone=()=>({h:sp()+nav('')+`<div class="bd px"><h1 class="h1">Entrez votre numéro de mobile</h1><div class="sp2"></div>
 <div class="phone"><span class="cc"><svg width="22" height="15" viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/></svg>+33</span><label class="fld" style="flex:1"><span>Mobile</span><input id="f_tel" type="tel" inputmode="tel" value="${esc(S.tel)}"></label></div>
 <p class="m sm">Nous vous enverrons un code par SMS pour vérifier votre numéro.</p><div class="sp"></div><button class="btn" data-act="sendCode">Continuer</button>
 <div class="sp"></div><div style="display:flex;align-items:center;gap:10px" class="m sm"><span style="flex:1;height:1px;background:#e8e8e8"></span>ou<span style="flex:1;height:1px;background:#e8e8e8"></span></div><div class="sp"></div>
 <button class="btn sec" data-act="sendCode">${os==='ios'?'Continuer avec Apple':'Continuer avec Google'}</button><div class="sp"></div><button class="btn sec" data-act="sendCode">Continuer avec un e-mail</button>
 <p class="m xs" style="margin-top:18px">En continuant, vous acceptez les conditions d'utilisation et la politique de confidentialité d'Entraide.</p></div>`});
V.otp=()=>{const full=S.otp.every(x=>x);return{h:sp()+nav('')+`<div class="bd px"><h1 class="h1">Saisissez le code à 4 chiffres envoyé au +33 ${esc(S.tel)}</h1><div class="sp2"></div>
 <div class="otp">${S.otp.map((v,i)=>`<input id="o${i}" inputmode="numeric" maxlength="1" value="${v}" data-otp="${i}" aria-label="Chiffre ${i+1}">`).join('')}</div>
 <div class="sp"></div><button class="chips" style="border:0;background:none;padding:0" data-act="otpFill"><span class="tag" style="padding:8px 12px;font-size:13px">Code reçu par SMS : 2580 · Remplir</span></button>
 <div class="sp2"></div><button class="btn" data-act="otpOk" ${full?'':'disabled'}>Vérifier</button><button class="lk" data-act="otpResend">Je n'ai pas reçu de code</button></div>`}};
V.profile=()=>({h:sp()+nav('')+`<div class="bd px"><h1 class="h1">Comment vous appelez-vous ?</h1><div class="sp2"></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="fld"><span>Prénom</span><input id="f_name" value="${esc(S.name)}"></label><label class="fld"><span>Nom</span><input id="f_last" value="${esc(S.last)}"></label></div><div class="sp"></div>
 <label class="fld"><span>E-mail</span><input id="f_mail" type="email" value="${esc(S.mail)}"></label><div class="sp2"></div><button class="btn" data-go="role">Continuer</button></div>`});
V.role=()=>({h:sp()+nav('')+`<div class="bd px"><h1 class="h1">Comment voulez-vous utiliser Entraide ?</h1><div class="sp2"></div>
 <button class="role ${S.role==='dem'?'sel':''}" data-role="dem"><img src="img/o2.jpg" alt=""><span><b style="font-size:17px">J'ai besoin d'aide</b><br><span class="m sm">Je publie une demande, je paie à la fin</span></span></button><div class="sp"></div>
 <button class="role ${S.role==='aid'?'sel':''}" data-role="aid"><img src="img/o1.jpg" alt=""><span><b style="font-size:17px">Je veux aider</b><br><span class="m sm">Je reçois des missions près de chez moi</span></span></button>
 <div class="sp2"></div><button class="btn" data-go="loc">Continuer</button><p class="m xs">Vous pourrez passer d'un mode à l'autre depuis votre compte.</p></div>`});
V.loc=()=>{later(()=>{if(tp()!=='loc')return;ov(os==='ios'?`<div class="scrim c"><div class="alert"><div><b>Autoriser « Entraide » à utiliser votre position ?</b><p>Votre position permet de trouver les aidants les plus proches.</p></div><button data-act="locOk">Autoriser une fois</button><button class="b" data-act="locOk">Autoriser lorsque l'app est active</button><button data-act="locOk">Ne pas autoriser</button></div></div>`:`<div class="scrim c"><div class="mdlg"><b>Autoriser Entraide à accéder à la position de cet appareil ?</b><p>Votre position permet de trouver les aidants les plus proches.</p><div class="ac"><button data-act="locOk">Lorsque vous utilisez l'appli</button><button data-act="locOk">Uniquement cette fois-ci</button><button data-act="locOk">Ne pas autoriser</button></div></div></div>`)},450);
 return{h:mapL(`<div class="me" style="left:50%;top:46%"></div>`)+`<div class="sheet"><div class="hdl"></div><div class="bd" style="padding-bottom:${dev.bot+14}px"><h2 class="h2">Activez la localisation</h2><p class="m">Pour vous mettre en relation avec les aidants disponibles autour de vous.</p><button class="btn" data-act="locAsk">Continuer</button></div></div>`}};

/* ---- demandeur ---- */
V.home=()=>({tab:'home',h:mapL(`<div class="me" style="left:47%;top:52%"></div>${helpPins(-2)}`,Math.round(dev.h*.42))+
 `<button class="fab" style="top:${dev.sb+6}px;left:14px" data-tab="account" aria-label="Compte">${ico('menu')}</button>
 <div class="sheet" style="top:${Math.round(dev.h*.38)}px;max-height:none;border-radius:16px 16px 0 0"><div class="hdl"></div><div class="bd" style="display:flex;flex-direction:column;gap:14px;padding-top:4px">
 <button class="where" data-go="find">${ico('search')}<span>De quoi avez-vous besoin ?</span><em>${ico('clock')}Maintenant</em></button>
 <div style="display:flex;justify-content:space-between;align-items:baseline"><h3 class="h3">Suggestions</h3><button class="lk" style="padding:0;min-height:0" data-tab="services">Tout voir</button></div>
 <div class="tiles">${CATS.slice(0,4).map(c=>`<button class="tile" data-newcat="${c[0]}"><img src="${C3(c[0])}" alt="">${c[1]==='Déménagement'?'Déménag.':c[1]}${c[0]==='brico'?'<span class="pr">Promo</span>':''}</button>`).join('')}</div>
 <div>${[['12 rue des Lilas','Lyon 3e · Domicile','home'],['Atelier Sarah','45 cours Gambetta, Lyon 7e','pin']].map(r=>`<button class="row" data-go="find"><span class="ic">${ico(r[2])}</span><span class="k"><span class="t">${r[0]}</span><small>${r[1]}</small></span></button>`).join('')}</div>
 ${S.cur&&S.reqs.find(r=>r.id===S.cur.id&&r.st==='on')?`<button class="bnr" data-act="openCur"><span style="flex:1"><b>${S.cur.plan&&!S.cur.started?'Mission programmée':'Mission en cours'}</b><span>${S.cur.plan&&!S.cur.started?S.cur.when+(S.cur.h?' · '+curH().n:''):S.cur.h?curH().n+(S.ms==='route'?' arrive dans '+S.eta+' min':' est sur place'):'Recherche d\'un aidant…'}</span></span>${ico('chev')}</button>`:
 `<button class="bnr" data-act="swap"><span style="flex:1"><b>Gagnez de l'argent en aidant</b><span>Devenez aidant et choisissez vos missions autour de vous.</span></span><img src="img/aidant.jpg" alt=""></button>`}
 <div style="height:6px"></div></div>${tabbar('home')}</div>`});
V.services=()=>({tab:'services',h:sp()+`<div class="bd px"><div class="sp"></div><h1 class="h1">Services</h1><div class="sp"></div><button class="where" style="background:var(--l2)" data-go="find">${ico('search')}<span>Rechercher parmi ${P.length} prestations</span></button><div class="sp2"></div><h3 class="h3">Catégories</h3><div class="sp"></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${CATS.map(c=>`<button class="tile" style="padding:14px 8px;justify-items:start;text-align:left" data-newcat="${c[0]}"><img src="${C3(c[0])}" style="width:100%;height:84px" alt=""><span style="font-size:15px">${c[1]}</span><span class="m xs" style="font-weight:500">${P.filter(p=>p.cat===c[0]).length} prestations · dès ${Math.min(...P.filter(p=>p.cat===c[0]&&p.k).map(PX))} €</span></button>`).join('')}</div>
 <div class="sp2"></div><div class="gcard" style="display:flex;gap:12px;align-items:center"><span class="ic" style="background:#fff">${ico('lock')}</span><span class="sm"><b>Paiement protégé</b><br><span class="m">Le montant est bloqué jusqu'à votre code de fin. Remboursement automatique si personne n'est disponible.</span></span></div><div class="sp2"></div></div>`+tabbar('services')});
const prow=p=>{const x=PX(p);return`<button class="opt" data-pid="${p.id}"><img src="${C3(p.cat)}" alt=""><span class="k"><b>${p.n}</b><small>${p.d}</small><small>${p.du?p.du+' · ':''}${p.nb>1?p.nb+' aidants · ':''}aidant dans ~${ETA[p.cat]} min</small></span><span class="p"><b>${x?x+' €':'Votre prix'}</b>${x?'<small class="m xs">forfait</small>':''}</span></button>`};
function findRes(q){q=NORM(q.trim());
 if(!q)return`<h3 class="h3" style="margin:6px 0 4px">Les plus demandées</h3>${POP.map(id=>prow(PP(id))).join('')}<div class="sp"></div><h3 class="h3" style="margin:6px 0 8px">Parcourir</h3><div class="chips">${CATS.map(c=>`<button class="chip" data-newcat="${c[0]}">${c[1]}</button>`).join('')}</div>`;
 const cs=CATS.filter(c=>NORM(c[1]).includes(q)),ps=P.filter(p=>NORM(p.n+' '+p.g+' '+p.kw+' '+CN(p.cat)).includes(q));
 if(!cs.length&&!ps.length)return`<div style="text-align:center;padding:30px 10px"><b>Aucune prestation pour « ${esc(q)} »</b><p class="m sm">Décrivez votre besoin, vous proposez votre prix et un aidant qualifié accepte.</p><button class="btn sec" data-act="freeReq">Décrire mon besoin</button></div>`;
 return cs.map(c=>`<button class="row" data-newcat="${c[0]}"><span class="ic sq" style="width:48px;height:42px;background:var(--l2)"><img src="${C3(c[0])}" style="width:40px;height:34px;object-fit:contain;mix-blend-mode:multiply" alt=""></span><span class="k"><span class="t">${c[1]}</span><small>Catégorie · ${P.filter(p=>p.cat===c[0]).length} prestations</small></span>${ico('chev','chev')}</button>`).join('')+ps.map(prow).join('')}
V.find=()=>({h:sp()+`<div class="px" style="display:flex;gap:10px;align-items:center;padding-top:6px;padding-bottom:6px"><button class="ib" data-act="back" aria-label="Retour">${ico(os==='ios'?'back':'aback')}</button><label class="sbox">${ico('search')}<input id="f_q" placeholder="Monter un meuble, tondre…" autocomplete="off" value="${esc(S.q||'')}"></label></div>
 <div class="px" style="display:flex;gap:8px;padding-bottom:8px"><span class="pill">${ico('pin')}${esc(S.draft.addr.split(',')[0])}</span><span class="pill">${ico('clock')}Maintenant</span></div>
 <div class="bd" style="padding:0 8px" id="fres">${findRes(S.q||'')}</div>`,after:()=>{const e=$('#f_q');if(e)setTimeout(()=>e.focus({preventScroll:true}),80)}});
V.cat=()=>{const c=S.draft.cat,G=[...new Set(P.filter(p=>p.cat===c).map(p=>p.g))],g=S.grp&&G.includes(S.grp)?S.grp:'',L=P.filter(p=>p.cat===c&&(!g||p.g===g));
 return{h:sp()+nav(CN(c))+`<div class="px" style="padding-bottom:8px"><button class="sbox" style="width:100%" data-go="find">${ico('search')}<span class="m">Rechercher dans ${CN(c).toLowerCase()}</span></button></div>
 <div class="chips px" style="flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px"><button class="chip ${g?'':'on'}" data-grp="">Tout</button>${G.map(x=>`<button class="chip ${g===x?'on':''}" data-grp="${x}">${x}</button>`).join('')}</div>
 <div class="bd" style="padding:0 8px">${(g?[g]:G).map(x=>`<h3 class="h3" style="margin:12px 10px 2px">${x}</h3>${L.filter(p=>p.g===x).map(prow).join('')}`).join('')}
 <button class="row" style="margin:12px 10px;width:auto" data-act="freeReq"><span class="ic">${ico('plus')}</span><span class="k"><span class="t">Autre besoin en ${CN(c).toLowerCase()}</span><small>Décrivez-le et proposez votre prix</small></span>${ico('chev','chev')}</button><div class="sp2"></div></div>`}};
V.details=()=>{const d=S.draft,pr=PP(d.pid),fx=PX(pr),p=PRICE(),M=[CPH[d.cat]];if(!fx)d.pm='libre';return{h:sp()+nav(d.free?'Nouvelle demande':pr.n)+`<div class="bd px">
 <h3 class="h3">Photo ou courte vidéo</h3><p class="m sm" style="margin:2px 0 10px">L'aidant les voit avant d'accepter.</p>
 <div class="media"><button class="mt ${d.vid?'sel':''}" data-act="vid"><img src="${M[0]}" alt=""><span class="pl" data-act="playVid">${I('<path d="M8 5v14l11-7z" fill="#fff" stroke="none"/>')}</span><span class="du">0:12</span>${d.vid?'<span class="ck">✓</span>':''}</button>
 ${M.map((m,i)=>`<button class="mt ${d.ph.includes(i)?'sel':''}" data-ph="${i}"><img src="${m}" alt="">${d.ph.includes(i)?'<span class="ck">✓</span>':''}</button>`).join('')}<button class="mt add" data-act="addPh">${ico('cam')}</button></div>
 <div class="sp2"></div><label class="fld"><span>Décrivez votre besoin</span><textarea id="f_desc" rows="3">${esc(d.desc)}</textarea></label><div class="sp"></div>
 <label class="fld"><span>Adresse d'intervention</span><input id="f_addr" value="${esc(d.addr)}"></label><div class="sp"></div>
 <h3 class="h3">Quand ?</h3><div class="sp"></div><div class="segm"><button class="${PLAN()?'':'on'}" data-when="now">Maintenant</button><button class="${PLAN()?'on':''}" data-when="plan">Programmer</button></div>
 ${PLAN()?`<div class="sp"></div><div class="days">${DAYS.map((x,i)=>`<button class="${d.day===i?'on':''}" data-day="${i}"><small>${x[0]}</small><b>${x[1].split(' ')[0]}</b><small>${x[1].split(' ')[1]}</small></button>`).join('')}</div><div class="sp"></div>
 <div class="slots">${SLOTS.map((x,i)=>{const off=d.day===0&&i<4;return`<button class="${d.slot===i&&!off?'on':''}" ${off?'disabled':''} data-slot="${i}">${x}</button>`}).join('')}</div>
 <p class="m xs" style="margin:8px 0 0">Seuls les aidants libres sur ce créneau reçoivent la demande. Modification ou annulation gratuite jusqu'à 24 h avant.</p>`:`<p class="m sm" style="margin:8px 0 0">Un aidant proche part dès qu'il accepte · ~${ETA[d.cat]} min</p>`}<div class="sp2"></div>
 <div class="sp"></div><h3 class="h3">Tarif</h3><div class="sp"></div>
 ${fx?`<div class="segm"><button class="${d.pm==='forfait'?'on':''}" data-pm="forfait">Forfait</button><button class="${d.pm==='libre'?'on':''}" data-pm="libre">Je propose mon prix</button></div><div class="sp"></div>`:`<p class="m sm" style="margin:-4px 0 10px">Pas de forfait pour cette demande : proposez votre prix, l'aidant accepte ou non.</p>`}
 ${d.pm==='forfait'?`<div class="card" style="display:flex;gap:12px;align-items:center"><img src="${C3(d.cat)}" style="width:54px;height:46px;object-fit:contain;mix-blend-mode:multiply" alt=""><span style="flex:1"><b>${pr.n}</b><br><span class="m sm">${pr.d}${pr.du?' · '+pr.du:''}</span></span><b style="font-size:18px">${fx} €</b></div>`
 :`<div class="amt">${[30,40,50,60].map(v=>`<button class="${d.price===v&&!d.other?'on':''}" data-price="${v}">${v} €</button>`).join('')}</div><div class="sp"></div>${d.other?`<label class="fld"><span>Votre prix (€)</span><input id="f_price" inputmode="numeric" value="${d.price||''}"></label><div class="sp"></div>`:`<button class="lk" data-act="other">Autre montant</button>`}<p class="m sm" style="margin:0">Prix habituel : ${Math.round((fx||S.cfg.forf[d.cat])*.85)} à ${Math.round((fx||S.cfg.forf[d.cat])*1.15)} €. Un prix trop bas peut rallonger l'attente.</p>`}
 <div class="sp2"></div></div><div class="px" style="padding-top:10px;border-top:1px solid #eee">${bsp(-dev.bot)}<p class="m xs" style="margin:0 0 8px;display:flex;gap:6px;align-items:center">${ico('lock')}Montant bloqué à la commande, versé à l'aidant seulement avec votre code de fin.</p><button class="btn" data-act="paySheet" ${d.desc.trim()&&p>0?'':'disabled'} id="payb">Commander · ${fe(p)}</button>${bsp(4)}</div>`}};
const POSN=()=>[[64,38],[26,30],[76,70]];
V.search=()=>{const h=HELP[S.prop],D=S.cfg.delay;
 if(S.phase===2)return{h:sp()+`<div class="bd px" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding-top:50px"><div class="okc" style="background:#000"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></div>
 <h1 class="h1">Aucun aidant disponible</h1><p class="m" style="margin:0">${Math.min(S.cfg.tries,HELP.length)} aidants ont été sollicités sans succès. Rien ne vous a été facturé.</p>
 <div class="card" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center"><span class="ic">${ico('card')}</span><span style="flex:1"><b>Remboursement</b><br><span class="m sm">${os==='ios'?'Apple Pay':'Google Pay'} · sous 2 à 5 jours</span></span><b style="color:var(--ok)">+${fe(PRICE())}</b></div>
 <button class="btn" data-act="retry">Relancer la demande</button><button class="btn sec" data-act="homeAfterFail">Retour à l'accueil</button></div>`+bsp()};
 if(S.phase!==1)later(()=>{if(tp()==='search'&&!S.cur.h){S.phase=1;S.left=D;S.t0=Date.now();render()}},2200);
 else every(()=>{S.left--;const e=$('#cd');if(e)e.textContent=S.left;const r=$('#rg');if(r)r.style.strokeDashoffset=176*(1-S.left/D);if(S.left<=0&&tp()==='search')miss('noresp')},1000);
 return{h:mapL(`<div class="scan"></div><div class="me" style="left:50%;top:50%"></div>${helpPins(S.phase===1?S.prop:-1)}`,Math.round(dev.h*.5))+
 `<div class="sheet" style="top:${Math.round(dev.h*.46)}px;max-height:none"><div class="hdl"></div>
 ${S.phase===1?`<div class="prog det"><i style="--w:${S.left/D*100}%"></i></div>`:'<div class="prog"><i></i></div>'}
 <div class="bd" style="padding-top:12px;display:flex;flex-direction:column;gap:12px">
 ${S.phase===1?`<h2 class="h2">Demande envoyée à ${h.n.split(' ')[0]}</h2><p class="m sm" style="margin:-6px 0 0">Tentative ${S.prop+1} sur ${Math.min(S.cfg.tries,HELP.length)} · sans réponse en ${D} s, la demande passe au suivant</p>
 <div style="display:flex;gap:14px;align-items:center">${avatar(h,56)}<span style="flex:1"><b style="font-size:17px">${h.n}</b><br><span class="sm">★ ${h.r} · ${h.m} missions</span><br><span class="tag g">${ico('check').replace('<svg','<svg width="11" height="11"')} Disponible</span> <span class="tag">${h.km} km · rayon ${h.rad} km</span></span>
 <div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" stroke="#eee" stroke-width="5" fill="none"/><circle id="rg" cx="32" cy="32" r="28" stroke="#000" stroke-width="5" fill="none" stroke-dasharray="176" style="stroke-dashoffset:${176*(1-S.left/D)};transition:stroke-dashoffset 1s linear"/></svg><b id="cd">${S.left}</b></div></div>
 <div class="gcard" style="padding:10px 12px"><div class="xs m b" style="margin-bottom:8px">DÉMO · SIMULER LA RÉPONSE DE ${h.n.split(' ')[0].toUpperCase()}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"><button class="btn sm" style="width:100%" data-act="accept">Accepte</button><button class="btn sec sm" style="width:100%" data-act="refuse">Refuse</button><button class="btn sec sm" style="width:100%" data-act="noresp">Sans réponse</button></div></div>`
 :`<h2 class="h2">Recherche d'un aidant…</h2><p class="m sm" style="margin:-6px 0 0">${S.cur&&S.cur.plan?S.cur.when+' · ':''}${HELP.length} aidants disponibles, qualifiés en ${CN(S.draft.cat).toLowerCase()}, dans leur rayon d'action</p>
 <div style="display:flex">${HELP.map((x,i)=>`<img class="av" src="${x.img}" style="width:40px;height:40px;border:3px solid #fff;margin-left:${i?-10:0}px" alt="">`).join('')}</div>`}
 <div class="row" style="border:0;padding:0"><span class="ic">${ico('lock')}</span><span class="k"><span class="t">${fe(PRICE())} bloqués</span><small>Remboursés automatiquement si personne n'accepte</small></span></div>
 <button class="btn sec" data-act="cancelReq">Annuler la demande</button>${bsp(0)}</div></div>`}};
function miss(kind){clearT();const h=HELP[S.prop];S.attempts.push([h.id,kind==='refuse'?'Refus':'Sans réponse',kind==='refuse'?Math.max(1,Math.round((Date.now()-S.t0)/1000))+' s':S.cfg.delay+' s']);
 if(S.prop+1>=Math.min(S.cfg.tries,HELP.length)){S.phase=2;const r=S.reqs.find(x=>x.id===S.cur.id);r.st='refund';toast('Aucun aidant · '+fe(PRICE())+' remboursés');render();return}
 toast(kind==='refuse'?h.n.split(' ')[0]+' a refusé · envoyée à '+HELP[S.prop+1].n.split(' ')[0]:'Pas de réponse de '+h.n.split(' ')[0]+' · envoyée à '+HELP[S.prop+1].n.split(' ')[0]);S.prop++;S.left=S.cfg.delay;S.t0=Date.now();S.phase=1;render()}
function accept(){clearT();const h=HELP[S.prop];S.attempts.push([h.id,'Acceptée',Math.max(1,Math.round((Date.now()-S.t0)/1000))+' s']);S.cur.h=h.id;S.phase=0;S.eta=6;S.ms='route';S.reqs.find(r=>r.id===S.cur.id).h=h.id;
 if(S.cur.plan){ov(`<button class="notif" style="top:${dev.sb}px" data-act="closeOv">${APPICON(38,9)}<span><b>${h.n} a accepté votre mission</b><br>${S.cur.when}</span></button>`);setTimeout(closeOv,3200);S.stack=['home','booked'];render();return}
 ov(`<button class="notif" style="top:${dev.sb}px" data-act="closeOv">${APPICON(38,9)}<span><b>${h.n} a accepté votre demande</b><br>Arrivée dans ${S.eta} min · code de fin 3814</span></button>`);setTimeout(closeOv,3200);S.stack=['home','trip'];render()}
V.booked=()=>{const h=curH(),r=S.reqs.find(x=>x.id===S.cur.id);return{h:sp()+nav('',{x:1})+`<div class="bd px" style="display:flex;flex-direction:column;gap:14px">
 <div class="okc"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L19 7"/></svg></div><h1 class="h1" style="margin:0">Mission programmée</h1>
 <div class="card"><div class="row" style="border:0;padding:0"><span class="ic">${ico('clock')}</span><span class="k"><span class="t">${S.cur.when}</span><small>${esc(r?r.t:'')} · ${esc(S.draft.addr)}</small></span></div></div>
 <div class="card"><div class="row" style="border:0;padding:0"><img class="av" src="${h.img}" alt=""><span class="k"><span class="t">${h.n} ${STAR(1).replace('<svg','<svg width="13" height="13" style="vertical-align:-1px"')} ${h.r}</span><small>${h.m} missions · ${h.eq}</small></span><button class="ibtn" style="background:var(--l2);border-radius:50%" data-chat="k" aria-label="Message">${ico('chat')}</button></div></div>
 <div class="gcard" style="display:flex;gap:12px;align-items:center"><span class="ic" style="background:#fff">${ico('lock')}</span><span class="sm"><b>${fe(r?r.price:PRICE())} bloqués</b><br><span class="m">Versés à ${h.n.split(' ')[0]} uniquement avec votre code de fin <b style="color:#000">3814</b>.</span></span></div>
 <p class="m sm" style="margin:0">Rappel la veille et 1 h avant. Vous suivez l'arrivée de l'aidant en direct le jour J.</p>
 <div class="sp"></div><button class="btn sec" data-a="toast:Ajouté à votre calendrier">Ajouter au calendrier</button>
 <div style="display:flex;gap:10px"><button class="btn sec" style="flex:1" data-act="reslot">Modifier</button><button class="btn sec" style="flex:1;color:#d0312d" data-act="cancelPlan">Annuler</button></div>
 <div class="card" style="padding:10px 12px;border-style:dashed"><div class="xs m b" style="margin-bottom:8px">DÉMO</div><button class="btn sm" style="width:100%" data-act="dayJ">Passer au jour J · l'aidant part</button></div><div class="sp2"></div></div>`}};
V.trip=()=>{const h=curH(),f=S.ms==='route'?1-S.eta/6:1;
 if(S.ms==='route')every(()=>{if(tp()!=='trip')return;S.eta=Math.max(0,S.eta-1);if(S.eta===0){S.ms='onsite';clearT();ov(`<button class="notif" style="top:${dev.sb}px" data-act="closeOv">${APPICON(38,9)}<span><b>${h.n.split(' ')[0]} est arrivé</b><br>12 rue des Lilas · donnez-lui votre code à la fin</span></button>`);setTimeout(closeOv,3500)}render()},2400);
 if(S.ms==='work')every(()=>{S.wt++;const e=$('#wt');if(e)e.textContent=String(Math.floor(S.wt/60)).padStart(2,'0')+':'+String(S.wt%60).padStart(2,'0')},1000);
 const hx=64-(64-44)*f,hy=38+(62-38)*f;
 const title={route:`${h.n.split(' ')[0]} arrive dans ${S.eta} min`,onsite:`${h.n.split(' ')[0]} est arrivé`,work:'Mission en cours'}[S.ms];
 return{h:mapL(route(R1)+`<div class="me" style="left:44%;top:62%"></div><img class="hp" src="${h.img}" style="left:${hx}%;top:${hy}%;width:40px;height:40px" alt="">`,Math.round(dev.h*.5))+
 `<button class="fab" style="top:${dev.sb+76}px;left:14px" data-act="back" aria-label="Retour">${ico(os==='ios'?'back':'aback')}</button>
 <div class="pinp" style="top:${dev.sb+8}px"><span class="k"><b>Code de fin de mission</b><small>À donner à ${h.n.split(' ')[0]} une fois satisfait(e)</small></span><span class="digits">${'3814'.split('').map(n=>`<span>${n}</span>`).join('')}</span></div>
 <div class="sheet" style="top:${Math.round(dev.h*.46)}px;max-height:none"><div class="hdl"></div><div class="bd" style="display:flex;flex-direction:column;gap:14px">
 <div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2">${title}</h2>${S.ms==='work'?`<b id="wt" style="font-size:18px;font-variant-numeric:tabular-nums">${String(Math.floor(S.wt/60)).padStart(2,'0')}:${String(S.wt%60).padStart(2,'0')}</b>`:`<span class="tag ${S.ms==='onsite'?'g':''}">${S.ms==='onsite'?'Sur place':'En route'}</span>`}</div>
 <div class="prog det"><i style="--w:${S.ms==='route'?20+60*f:S.ms==='onsite'?80:92}%"></i></div>
 <div style="display:flex;gap:14px;align-items:center">${avatar(h,60)}<span style="flex:1"><b style="font-size:17px">${h.n}</b><br><span class="sm">★ ${h.r} · ${h.m} missions</span><br><span class="m sm">${h.eq}</span></span></div>
 <div style="display:flex;gap:8px"><button class="msgbar" data-chat="k">${ico('chat')}<span>Envoyer un message…</span></button><button class="ibtn" style="background:var(--l)" data-act="call" aria-label="Appeler">${ico('phone')}</button></div>
 <div class="steps"><div class="d"><i></i>Demande et paiement bloqué<span>14:02</span></div><div class="d"><i></i>${h.n.split(' ')[0]} a accepté<span>14:03</span></div><div class="${S.ms==='route'?'c':'d'}"><i></i>En route<span>14:04</span></div><div class="${S.ms==='onsite'?'c':S.ms==='work'?'d':'n'}"><i></i>Arrivé sur place<span>${S.ms!=='route'?'14:10':''}</span></div><div class="${S.ms==='work'?'c':'n'}"><i></i>Mission en cours<span></span></div><div class="n"><i></i>Code saisi, paiement versé<span></span></div></div>
 <div class="gcard" style="padding:10px 12px"><div class="xs m b" style="margin-bottom:8px">DÉMO</div>${S.ms==='route'?'<button class="btn sec sm" style="width:100%" data-act="skipEta">Accélérer le trajet</button>':S.ms==='onsite'?`<button class="btn sm" style="width:100%" data-act="startWork">${h.n.split(' ')[0]} commence la mission</button>`:`<button class="btn sm" style="width:100%" data-act="pinDone">${h.n.split(' ')[0]} termine et saisit votre code</button>`}</div>
 <div class="row" style="border-top:1px solid #eee;border-bottom:0"><span class="ic">${ico('card')}</span><span class="k"><span class="t">${fe(PRICE())} · ${os==='ios'?'Apple Pay':'Google Pay'}</span><small>Bloqué jusqu'à votre code</small></span></div>
 <button class="lk" style="color:var(--wr)" data-act="cancelTrip">Annuler la mission</button>${bsp(0)}</div></div>`}};
V.rate=()=>{const h=curH();return{h:sp()+nav('',{x:1,right:`<button class="lk" style="padding:0 12px" data-act="rateSkip">Passer</button>`})+`<div class="bd px" style="text-align:center;display:flex;flex-direction:column;gap:16px;align-items:center">
 ${avatar(h,88)}<h1 class="h1" style="font-size:26px">Comment s'est passée la mission avec ${h.n.split(' ')[0]} ?</h1>
 <div class="stars">${[1,2,3,4,5].map(n=>`<button data-star="${n}" aria-label="${n} étoiles">${STAR(n<=S.stars)}</button>`).join('')}</div>
 <div style="width:100%;text-align:left"><h3 class="h3">Ajoutez un compliment</h3><div class="sp"></div><div class="cmp">${[['Ponctuel','clock'],['Soigné','spark'],['Sympathique','smile'],['Bien équipé','tool'],['Efficace','bolt'],['Excellent','heart']].map(c=>`<button class="${S.cmp.includes(c[0])?'on':''}" data-cmp="${c[0]}">${ico(c[1])}${c[0]}</button>`).join('')}</div></div>
 <div style="width:100%;text-align:left"><h3 class="h3">Ajouter un pourboire</h3><p class="m sm" style="margin:4px 0 10px">100 % du pourboire revient à ${h.n.split(' ')[0]}.</p><div class="amt">${[0,2,5,10].map(v=>`<button class="${S.tip===v?'on':''}" data-tip="${v}">${v?v+' €':'Non'}</button>`).join('')}</div></div>
 <label class="fld" style="width:100%;text-align:left"><span>Commentaire (facultatif)</span><textarea id="f_com" rows="2">Rapide et très propre, je recommande.</textarea></label>
 <button class="btn" data-act="rateDone">Envoyer</button><div class="sp"></div></div>`+bsp(0)}};
V.receipt=()=>{const r=S.reqs.find(x=>x.id===S.rid)||S.reqs[0],h=HELP.find(x=>x.id===r.h);const tip=r.tip||0;return{h:sp()+nav('Détails de la mission')+`<div class="bd px">
 <div class="thumb"><img src="img/map2.jpg" alt="">${route(R1)}</div><div class="sp"></div>
 <h2 class="h2">${esc(r.t)}</h2><p class="m sm" style="margin:4px 0 0">${r.d} · ${CN(r.cat)} · 12 rue des Lilas, Lyon 3e</p><div class="sp"></div>
 ${r.st==='refund'?'<span class="tag">Remboursée · aucun aidant</span>':r.st==='cancel'?'<span class="tag">Annulée · remboursée</span>':`<span class="tag g">Terminée · code validé</span>`}
 ${h?`<div class="row" style="margin-top:8px">${avatar(h,48)}<span class="k"><span class="t">${h.n}</span><small>Vous avez noté ${'★'.repeat(r.rate||5)}</small></span><button class="btn sec sm" data-again="${r.id}">Redemander</button></div>`:''}
 <div class="sp"></div><h3 class="h3">Paiement</h3><div class="sp"></div>
 <div class="row"><span class="k">Mission</span><b>${fe(r.price)}</b></div>${tip?`<div class="row"><span class="k">Pourboire</span><b>${fe(tip)}</b></div>`:''}<div class="row"><span class="k"><b>Total</b></span><b style="font-size:18px">${fe(r.st==='done'?r.price+tip:0)}</b></div>
 <div class="row"><span class="ic sq" style="background:#000;color:#fff">${ico('card')}</span><span class="k"><span class="t">${os==='ios'?'Apple Pay':'Google Pay'}</span><small>${r.st==='done'?'Débité après votre code de fin':'Remboursé'}</small></span></div>
 <div class="sp"></div><button class="btn sec" data-act="receiptPdf">${ico('doc')} Télécharger le reçu</button><div class="sp"></div><button class="btn sec" data-act="problem">${ico('flag')} Signaler un problème</button><div class="sp2"></div></div>`+bsp(0)}};
V.activity=()=>({tab:'activity',h:sp()+`<div class="bd px"><div class="sp"></div><h1 class="h1">Activité</h1><div class="sp"></div>
 ${S.reqs.filter(r=>r.st==='on').map(r=>`<button class="bnr" data-act="openCur"><span style="flex:1"><b>${S.cur&&S.cur.plan&&!S.cur.started?'À venir':'En cours'} · ${esc(r.t)}</b><span>${S.cur&&S.cur.h?curH().n:'Recherche d\'un aidant'}</span></span>${ico('chev')}</button><div class="sp"></div>`).join('')}
 <h3 class="h3">Passées</h3>${S.reqs.filter(r=>r.st!=='on').map(r=>`<button class="row" data-req="${r.id}"><span class="ic sq" style="width:64px;height:54px;background:var(--l2)"><img src="${C3(r.cat)}" style="width:52px;height:44px;object-fit:contain;mix-blend-mode:multiply" alt=""></span><span class="k"><span class="t">${esc(r.t)}</span><small>${r.d}</small><small>${r.st==='done'?fe(r.price+(r.tip||0)):r.st==='refund'?'Remboursée':'Annulée'}</small></span>${ico('chev','chev')}</button>`).join('')}<div class="sp2"></div></div>`+tabbar('activity')});
V.account=()=>{const aid=S.role==='aid';return{tab:'account',h:sp()+`<div class="bd px"><div class="sp"></div>
 <div style="display:flex;justify-content:space-between;align-items:center"><div><h1 class="h1">${aid?'Karim Benali':esc(S.name)+' '+esc(S.last)}</h1><span class="tag" style="margin-top:8px">★ ${aid?'4,92':'4,87'}</span></div><img class="av" src="${aid?'img/karim.jpg':'img/sarah.jpg'}" style="width:64px;height:64px" alt=""></div><div class="sp"></div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[['help','Aide','help'],['wallet','Portefeuille','wallet'],[aid?'dgains':'activity','Activité','list']].map(t=>`<button class="tile" style="padding:14px 4px;gap:6px" ${t[0]==='help'?'data-act="soon"':t[0]==='wallet'?'data-go="wallet"':`data-tab="${t[0]}"`}>${ico(t[2])}${t[1]}</button>`).join('')}</div><div class="sp"></div>
 ${aid?`<div class="gcard" style="display:flex;gap:12px;align-items:center"><span class="ic" style="background:#fff">${ico('shield')}</span><span class="sm" style="flex:1"><b>Profil vérifié</b><br><span class="m">Pièce d'identité et RIB validés</span></span></div>`:`<div class="gcard" style="display:flex;gap:12px;align-items:center"><span class="ic" style="background:#fff">${ico('shield')}</span><span class="sm" style="flex:1"><b>Contrôle de sécurité</b><br><span class="m">Numéros masqués, paiement protégé, aidants vérifiés</span></span></div>`}
 <div class="sp"></div>${(aid?[['go:dpref','tool','Préférences de mission','Rayon, compétences, documents'],['tab:msgs','chat','Messages','']]:[['tab:msgs','chat','Messages',S.unread?S.unread+' non lu':''],['go:wallet','card','Paiement','Apple Pay, Visa •••• 4242']]).concat([['act:swap','swap',aid?'Passer en mode demandeur':'Passer en mode aidant','Même compte, deux usages'],['act:soon','gear','Paramètres',''],['act:soon','lock','Confidentialité',''],['act:logout','out','Se déconnecter','']]).map(r=>{const [t,v]=r[0].split(':');return `<button class="row" ${t==='go'?`data-go="${v}"`:t==='tab'?`data-tab="${v}"`:`data-act="${v}"`}><span class="ic">${ico(r[1])}</span><span class="k"><span class="t">${r[2]}</span>${r[3]?`<small>${r[3]}</small>`:''}</span>${ico('chev','chev')}</button>`}).join('')}
 <p class="m xs" style="text-align:center;margin:16px 0">Entraide v1.0.0 · démo</p></div>`+tabbar('account')}};
V.wallet=()=>({h:sp()+nav('Portefeuille')+`<div class="bd px"><div class="gcard"><span class="m sm">Crédit Entraide</span><div class="big" style="margin:6px 0 2px">0,00 €</div><span class="m xs">Les remboursements arrivent sur votre moyen de paiement d'origine.</span></div><div class="sp2"></div>
 <h3 class="h3">Moyens de paiement</h3>${[[os==='ios'?'Apple Pay':'Google Pay','Par défaut'],['Visa •••• 4242','Expire 08/29']].map((p,i)=>`<div class="row"><span class="ic sq" style="background:#000;color:#fff">${ico('card')}</span><span class="k"><span class="t">${p[0]}</span><small>${p[1]}</small></span>${i===0?ico('check'):''}</div>`).join('')}
 <button class="row" data-act="soon"><span class="ic">${ico('plus')}</span><span class="k"><span class="t">Ajouter un moyen de paiement</span></span></button></div>`});
const TH={k:['Karim B.','img/karim.jpg'],cl:['Julie R.','']};
V.msgs=()=>{const k=S.role==='dem'?'k':'cl',m=S.threads[k],l=m[m.length-1];return{tab:'msgs',h:sp()+`<div class="bd px"><div class="sp"></div><h1 class="h1">Messages</h1><div class="sp"></div>
 <button class="row" data-chat="${k}">${TH[k][1]?`<img class="av" src="${TH[k][1]}" alt="">`:`<span class="av ini">JR</span>`}<span class="k"><span class="t">${TH[k][0]}</span><small>${esc(l[1]).slice(0,46)}</small></span>${S.unread?'<span class="tag" style="background:#000;color:#fff">1</span>':''}</button>
 <div class="gcard sm" style="margin-top:16px;display:flex;gap:10px"><span>${ico('lock')}</span><span class="m">Les numéros de téléphone restent masqués. Les appels passent par un numéro relais.</span></div></div>`+(S.role==='dem'?'':tabbar('msgs'))}};
V.chat=()=>{const k=S.th;S.unread=0;return{h:sp()+`<div class="nav" style="border-bottom:1px solid #eee"><button class="ibtn" data-act="back" aria-label="Retour">${ico(os==='ios'?'back':'aback')}</button>${TH[k][1]?`<img class="av" src="${TH[k][1]}" style="width:36px;height:36px" alt="">`:`<span class="av ini" style="width:36px;height:36px">JR</span>`}<span style="flex:1"><b style="font-size:16px">${TH[k][0]}</b><br><span class="m xs">Numéro masqué</span></span><button class="ibtn" data-act="call" aria-label="Appeler">${ico('phone')}</button></div>
 <div class="chat" id="chat"><div class="m xs" style="text-align:center">Aujourd'hui</div>${S.threads[k].map(m=>`<div class="msg ${m[0]==='me'?'mine':''}">${esc(m[1])}</div>`).join('')}${S.typing?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>
 <div class="qr">${(k==='k'?['Je suis là','Interphone Martin','3e étage, sans ascenseur','Merci !']:['J\'arrive dans 5 min','Je suis en bas','Merci !']).map(q=>`<button data-qr="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <form class="inp" id="chatf" style="padding-bottom:${dev.bot+8}px"><input id="f_msg" placeholder="Message" autocomplete="off" aria-label="Message"><button class="send" aria-label="Envoyer">${ico('send')}</button></form>`,after:()=>{const c=$('#chat');c.scrollTop=c.scrollHeight}}};

/* ---- aidant ---- */
V.dhome=()=>{if(S.online&&!S.dstep)later(()=>{if(tp()==='dhome'&&S.online&&!S.dstep){S.dstep='offer';S.left=S.cfg.delay;go('doffer')}},3800);
 return{tab:'dhome',h:mapL(`<div class="me" style="left:52%;top:48%"></div>${S.online?'<div class="scan" style="left:52%;top:48%"></div>':''}`)+
 `<div class="online" style="top:${dev.sb+8}px;background:#fff;color:#000">${fe(S.gains)}</div>
 <button class="fab" style="top:${dev.sb+6}px;left:14px" data-tab="account" aria-label="Compte">${ico('menu')}</button><button class="fab" style="top:${dev.sb+6}px;right:14px" data-go="dpref" aria-label="Préférences">${ico('gear')}</button>
 ${S.online?`<button class="gobtn" style="bottom:${150+dev.bot}px;width:64px;height:64px;font-size:12px;background:#fff;color:#000;border-color:#000" data-act="goOff">STOP</button>`:`<button class="gobtn" style="bottom:${150+dev.bot}px" data-act="goOn">GO</button>`}
 <div class="sheet" style="max-height:none"><div class="hdl"></div>${S.online?'<div class="prog"><i></i></div>':''}<div class="bd" style="padding:8px 16px 10px;text-align:center"><h2 class="h2">${S.online?'Recherche de missions':'Vous êtes hors ligne'}</h2><p class="m sm" style="margin:4px 0 0">${S.online?`Rayon ${S.radius} km · ${S.skills.slice(0,2).join(', ')}`:'Passez en ligne pour recevoir des missions'}</p></div>${tabbar('dhome')}</div>`}};
V.doffer=()=>{const D=S.cfg.delay;every(()=>{if(tp()!=='doffer')return;S.left--;const e=$('#cd');if(e)e.textContent=S.left;const r=$('#rg');if(r)r.style.strokeDashoffset=176*(1-S.left/D);if(S.left<=0){clearT();S.dstep='';toast('Délai dépassé · mission proposée à un autre aidant');S.stack=['dhome'];render()}},1000);
 return{h:mapL(route('M52 48 L52 58 L40 58 L40 66')+`<div class="me" style="left:52%;top:48%"></div><div class="dest" style="left:40%;top:66%"><b>Julie R. · 0,8 km</b><i></i></div>`,Math.round(dev.h*.42))+
 `<div class="sheet" style="top:${Math.round(dev.h*.36)}px;max-height:none"><div class="hdl"></div><div class="bd" style="display:flex;flex-direction:column;gap:12px">
 <div style="display:flex;align-items:center;gap:12px"><span style="flex:1"><span class="tag">${ico('tool').replace('<svg','<svg width="12" height="12"')} Bricolage · Forfait</span><div class="big" style="margin-top:8px">${fe(NET(45))}</div><span class="m sm">Payé ${fe(45)} · commission ${S.cfg.com} % déduite</span></span>
 <div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" stroke="#eee" stroke-width="5" fill="none"/><circle id="rg" cx="32" cy="32" r="28" stroke="#000" stroke-width="5" fill="none" stroke-dasharray="176" style="stroke-dashoffset:${176*(1-S.left/D)};transition:stroke-dashoffset 1s linear"/></svg><b id="cd">${S.left}</b></div></div>
 <div class="row" style="padding:0;border:0"><span class="ic">${ico('nav')}</span><span class="k"><span class="t">4 min · 0,8 km</span><small>8 rue Paul Bert, Lyon 3e</small></span></div>
 <div class="media"><button class="mt" data-act="playVid"><img src="img/etageres.jpg" alt=""><span class="pl">${I('<path d="M8 5v14l11-7z" fill="#fff" stroke="none"/>')}</span><span class="du">0:12</span></button><button class="mt"><img src="img/etageres.jpg" style="object-position:right" alt=""></button></div>
 <p style="margin:0" class="sm">« Fixer 3 étagères au mur du salon, chevilles fournies. »</p>
 <div class="row" style="padding:0;border:0"><span class="av ini" style="width:40px;height:40px">JR</span><span class="k"><span class="t">Julie R.</span><small>★ 4,87 · 12 missions · paiement bloqué</small></span></div>
 <button class="btn" data-act="dAccept">Accepter</button><button class="btn sec" data-act="dRefuse">Refuser</button>${bsp(0)}</div></div>`}};
const slide=(label,act)=>`<div class="slide" data-slide="${act}"><span>${label}</span><i>${ico('chev')}</i></div>`;
V.dnav=()=>{const st=S.dstep;const T={nav:['Glissez : je suis arrivé','dArrive'],arrived:['Glissez : commencer la mission','dStart'],work:['Glissez : terminer la mission','dEnd']}[st];
 if(st==='work')every(()=>{S.wt++;const e=$('#wt');if(e)e.textContent=String(Math.floor(S.wt/60)).padStart(2,'0')+':'+String(S.wt%60).padStart(2,'0')},1000);
 return{h:mapL(route('M52 30 L52 58 L40 58 L40 66')+`<div class="dest" style="left:40%;top:66%"><b>8 rue Paul Bert</b><i></i></div><div style="position:absolute;left:${st==='nav'?52:40}%;top:${st==='nav'?36:66}%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#276ef1;border:4px solid #fff;box-shadow:0 2px 8px #0004;z-index:3"></div>`,Math.round(dev.h*.56))+
 (st==='nav'?`<div class="navbar" style="top:${dev.sb+6}px">${ico('turn')}<span><b>150 m</b><small>Tournez à droite sur rue Paul Bert</small></span></div>`:'')+
 `<div class="sheet" style="top:${Math.round(dev.h*.52)}px;max-height:none"><div class="hdl"></div><div class="bd" style="display:flex;flex-direction:column;gap:12px">
 <div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2">${st==='nav'?'En route vers Julie':st==='arrived'?'Vous êtes arrivé':'Mission en cours'}</h2>${st==='work'?`<b id="wt" style="font-size:18px;font-variant-numeric:tabular-nums">${String(Math.floor(S.wt/60)).padStart(2,'0')}:${String(S.wt%60).padStart(2,'0')}</b>`:`<span class="m sm">${st==='nav'?'4 min · 0,8 km':'Prévenez Julie'}</span>`}</div>
 <div class="row" style="padding:0;border:0"><span class="av ini">JR</span><span class="k"><span class="t">Julie R.</span><small>3e étage · interphone Roche</small></span><button class="ibtn" style="background:var(--l)" data-chat="cl" aria-label="Message">${ico('chat')}</button><button class="ibtn" style="background:var(--l)" data-act="call" aria-label="Appeler">${ico('phone')}</button></div>
 ${st==='work'?`<button class="row" style="padding:0;border:0" data-act="addPh"><span class="ic">${ico('cam')}</span><span class="k"><span class="t">Ajouter une photo de fin</span><small>Conseillé, visible par la cliente</small></span></button>`:''}
 ${slide(T[0],T[1])}<button class="lk" style="color:var(--wr)" data-act="dCancel">Je ne peux pas réaliser la mission</button>${bsp(0)}</div></div>`}};
V.dcode=()=>({h:sp()+nav('Code de fin')+`<div class="bd px" style="display:flex;flex-direction:column;gap:16px"><h1 class="h1">Demandez son code à Julie</h1><p class="m" style="margin:-8px 0 0">Il s'affiche en haut de son application. Le paiement vous est versé dès la saisie. <span class="xs">(Démo : 3814)</span></p>
 <div class="digits lg ent ${S.codeErr?'err':''}" style="justify-content:center">${[0,1,2,3].map(i=>`<span>${S.code[i]||''}</span>`).join('')}</div>${S.codeErr?'<b style="color:var(--wr);text-align:center">Code incorrect, réessayez</b>':''}
 <div style="flex:1"></div><div class="keypad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(n=>n===''?'<span></span>':`<button data-key="${n}">${n}</button>`).join('')}</div></div>`+bsp(4)});
V.ddone=()=>({h:sp()+`<div class="bd px" style="display:flex;flex-direction:column;gap:14px;text-align:center;padding-top:34px"><div class="okc"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L19 7"/></svg></div>
 <h1 class="h1">Mission terminée</h1><div class="big">+${fe(NET(45))}</div><p class="m sm" style="margin:-6px 0 0">Ajouté à votre solde · virement possible tout de suite</p>
 <div class="card" style="text-align:left"><div class="row"><span class="k">Payé par la cliente</span>${fe(45)}</div><div class="row"><span class="k">Commission Entraide (${S.cfg.com} %)</span>−${fe(45-NET(45))}</div><div class="row"><span class="k"><b>Vos gains</b></span><b>${fe(NET(45))}</b></div></div>
 <h3 class="h3">Notez Julie</h3><div class="stars">${[1,2,3,4,5].map(n=>`<button data-crate="${n}" aria-label="${n} étoiles">${STAR(n<=S.crate)}</button>`).join('')}</div>
 <button class="btn" data-act="dFinish">Terminé</button></div>`+bsp()});
V.dgains=()=>{const days=['L','M','M','J','V','S','D'],mx=Math.max(...S.week,1),tot=S.week.reduce((a,b)=>a+b,0);return{tab:'dgains',h:sp()+`<div class="bd px"><div class="sp"></div><h1 class="h1">Gains</h1><div class="sp"></div>
 <div class="m sm">14 – 20 déc.</div><div class="big" style="margin:4px 0 14px">${fe(tot)}</div>
 <div class="bars">${S.week.map((v,i)=>`<div class="${i===6?'':'lo'}"><i style="height:${Math.max(3,v/mx*100)}%"></i>${days[i]}</div>`).join('')}</div><div class="sp2"></div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">${[['Missions',S.hist.length+4],['En ligne','11 h 20'],['Note','4,92']].map(k=>`<div class="gcard" style="padding:10px"><b style="font-size:17px">${k[1]}</b><br><span class="m xs">${k[0]}</span></div>`).join('')}</div><div class="sp2"></div>
 <div class="card" style="display:flex;align-items:center;gap:12px"><span style="flex:1"><span class="m sm">Solde disponible</span><br><b style="font-size:22px">${fe(S.gains)}</b></span><button class="btn sm" data-act="payout" ${S.gains>0?'':'disabled'}>Virer</button></div><div class="sp"></div>
 <h3 class="h3">Dernières missions</h3>${S.hist.map(m=>`<div class="row"><span class="ic sq" style="width:52px;height:46px;background:var(--l2)"><img src="${C3(m[3])}" style="width:42px;height:36px;object-fit:contain;mix-blend-mode:multiply" alt=""></span><span class="k"><span class="t">${m[0]}</span><small>${m[1]}</small></span><b>${fe(m[2])}</b></div>`).join('')}<div class="sp2"></div></div>`+tabbar('dgains')}};
V.dpref=()=>({h:sp()+nav('Préférences de mission')+`<div class="bd px">
 <h3 class="h3">Rayon d'action</h3><div style="display:flex;justify-content:space-between" class="sm"><span class="m">Missions jusqu'à</span><b id="rv">${S.radius} km</b></div><input type="range" min="1" max="20" value="${S.radius}" id="f_rad" aria-label="Rayon"><div class="sp2"></div>
 <h3 class="h3">Compétences</h3><div class="sp"></div><div class="chips">${['Bricolage','Montage de meubles','Déménagement','Jardinage','Ménage','Courses','Informatique'].map(s=>`<button class="${S.skills.includes(s)?'on':''}" data-skill="${s}">${s}</button>`).join('')}</div><div class="sp2"></div>
 <h3 class="h3">Documents</h3>${[["Pièce d'identité",'Validée','g'],['RIB','Validé','g'],['Attestation responsabilité civile','À renouveler avant le 31 janv.','y']].map(d=>`<div class="row"><span class="ic">${ico('doc')}</span><span class="k"><span class="t">${d[0]}</span></span><span class="tag ${d[2]}">${d[1]}</span></div>`).join('')}<div class="sp2"></div></div>`});

/* ================= RENDER ================= */
function render(){
 clearT();const v=$('#view');
 if(!S.inApp){renderLauncher(v);return}
 const name=tp(),r=V[name]();if(window.__trk&&name!==window.__last){window.__last=name;__trk((S.role==='aid'?'aidant':'client'),name)}
 statusBar(r.light);$('#gest').className='gest'+(r.light?' light':'');
 v.innerHTML=r.h;v.style.background=name==='splash'?'#000':'#fff';
 if(r.after)r.after();
 const rad=$('#f_rad');if(rad)rad.oninput=e=>{S.radius=+e.target.value;$('#rv').textContent=S.radius+' km'};
 const cf=$('#chatf');if(cf)cf.onsubmit=e=>{e.preventDefault();send($('#f_msg').value)};
 $$('#view .slide').forEach(initSlide);
 if(name==='otp'){const f=S.otp.findIndex(x=>!x);const e=$('#o'+(f<0?3:f));if(e)setTimeout(()=>e.focus({preventScroll:true}),60)}
}
function send(t){t=(t||'').trim();if(!t)return;S.threads[S.th].push(['me',t]);S.typing=1;render();setTimeout(()=>{S.typing=0;S.threads[S.th].push(['h',S.th==='k'?'Bien reçu, merci !':'Parfait, à tout de suite.']);if(tp()==='chat')render()},1500)}
function initSlide(el){const k=el.querySelector('i');let x0=null,dx=0;const max=()=>el.clientWidth-58;
 const end=()=>{if(x0===null)return;x0=null;if(dx>max()*.8){el.classList.add('ok');k.style.left=max()+4+'px';setTimeout(()=>act(el.dataset.slide),200)}else{k.style.transition='left .2s';k.style.left='4px';setTimeout(()=>k.style.transition='',200)}dx=0};
 k.onpointerdown=e=>{x0=e.clientX;k.setPointerCapture(e.pointerId)};
 k.onpointermove=e=>{if(x0===null)return;dx=Math.max(0,Math.min(max(),e.clientX-x0));k.style.left=4+dx+'px'};
 k.onpointerup=end;k.onpointercancel=end;
 el.onclick=e=>{if(e.target===el||e.target.tagName==='SPAN'){el.classList.add('ok');setTimeout(()=>act(el.dataset.slide),150)}}}

/* ================= EVENTS ================= */
$('#gest').onclick=goHome;
document.addEventListener('input',e=>{const t=e.target;if(!$('#dev').contains(t))return;
 const m={f_name:'name',f_last:'last',f_mail:'mail',f_tel:'tel'};if(m[t.id])S[m[t.id]]=t.value;
 if(t.id==='f_q'){S.q=t.value;const r=$('#fres');if(r)r.innerHTML=findRes(t.value);return}
 if(t.id==='f_desc'||t.id==='f_addr'||t.id==='f_price'){if(t.id==='f_desc')S.draft.desc=t.value;if(t.id==='f_addr')S.draft.addr=t.value;if(t.id==='f_price')S.draft.price=+t.value.replace(/\D/g,'')||0;const b=$('#payb');if(b){b.disabled=!(S.draft.desc.trim()&&PRICE()>0);b.textContent='Commander · '+fe(PRICE())}}
 if(t.dataset.otp!==undefined){const i=+t.dataset.otp;S.otp[i]=t.value.replace(/\D/g,'').slice(-1);t.value=S.otp[i];if(S.otp[i]&&i<3)$('#o'+(i+1)).focus();const b=document.querySelector('[data-act="otpOk"]');if(b)b.disabled=!S.otp.every(x=>x)}});
document.addEventListener('keydown',e=>{const t=e.target;if(t.dataset&&t.dataset.otp!==undefined&&e.key==='Backspace'&&!t.value){const i=+t.dataset.otp;if(i>0)$('#o'+(i-1)).focus()}});
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-ph]');if(!t||!$('#dev').contains(t))return;const d=t.dataset;
 if(e.target.closest('[data-act="playVid"]')&&t.dataset.act==='vid'){act('playVid');return}
 if(d.go){go(d.go);return}if(d.tab){S.stack=[d.tab];render();return}
 if(d.role){S.role=d.role;render();return}
 if(d.newcat){S.draft.cat=d.newcat;S.grp='';go('cat');return}
 if(d.pid){const p=PP(d.pid);Object.assign(S.draft,{pid:p.id,cat:p.cat,free:false,pm:PX(p)?'forfait':'libre',price:PX(p)?S.draft.price:Math.round(S.cfg.forf[p.cat]*1.2),other:false,desc:DESC[p.id]||''});go('details');return}
 if(d.when){S.draft.when=d.when;if(d.when==='plan'&&S.draft.day===0&&S.draft.slot<4)S.draft.slot=4;render();return}
 if(d.day!==undefined){S.draft.day=+d.day;if(+d.day===0&&S.draft.slot<4)S.draft.slot=4;render();return}
 if(d.slot!==undefined){S.draft.slot=+d.slot;render();return}
 if(d.grp!==undefined){S.grp=d.grp;render();return}
 if(d.cat){S.draft.cat=d.cat;render();return}
 if(d.ph!==undefined){const i=+d.ph,p=S.draft.ph;S.draft.ph=p.includes(i)?p.filter(x=>x!==i):[...p,i];render();return}
 if(d.pm){S.draft.pm=d.pm;render();return}
 if(d.price){S.draft.price=+d.price;S.draft.other=false;render();return}
 if(d.star){S.stars=+d.star;render();return}if(d.crate){S.crate=+d.crate;render();return}
 if(d.cmp){S.cmp=S.cmp.includes(d.cmp)?S.cmp.filter(x=>x!==d.cmp):[...S.cmp,d.cmp];render();return}
 if(d.tip!==undefined){S.tip=+d.tip;render();return}
 if(d.skill){S.skills=S.skills.includes(d.skill)?S.skills.filter(x=>x!==d.skill):[...S.skills,d.skill];render();return}
 if(d.chat){S.th=d.chat;go('chat');return}if(d.qr){send(d.qr);return}
 if(d.req){S.rid=+d.req;go('receipt');return}
 if(d.again){const r=S.reqs.find(x=>x.id===+d.again);const p=P.find(x=>x.cat===r.cat&&x.k)||P[0];Object.assign(S.draft,{pid:p.id,cat:r.cat,free:false,pm:'forfait',desc:r.t});go('details');return}
 if(d.key!==undefined){if(d.key==='⌫')S.code=S.code.slice(0,-1);else if(S.code.length<4)S.code+=d.key;S.codeErr=false;
  if(S.code.length===4){if(S.code==='3814'){render();setTimeout(()=>{S.code='';S.stack=['dhome','ddone'];render()},300);return}S.codeErr=true;S.code=''}render();return}
 if(d.act)act(d.act)});
function act(a){switch(a){
  case 'freeReq':Object.assign(S.draft,{free:true,pm:'libre',price:Math.round(S.cfg.forf[S.draft.cat]*1.1),other:false,desc:S.q||''});go('details');break;
 case 'open':openApp();break;case 'back':back();break;case 'closeOv':closeOv();break;
 case 'onbNext':if(S.onb<2){S.onb++;render()}else go('phone');break;
 case 'sendCode':S.otp=['','','',''];go('otp');break;
 case 'otpFill':S.otp=['2','5','8','0'];render();break;case 'otpResend':toast('Nouveau code envoyé');break;
 case 'otpOk':go('profile');break;
 case 'locAsk':render();break;
 case 'locOk':closeOv();toast(S.role==='dem'?'Bienvenue sur Entraide, '+S.name:'Bienvenue Karim · passez en ligne quand vous voulez');reset(S.role==='dem'?'home':'dhome');break;
 case 'vid':S.draft.vid=!S.draft.vid;render();break;
 case 'other':S.draft.other=true;render();setTimeout(()=>{const i=$('#f_price');if(i)i.focus()},50);break;
 case 'addPh':toast('Ouverture de l\'appareil photo (démo)');break;
 case 'payMethods':toast('Moyens de paiement : '+(os==='ios'?'Apple Pay':'Google Pay')+', Visa •••• 4242');break;
 case 'playVid':{let p=0;ov(`<div class="vview"><img src="${CPH[S.draft.cat]}" alt=""><div class="vbar"><i id="vb"></i></div><button class="vx" data-act="closeOv" aria-label="Fermer">✕</button></div>`);const t=setInterval(()=>{p++;const b=$('#vb');if(!b){clearInterval(t);return}b.style.width=p/120*100+'%';if(p>=120){clearInterval(t);closeOv()}},100)}break;
 case 'paySheet':ov(`<div class="scrim"><div class="bsheet" style="padding-bottom:${dev.bot+18}px"><div class="hdl"></div><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">${os==='ios'?'Apple Pay':'Google Pay'}</b><button class="lk" data-act="closeOv">Annuler</button></div>
  <div class="row"><span class="ic sq" style="background:#000;color:#fff">${ico('card')}</span><span class="k"><span class="t">Visa •••• 4242</span><small>Sarah Martin</small></span></div><div class="row"><span class="k">Payer à ENTRAIDE</span><b>${fe(PRICE())}</b></div>
  <p class="m xs" style="margin:0">Montant autorisé maintenant, débité uniquement après votre code de fin.</p><button class="paybtn" data-act="payGo">${os==='ios'?'Confirmer avec Face ID':'Continuer'}</button></div></div>`);break;
 case 'payGo':ov(`<div class="scrim c"><div style="background:#fff;border-radius:18px;padding:28px;text-align:center;width:210px;margin:0 auto" id="pp"><div class="spin"></div><div style="margin-top:14px;font-weight:600">Autorisation…</div></div></div>`);
  setTimeout(()=>{const p=$('#pp');if(p)p.innerHTML='<div class="okc" style="width:60px;height:60px"><svg viewBox="0 0 24 24" style="width:32px;height:32px"><path d="M5 12l5 5L19 7"/></svg></div><div style="margin-top:14px;font-weight:600">Paiement bloqué</div>'},1000);
  setTimeout(()=>{closeOv();const id=Date.now();S.cur={id,h:null,plan:PLAN(),when:WHENT(),started:false};S.prop=0;S.phase=0;S.attempts=[];S.wt=0;
   S.reqs.unshift({id,t:S.draft.desc.split(/[,.]/)[0].slice(0,38)||CN(S.draft.cat),cat:S.draft.cat,price:PRICE(),h:null,st:'on',d:PLAN()?WHENT(true):'Aujourd\'hui · 14:02',tip:0});S.stack=['home','search'];render()},1900);break;
 case 'accept':accept();break;case 'refuse':miss('refuse');break;
 case 'noresp':{clearT();let n=S.left;const t=setInterval(()=>{n=Math.max(0,n-3);S.left=n;const e=$('#cd');if(e)e.textContent=n;const r=$('#rg');if(r)r.style.strokeDashoffset=176*(1-n/S.cfg.delay);if(n<=0){clearInterval(t);if(tp()==='search')miss('noresp')}},60)}break;
 case 'retry':{const r=S.reqs.find(x=>x.id===S.cur.id);r.st='on';S.prop=0;S.phase=0;S.attempts=[];render()}break;
 case 'homeAfterFail':S.cur=null;S.phase=0;reset('home');break;
 case 'cancelReq':{clearT();const r=S.reqs.find(x=>x.id===S.cur.id);r.st='cancel';S.cur=null;toast('Demande annulée · '+fe(r.price)+' remboursés');reset('home')}break;
 case 'cancelTrip':ov(`<div class="scrim"><div class="bsheet" style="padding-bottom:${dev.bot+18}px"><div class="hdl"></div><h2 class="h2">Annuler la mission ?</h2><p class="m" style="margin:0">${curH().n.split(' ')[0]} est déjà en route. Des frais d'annulation de 5,00 € peuvent s'appliquer, le reste vous est remboursé.</p><button class="btn" data-act="closeOv">Garder la mission</button><button class="btn sec" data-act="cancelTripGo">Annuler la mission</button></div></div>`);break;
 case 'cancelTripGo':{closeOv();clearT();const r=S.reqs.find(x=>x.id===S.cur.id);r.st='cancel';S.cur=null;toast('Mission annulée · '+fe(r.price-5)+' remboursés');reset('home')}break;
 case 'openCur':go(S.cur&&S.cur.h?(S.cur.plan&&!S.cur.started?'booked':'trip'):'search');break;
 case 'dayJ':S.cur.started=true;S.eta=6;S.ms='route';{const h=curH();ov(`<button class="notif" style="top:${dev.sb}px" data-act="closeOv">${APPICON(38,9)}<span><b>C'est aujourd'hui</b><br>${h.n} est en route · arrivée dans 6 min</span></button>`);setTimeout(closeOv,3200)}S.stack=['home','trip'];render();break;
 case 'reslot':{const c=S.cur;S.stack=['home','booked','details'];render();toast('Choisissez un nouveau créneau');}break;
 case 'cancelPlan':{const r=S.reqs.find(x=>x.id===S.cur.id);if(r)r.st='cancel';S.cur=null;S.stack=['home'];render();toast('Mission annulée · '+fe(r?r.price:0)+' remboursés')}break;
 case 'skipEta':S.eta=1;render();break;case 'startWork':S.ms='work';S.wt=0;render();break;
 case 'call':toast('Appel via un numéro relais masqué');break;
 case 'pinDone':clearT();S.stack=['rate'];render();break;
 case 'rateSkip':case 'rateDone':{const r=S.reqs.find(x=>S.cur&&x.id===S.cur.id);if(r){r.st='done';r.rate=S.stars;r.tip=a==='rateDone'?S.tip:0;r.d='Aujourd\'hui · 14:58';S.rid=r.id}S.cur=null;toast('Merci ! '+(a==='rateDone'&&S.tip?fe(S.tip)+' de pourboire envoyés':'Avis enregistré'));S.stack=['home','receipt'];render()}break;
 case 'receiptPdf':toast('Reçu PDF envoyé à '+S.mail);break;
 case 'problem':toast('Le support Entraide vous répond sous 15 min');break;
 case 'soon':toast('Écran prévu dans la version finale');break;
 case 'swap':S.role=S.role==='dem'?'aid':'dem';toast(S.role==='aid'?'Mode aidant':'Mode demandeur');reset(S.role==='dem'?'home':'dhome');break;
 case 'logout':S.onb=0;reset('phone');break;
 case 'goOn':S.online=true;toast('Vous êtes en ligne');render();break;
 case 'goOff':S.online=false;S.dstep='';toast('Vous êtes hors ligne');render();break;
 case 'dAccept':clearT();S.dstep='nav';S.stack=['dhome','dnav'];render();break;
 case 'dRefuse':clearT();S.dstep='';S.doff++;toast('Refusée · la mission est proposée à l\'aidant suivant');S.stack=['dhome'];render();break;
 case 'dArrive':S.dstep='arrived';toast('Julie est prévenue de votre arrivée');render();break;
 case 'dStart':S.dstep='work';S.wt=0;render();break;
 case 'dEnd':S.code='';S.codeErr=false;go('dcode');break;
 case 'dCancel':toast('Mission rendue · proposée à un autre aidant');S.dstep='';S.stack=['dhome'];render();break;
 case 'dFinish':{const n=NET(45);S.gains=Math.round((S.gains+n)*100)/100;S.week[6]=Math.round((S.week[6]+n)*100)/100;S.hist.unshift(['Fixer 3 étagères','Aujourd\'hui',n,'brico']);S.dstep='';S.online=true;reset('dhome')}break;
 case 'payout':toast(fe(S.gains)+' virés · arrivée sous 30 min');S.gains=0;render();break;
}}

/* Fermer les feuilles du bas : toucher le fond assombri ou glisser vers le bas */
function dropSheet(sh){if(!sh)return closeOv();sh.style.transition='transform .22s ease';sh.style.transform='translateY(110%)';const s=sh.closest('.scrim');if(s){s.style.transition='background .22s';s.style.background='transparent'}setTimeout(closeOv,220)}
$('#ov').addEventListener('click',e=>{const s=e.target;if(s.classList&&s.classList.contains('scrim')&&s.querySelector('.bsheet'))dropSheet(s.querySelector('.bsheet'))});
(()=>{let y0=null,sh=null;const O=$('#ov');
 O.addEventListener('pointerdown',e=>{const b=e.target.closest('.bsheet');if(!b||e.target.closest('button,input,textarea'))return;sh=b;y0=e.clientY;b.style.transition='none';b.setPointerCapture&&b.setPointerCapture(e.pointerId)});
 O.addEventListener('pointermove',e=>{if(y0===null)return;const d=Math.max(0,(e.clientY-y0)/(window.__sc||1));sh.style.transform=`translateY(${d}px)`});
 const up=e=>{if(y0===null)return;const d=(e.clientY-y0);y0=null;if(d>60)dropSheet(sh);else{sh.style.transition='transform .2s';sh.style.transform=''}};
 O.addEventListener('pointerup',up);O.addEventListener('pointercancel',up)})();
