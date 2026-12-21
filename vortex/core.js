/* État partagé entre l'app membre et l'admin, navigation, actions, SMS, paiements */
const KEY='vortex-demo';
let S=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===3&&s.day===dkey(new Date()))return s}catch(e){}return seed()})();
let saveT;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},80)};
const V={view:'ios',mode:'home',st:[{n:'welcome',p:{}}],F:{},sheet:null,ob:0,adm:'dash',admF:{}};
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=(n,s=22)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const img=n=>`img/${n}.jpg`;
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const fd=(t,o={weekday:'long',day:'numeric',month:'long'})=>new Date(t).toLocaleDateString('fr-FR',o);
const fs=t=>fd(t,{day:'numeric',month:'short'}), fy=t=>fd(t,{day:'numeric',month:'long',year:'numeric'});
const hm=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}).replace(':',' h ');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const rel=t=>{const d=Math.round((new Date(t).setHours(0,0,0,0)-today0())/DAY);return d===0?'Aujourd\'hui':d===1?'Demain':d===-1?'Hier':cap(fd(t,{weekday:'long',day:'numeric',month:'short'}))};
const me=()=>S.members.find(m=>m.id===S.me), mem=id=>S.members.find(m=>m.id===id);
const full=m=>m.fn+' '+m.ln, plan=id=>S.plans.find(p=>p.id===id), prog=id=>PROGRAMS.find(p=>p.id===id);
const ava=(m,s=44)=>m.av?`<img class="av" src="${img(m.av)}" alt="" style="width:${s}px;height:${s}px">`:`<span class="av ini" style="width:${s}px;height:${s}px;font-size:${s*.38}px">${esc((m.fn[0]||'')+(m.ln[0]||''))}</span>`;
const logoT=(s=22)=>`<span class="wm" style="font-size:${s}px" aria-label="Vortex">V<img src="img/vortex.png" alt="">RTEX</span>`;
const act=m=>!!m&&!!m.plan&&(m.status==='actif'||m.status==='résilié');
const canCoach=m=>act(m)&&['power','infinity','etu'].includes(m.plan);
const btn=(l,a,c='')=>`<button class="btn ${c}" data-a="${a}">${l}</button>`;
const planP=(p,per)=>per==='y'?p.m*10:p.m;
const feed=(k,x)=>{S.feed.unshift({at:Date.now(),k,x});S.feed.length>60&&S.feed.pop()};

/* ---------- navigation ---------- */
const P={}, A={};
const top_=()=>V.st[V.st.length-1];
const TABS=[['home','Accueil','house'],['plan','Cours','calendar-days'],['pass','Pass','qr-code'],['coach','Coaching','dumbbell'],['me','Profil','user-round']];
const isTab=()=>V.st.length===1&&TABS.some(t=>t[0]===top_().n);
function go(n,p={},dir='fwd'){V.sheet=null;V.st.push({n,p});paint(dir)}
function back(){if(V.st.length>1){V.st.pop();V.sheet=null;paint('back')}else if(!isTab()&&S.me)tab('home');else homeScreen()}
function tab(n){V.sheet=null;V.st=[{n,p:{}}];paint('fade')}
function reset2(n,p={}){V.sheet=null;V.st=[{n,p}];paint('fwd')}
function homeScreen(){V.mode='home';V.sheet=null;drawPhone()}
function sheet(html){V.sheet=html;drawSheet()}
A.go=a=>{const[n,...r]=a.split('|');go(n,r.length?{id:r[0],x:r[1]}:{})};
A.back=back;A.tab=tab;A.close=()=>{V.sheet=null;drawSheet()};
A.toast=t=>toast(t);
function toast(t){const o=$('#toast');if(!o)return;o.textContent=t;o.className='on';clearTimeout(o._t);o._t=setTimeout(()=>o.className='',2400)}

