'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let os='ios',dev,T=[];
const DEV={
 ios:[
  {id:'i16pm',n:'iPhone 16 Pro Max',w:440,h:956,r:62,cut:'island',sb:59,bot:34,bz:13,ti:1},
  {id:'i16p',n:'iPhone 16 Pro',w:402,h:874,r:58,cut:'island',sb:59,bot:34,bz:12,ti:1},
  {id:'i15',n:'iPhone 15',w:393,h:852,r:55,cut:'island',sb:54,bot:34,bz:12},
  {id:'i13',n:'iPhone 13',w:390,h:844,r:47,cut:'notch',sb:47,bot:34,bz:12},
  {id:'ise',n:'iPhone SE',w:375,h:667,r:0,cut:'se',sb:20,bot:0,bz:14}],
 and:[
  {id:'s24u',n:'Samsung Galaxy S24 Ultra',w:384,h:824,r:16,cut:'hole',sb:34,bot:22,bz:9},
  {id:'s24',n:'Samsung Galaxy S24',w:360,h:780,r:38,cut:'hole',sb:34,bot:22,bz:10},
  {id:'p9',n:'Google Pixel 9',w:412,h:915,r:44,cut:'hole',sb:38,bot:22,bz:12},
  {id:'a55',n:'Samsung Galaxy A55',w:412,h:892,r:34,cut:'hole',sb:36,bot:22,bz:12}]};
dev=DEV.ios[1];
const LOGO=`<svg viewBox="0 0 48 48"><text x="24" y="35" text-anchor="middle" font-family="Inter Tight,Inter,Arial" font-weight="800" font-size="34" fill="#fff">e</text><circle cx="35.5" cy="14" r="4" fill="#1fbf6a"/></svg>`;
const APPICON=(sz,rad)=>`<span class="appicon" style="width:${sz}px;height:${sz}px;border-radius:${rad}px">${LOGO.replace('<svg ','<svg style="width:'+Math.round(sz*.78)+'px;height:'+Math.round(sz*.78)+'px" ')}</span>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clearT=()=>{T.forEach(clearTimeout);T.forEach(clearInterval);T=[]};
const later=(f,ms)=>T.push(setTimeout(f,ms));
const every=(f,ms)=>T.push(setInterval(f,ms));
const fe=v=>(Math.round(v*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
function buildDevice(){
 const d=$('#dev'),s=$('#scr'),bz=dev.bz,se=dev.cut==='se';
 const W=dev.w+bz*2,H=dev.h+bz*2+(se?140:0);
 d.className='dev'+(dev.ti?' ti':'');
 Object.assign(d.style,{width:W+'px',height:H+'px',borderRadius:(se?56:dev.r+bz)+'px'});
 Object.assign(s.style,{left:bz+'px',top:(se?70+bz:bz)+'px',width:dev.w+'px',height:dev.h+'px',borderRadius:dev.r+'px'});
 d.querySelectorAll('.cut,.side-btn,.homebtn').forEach(e=>e.remove());
 const add=(cls,st,parent=d)=>{const e=document.createElement('div');e.className=cls;Object.assign(e.style,st);parent.appendChild(e);return e};
 if(dev.cut==='island')add('cut',{width:'124px',height:'36px',borderRadius:'20px',top:'11px',left:'50%',transform:'translateX(-50%)'},s);
 if(dev.cut==='notch')add('cut',{width:'162px',height:'32px',borderRadius:'0 0 20px 20px',top:'0',left:'50%',transform:'translateX(-50%)'},s);
 if(dev.cut==='hole')add('cut',{width:'12px',height:'12px',borderRadius:'50%',top:'12px',left:'50%',transform:'translateX(-50%)'},s);
 if(se){const h=add('homebtn',{bottom:'16px'});h.title='Écran d\'accueil';h.onclick=goHome;add('cut',{width:'50px',height:'6px',borderRadius:'3px',top:'40px',left:'50%',transform:'translateX(-50%)',background:'#2a2a2a'},d)}
 const sideL=os==='ios'?[[160,32],[220,60],[290,60]]:[];const sideR=os==='ios'?[[230,96]]:[[180,90],[300,56]];
 sideL.forEach(([t,h])=>add('side-btn',{left:'-4px',top:t+'px',width:'4px',height:h+'px'}));
 sideR.forEach(([t,h])=>add('side-btn',{right:'-4px',top:t+'px',width:'4px',height:h+'px'}));
 $('#gest').style.display=se?'none':'block';
 $('#gest').style.width=os==='and'?'110px':'134px';
 s.className='scr os-'+os;
 fit();render();
}
function fit(){const se=dev.cut==='se',W=dev.w+dev.bz*2,H=dev.h+dev.bz*2+(se?140:0);const bt=document.querySelector('.bar').offsetHeight+6;document.documentElement.style.setProperty('--bt',bt+'px');
 const s=Math.min(1,(innerHeight-bt-14)/H,(innerWidth-24)/W);const h=$('#holder');h.style.transform=`scale(${s})`;h.style.height=H*s+'px';const wh=$('#wholder');if(wh){const ws=Math.min(1,(innerHeight-bt-14)/842,(innerWidth-24)/1420);wh.style.transform=`scale(${ws})`;wh.style.height=842*ws+'px'}}
addEventListener('resize',()=>fit());
function statusBar(light){
 const sb=$('#sb'),t='9:41';
 const bat=`<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="2" y="2" width="18" height="9" rx="2" fill="currentColor"/><rect x="24.5" y="4" width="1.8" height="5" rx="1" fill="currentColor" fill-opacity=".5"/></svg>`;
 const sig=`<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>`;
 const wifi=`<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5l2.4-2.9a3.6 3.6 0 0 0-4.8 0zM3.6 6.3a6.6 6.6 0 0 1 8.8 0l1.6-1.9a9.2 9.2 0 0 0-12 0zM.4 2.6a11.6 11.6 0 0 1 15.2 0" fill="currentColor"/></svg>`;
 sb.className='sb'+(light?' light':'');
 if(os==='ios'){const isl=dev.cut==='island',se=dev.cut==='se';
  sb.style.height=dev.sb+'px';sb.style.padding=se?'0 8px':isl?'0 30px 0 38px':'0 24px 0 30px';sb.style.fontSize=se?'12px':'16px';sb.style.fontFamily='-apple-system,Inter,sans-serif';
  sb.style.alignItems=se?'center':isl?'center':'flex-start';sb.style.paddingTop=se?'0':isl?'2px':'14px';
  sb.innerHTML=se?`<span style="display:flex;gap:4px;align-items:center">${sig}${wifi}</span><span>${t}</span><span>100 % ${bat}</span>`:`<span>${t}</span><span style="display:flex;gap:6px;align-items:center">${sig}${wifi}${bat}</span>`}
 else{sb.style.height=dev.sb+'px';sb.style.padding='0 20px';sb.style.paddingTop='4px';sb.style.fontSize='13px';sb.style.fontFamily='Roboto,sans-serif';sb.style.alignItems='center';sb.style.fontWeight='500';
  sb.innerHTML=`<span>${t}</span><span style="display:flex;gap:6px;align-items:center">${wifi}${sig}<svg width="9" height="14" viewBox="0 0 9 14"><rect x="1" y="1.5" width="7" height="12" rx="1.5" fill="currentColor"/><rect x="3" y="0" width="3" height="2" fill="currentColor"/></svg> 89 %</span>`}
}


function renderLauncher(v){statusBar(1);$('#gest').className='gest light';
  const G={phone:'<path d="M6.6 3.5h3l1.6 4.3-2 1.3a10.5 10.5 0 0 0 5.7 5.7l1.3-2 4.3 1.6v3a2 2 0 0 1-2.1 2A17 17 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z" fill="#fff"/>',
   msg:'<path d="M12 4C7 4 3 7.3 3 11.4c0 2.3 1.3 4.4 3.3 5.8L5.6 20l3.6-1.9c.9.2 1.8.3 2.8.3 5 0 9-3.3 9-7.4S17 4 12 4z" fill="#fff"/>',
   mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="#fff"/><path d="M4 7l8 6 8-6" fill="none" stroke="#2d8cf0" stroke-width="1.8"/>',
   cam:'<rect x="3" y="7" width="18" height="12.5" rx="3" fill="#2c2c2e"/><circle cx="12" cy="13.2" r="4" fill="#5b5b60"/><circle cx="12" cy="13.2" r="2.4" fill="#1c1c1e"/><rect x="8.5" y="4.5" width="7" height="3" rx="1" fill="#2c2c2e"/>',
   gal:'<rect x="4" y="4" width="16" height="16" rx="3" fill="#fff"/><circle cx="9" cy="9.5" r="2" fill="#ffb340"/><path d="M5 18l4.5-5 3 3 2.5-2.5L19 18z" fill="#34c759"/>',
   map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z" fill="#fff"/><path d="M9 4v13.5M15 6.5V20" stroke="#d6d6db" stroke-width="1.2"/><path d="M12 15.5s-3-2.7-3-5a3 3 0 0 1 6 0c0 2.3-3 5-3 5z" fill="#ff3b30"/>',
   wea:'<circle cx="9" cy="9" r="3.6" fill="#ffd60a"/><path d="M8 19h9.5a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.4-1.3A4.2 4.2 0 0 0 8 19z" fill="#fff"/>',
   clock:'<circle cx="12" cy="12" r="8.5" fill="#fff"/><path d="M12 7v5l3.2 2" stroke="#1c1c1e" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
   cal:'<rect x="4" y="4.5" width="16" height="15.5" rx="3" fill="#fff"/><path d="M4 8.5h16" stroke="#ff3b30" stroke-width="3"/><text x="12" y="17.6" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Inter,Arial" fill="#1c1c1e">20</text>',
   notes:'<rect x="5" y="3.5" width="14" height="17" rx="2.5" fill="#fff"/><path d="M5 7h14" stroke="#ffcc00" stroke-width="3"/><path d="M8 11h8M8 14h8M8 17h5" stroke="#c7c7cc" stroke-width="1.3"/>',
   music:'<path d="M15.5 4v10.2a2.8 2.8 0 1 1-1.8-2.6V7.2L9.5 8.3v8a2.8 2.8 0 1 1-1.8-2.6V6.4z" fill="#fff"/>',
   set:'<circle cx="12" cy="12" r="7.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="2.4 1.6"/><circle cx="12" cy="12" r="3.2" fill="#fff"/>',
   wal:'<rect x="4" y="6" width="16" height="12" rx="2.5" fill="#fff"/><rect x="4" y="6" width="16" height="4" fill="#ff9f0a"/><rect x="4" y="9" width="16" height="3.5" fill="#34c759"/><rect x="4" y="12" width="16" height="3" fill="#0a84ff"/>',
   store:'<path d="M7 8h10l-1 11H8z" fill="#fff"/><path d="M9.5 8a2.5 2.5 0 0 1 5 0" stroke="#fff" stroke-width="1.6" fill="none"/>',
   files:'<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#fff"/>',
   web:'<circle cx="12" cy="12" r="8" fill="#fff"/><path d="M12 6l1.8 4.2L18 12l-4.2 1.8L12 18l-1.8-4.2L6 12l4.2-1.8z" fill="#ff3b30" opacity=".9"/>'};
  const IOS=[['Mail','mail','#53a8ff,#1f6fe5'],['Calendrier','cal','#ffffff,#f2f2f7'],['Galerie','gal','#f7f7fa,#e9e9ef'],['Appareil photo','cam','#e5e5ea,#a7a7ad'],['Plans','map','#7ed98a,#38b259'],['Météo','wea','#5ab8ff,#1d6fe0'],['Notes','notes','#fff6c9,#fde68a'],['Horloge','clock','#2c2c2e,#000000'],['Musique','music','#ff6b8a,#fb2d55'],['Portefeuille','wal','#2c2c2e,#000000'],['Fichiers','files','#5ab8ff,#1d6fe0'],['Réglages','set','#a1a1a6,#636366']];
  const DOCK=[['Téléphone','phone','#6ee07a,#26b34a'],['Navigateur','web','#e9f4ff,#9fcfff'],['Messages','msg','#6ee07a,#26b34a'],['Musique','music','#ff6b8a,#fb2d55']];
  const AND=[['Agenda','cal','#e8f0fe'],['Galerie','gal','#fce8e6'],['Maps','map','#e6f4ea'],['Météo','wea','#e8f0fe'],['Horloge','clock','#f1f3f4'],['Appareil photo','cam','#f1f3f4'],['Fichiers','files','#e8f0fe'],['Paramètres','set','#e8eaed']];
  const ANDD=[['Téléphone','phone','#e6f4ea'],['Messages','msg','#e8f0fe'],['Navigateur','web','#fce8e6'],['Musique','music','#fce8e6']];
  const ig=(a)=>`<button class="app"><i style="background:linear-gradient(180deg,${a[2]})"><svg viewBox="0 0 24 24">${a[1]==='cal'?G.cal:G[a[1]].replace(/#fff"/g,a[2].startsWith('#fff')||a[2].startsWith('#f7')||a[2].startsWith('#e5')?'#1c1c1e"':'#fff"')}</svg></i>${a[0]}</button>`;
  const ia=(a)=>`<button class="app"><i style="background:${a[2]}"><svg viewBox="0 0 24 24">${G[a[1]].replace(/fill="#fff"/g,'fill="#3c4043"').replace(/stroke="#fff"/g,'stroke="#3c4043"')}</svg></i>${a[0]}</button>`;
  const me=`<button class="app me" data-act="open"><i>${LOGO.replace('<svg ','<svg style="width:62%;height:62%" ')}</i>Entraide<span class="hint">Touchez pour ouvrir</span></button>`;
  v.innerHTML=os==='ios'?`<div class="launch ios"><div style="height:${dev.sb+14}px;flex:none"></div>
  <div class="wdg"><div class="w1"><b>Lyon</b><span class="big">7°</span><span>Nuageux</span><small>Max. 9° Min. 3°</small></div><div class="w2"><small>DIMANCHE</small><b>20</b><span class="ev">18:00 · Démo Entraide</span><span class="ev g">Toute la journée · Noël au marché</span></div></div>
  <div class="agrid">${IOS.slice(0,11).map(ig).join('')}${me}</div><div style="flex:1"></div>
  <div class="pill">Rechercher</div><div class="pdots"><i class="on"></i><i></i><i></i></div>
  <div class="dock">${DOCK.map(ig).join('')}</div><div style="height:${Math.max(dev.bot-10,8)}px;flex:none"></div></div>`
  :`<div class="launch and"><div style="height:${dev.sb+16}px;flex:none"></div>
  <div class="glance"><b>Dim. 20 déc.</b><span>☁ 7 °C · Lyon</span></div><div style="flex:1"></div>
  <div class="agrid">${AND.slice(0,7).map(ia).join('')}${me}</div><div style="height:26px"></div>
  <div class="dock">${ANDD.map(ia).join('')}</div>
  <div class="srchbar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3c4043" stroke-width="2.2"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><span>Rechercher</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3c4043" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></div><div style="height:${dev.bot+6}px;flex:none"></div></div>`;
  closeOv()}