/* ---------- SMS et notifications ---------- */
function banner(b){const o=$('#ban');if(!o||V.view==='admin'){V.pending=b;return}
 o.innerHTML=`<button class="nb" data-a="${b.a}"><span class="nbi ${b.k}">${b.k==='sms'?I('message-circle',22):'<img src="img/icon.jpg" alt="">'}</span><span class="nbt"><b>${esc(b.t)}<em>maintenant</em></b><span>${esc(b.x)}</span></span></button>`;
 o.className='on';clearTimeout(o._t);o._t=setTimeout(()=>o.className='',b.code?4500:5200)}
function sms(x,o={}){const to=o.to||S.me||'new';S.sms.push({at:Date.now(),x,to,rd:0});save();
 if(to===(S.me||'new'))setTimeout(()=>{banner({k:'sms',t:'VORTEX',x,a:o.code?'fillotp':'opensms',code:o.code});if(o.code&&top_().n==='otp'){V.hint=o.code;paint()}},o.d??1100)}
function push(t,x,a='go:notifs',to=S.me){S.notifs.unshift({at:Date.now(),t,x,to,rd:0});save();if(to===S.me)setTimeout(()=>banner({k:'app',t,x,a}),900)}
A.opensms=()=>{V.mode='sms';$('#ban').className='';drawPhone()};
A.openapp=()=>{V.mode='app';drawPhone(1)};

/* ---------- code reçu par SMS ---------- */
function askOtp(o){const code=String(100000+Math.floor(Math.random()*9e5));V.otp={...o,code,val:'',err:0};V.hint='';
 sms(o.why==='pay'?`${code} est votre code pour valider le paiement de ${eur(o.amount)} chez Vortex Sport. Ne le partagez avec personne.`:`${code} est votre code Vortex Sport. Ne le partagez avec personne.`,{code,d:1500});go('otp')}
P.otp=()=>{const o=V.otp;return pg({back:1,t:o.why==='pay'?'Paiement sécurisé':'',body:`<div class="pad otp">
 <h1>${o.why==='pay'?'Validez votre paiement':'Entrez le code reçu par SMS'}</h1>
 <p class="mut">Envoyé au ${esc(o.tel)}.${o.why==='pay'?` Montant : <b>${eur(o.amount)}</b>.`:''}</p>
 <div class="boxes ${o.err?'err':''}">${[0,1,2,3,4,5].map(i=>`<i class="${i===o.val.length?'cur':''}">${o.val[i]||''}</i>`).join('')}</div>
 ${o.err?'<p class="errt">Ce code ne correspond pas. Vérifiez le SMS et réessayez.</p>':''}
 <button class="tl" data-a="resend">Renvoyer un code</button></div>`,foot:`<div class="kp">${V.hint?`<button class="hint" data-a="fillotp">Code de Messages<b>${V.hint}</b></button>`:'<span class="hint off">En attente du SMS</span>'}
 <div class="keys">${[1,2,3,4,5,6,7,8,9,'',0,'x'].map(k=>k===''?'<span></span>':`<button data-a="key:${k}" ${k==='x'?'aria-label="Effacer"':''}>${k==='x'?I('arrow-left',22):k}</button>`).join('')}</div></div>`,cls:'nofoot'})};
A.key=k=>{const o=V.otp;o.err=0;if(k==='x')o.val=o.val.slice(0,-1);else if(o.val.length<6)o.val+=k;paint();if(o.val.length===6)setTimeout(chk,280)};
A.fillotp=()=>{if(top_().n!=='otp')return A.opensms();V.mode!=='app'&&(V.mode='app',drawPhone());$('#ban').className='';V.otp.val=V.otp.code;V.otp.err=0;paint();setTimeout(chk,420)};
A.resend=()=>{const o=V.otp;V.st.pop();askOtp(o);toast('Nouveau code envoyé')};
function chk(){const o=V.otp;if(!o||o.val.length<6)return;if(o.val===o.code){V.otp=null;$('#ban').className='';o.next()}else{o.val='';o.err=1;paint()}}

/* ---------- paiement ---------- */
function checkout(c){V.co={promo:'',off:0,m:'wallet',ok:0,...c};go('checkout')}
const coT=()=>{const c=V.co;return Math.round((c.amount-c.off)*100)/100};
function pay(){const c=V.co,m=me();
 if(!c.ok)return toast('Acceptez les conditions pour continuer');
 if(c.m==='wallet')return sheet(`<div class="wal"><div class="walh">${V.view==='ios'?'Apple Pay':'Google Pay'}<button data-a="close" aria-label="Fermer">${I('x',20)}</button></div>
  <div class="rowl"><span>Vortex Sport</span><b>${eur(coT())}</b></div><div class="rowl"><span>Carte</span><b>Visa •••• 4242</b></div>
  <button class="fid" data-a="wpay">${I(V.view==='ios'?'scan-face':'fingerprint',54)}<span>${V.view==='ios'?'Touchez pour confirmer avec Face ID':'Touchez pour confirmer avec votre empreinte'}</span></button></div>`);
 if(c.m==='card'){const f=V.F;if((f.cn||'').replace(/\s/g,'').length<16)return toast('Numéro de carte incomplet');if((f.cx||'').length<5||(f.cv||'').length<3)return toast('Vérifiez la date et le code de sécurité');
  return askOtp({tel:m.tel,why:'pay',amount:coT(),next:()=>{V.st.pop();finalize('Carte')}})}
 finalize('Prélèvement')}
A.pay=pay;
A.wpay=()=>{const f=$('.fid');f.classList.add('ok');f.querySelector('span').textContent='Paiement accepté';setTimeout(()=>finalize(V.view==='ios'?'Apple Pay':'Google Pay'),1000)};
function finalize(mth){const c=V.co,m=me(),a=coT();const id='F-'+S.num++;
 S.pays.unshift({id,u:m.id,l:c.label,a,at:Date.now(),m:mth,s:'payé'});feed('pay',`Paiement de ${eur(a)} : ${full(m)}, ${c.label}`);
 let x='';
 if(c.type==='plan'){const d=new Date();c.per==='y'?d.setFullYear(d.getFullYear()+1):d.setMonth(d.getMonth()+1);const chg=m.plan;Object.assign(m,{plan:c.id,per:c.per,status:'actif',next:+d,pt:c.id==='infinity'?2:m.pt,card:mth});if(!m.prog&&m.reco&&canCoach(m))m.prog=m.reco;if(!m.since)m.since=Date.now();
  x=`Bienvenue chez Vortex Sport ! Votre abonnement ${plan(c.id).n} est actif. Prochain paiement le ${fy(d)}. Votre pass est prêt dans l'app.`;if(chg)x=`Votre abonnement ${plan(c.id).n} est actif. Prochain paiement le ${fy(d)}. Vortex Sport`}
 if(c.type==='entry'){m.credits+=c.q;x=`Paiement confirmé : ${c.label}, ${eur(a)}. Il vous reste ${m.credits} entrée${m.credits>1?'s':''}. À tout de suite chez Vortex Sport.`}
 if(c.type==='pt'){m.books.push({k:'pt',c:c.coach,at:c.at,id});x=`Séance avec ${COACHES[c.coach].n} confirmée ${rel(c.at).toLowerCase()} à ${hm(c.at)}. Vortex Sport`;feed('book',`Séance coach réservée : ${full(m)} avec ${COACHES[c.coach].n}`)}
 if(c.type==='class'){doBook(c.cid,0);x=`Réservation confirmée : ${c.label}. Vortex Sport`}
 if(c.type==='due'){m.status='actif';const d=new Date();d.setMonth(d.getMonth()+1);m.next=+d;const o=S.pays.find(p=>p.u===m.id&&p.s==='échoué');if(o)o.s='régularisé';x=`Merci, votre paiement de ${eur(a)} est bien reçu. Votre accès au club est rétabli. Vortex Sport`}
 if(c.type==='shop'){m.cart.forEach(i=>{const p=S.shop.find(s=>s.id===i.id);p.st=Math.max(0,p.st-i.q)});m.cart=[];x=`Commande ${id} confirmée. Elle vous attend à l'accueil du club dès demain. Vortex Sport`}
 if(m.ntf.sms)sms(x,{d:1600});save();
 V.st=[{n:'home',p:{}}];V.F={};go('paid',{id,type:c.type})}
function doBook(cid,credit){const m=me(),c=S.classes.find(k=>k.id===cid);c.bk++;if(credit)m.credits--;m.books.push({k:'cl',id:cid,cr:credit?1:0});feed('book',`Cours réservé : ${full(m)}, ${CTYPES[c.t].n} ${rel(c.at).toLowerCase()} à ${hm(c.at)}`);save()}
function gate(m,manual){
 let ok=1,why='';const h=new Date().getHours();
 if(m.plan&&m.status==='impayé'){ok=0;why='Un paiement est en attente. Régularisez-le dans l\'app.'}
 else if(m.plan&&m.status==='pause'){ok=0;why='L\'abonnement est en pause.'}
 else if(act(m)){if(m.plan==='start'&&(h<9||h>=16)&&!manual){ok=0;why='L\'abonnement Start donne accès de 9 h à 16 h.'}}
 else if(m.credits>0){m.credits--;why=`Il reste ${m.credits} entrée${m.credits>1?'s':''} sur le carnet.`}
 else{ok=0;why='Aucun abonnement ni entrée disponible.'}
 if(ok){m.visits.unshift(Date.now());feed('in','Entrée validée : '+full(m))}else feed('no','Accès refusé : '+full(m));save();return{ok,why}}

/* ---------- gabarit de page ---------- */
function pg({t='',back:b,right='',body,foot='',cls='',over}){return`<div class="hd ${over?'over':''}">${b?`<button class="ib" data-a="back" aria-label="Retour">${I(V.view==='ios'?'chevron-left':'arrow-left',24)}</button>`:'<span class="ib"></span>'}<b>${t}</b><span class="hr">${right||'<span class="ib"></span>'}</span></div><div class="scroll ${cls}">${body}</div>${foot?`<div class="foot">${foot}</div>`:''}`}
const fld=(k,l,o={})=>`<label class="fl"><span>${l}</span><input id="f-${k}" data-f="${k}" type="${o.t||'text'}" value="${esc(V.F[k]??o.v??'')}" placeholder="${esc(o.ph||'')}" ${o.im?`inputmode="${o.im}"`:''} autocomplete="off">${o.x||''}</label>`;
const row=(ic,t,s,a,r='')=>`<button class="li" data-a="${a}">${ic?`<span class="lic">${I(ic,20)}</span>`:''}<span class="lt"><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${r||I('chevron-right',18)}</button>`;
const sw=(on,a)=>`<button class="sw ${on?'on':''}" role="switch" aria-checked="${!!on}" data-a="${a}"><i></i></button>`;
const bars=(v,l,o={})=>{const m=Math.max(...v,1);return`<div class="bars" style="height:${o.h||110}px">${v.map((x,i)=>`<div class="${i===o.hi?'hi':''}"><i style="height:calc((100% - 24px)*${Math.max(.03,x/m)})"></i><small>${l[i]}</small></div>`).join('')}</div>`};
const line=(v,l,u='')=>{const a=Math.min(...v),b=Math.max(...v),r=(b-a)||1,W=320,H=120,n=v.length-1||1,pt=v.map((x,i)=>[14+i*(W-28)/n,22+(1-(x-a)/r)*(H-50)]);return`<svg class="line" viewBox="0 0 ${W} ${H}" role="img" aria-label="Évolution de ${v[0]} à ${v[v.length-1]} ${u}"><polyline points="${pt.map(p=>p.join()).join(' ')}"/>${pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===n?6:3.5}"/>`).join('')}<text x="${pt[0][0]-6}" y="${pt[0][1]-11}">${String(v[0]).replace('.',',')}</text><text x="${pt[n]?pt[n][0]+8:0}" y="${pt[n]?pt[n][1]-12:0}" text-anchor="end" class="b">${String(v[v.length-1]).replace('.',',')} ${u}</text></svg>`};
