function fillModels(){$('#model').innerHTML=DEV[os].map(m=>`<option value="${m.id}" ${m.id===dev.id?'selected':''}>${m.n}</option>`).join('')}
function setOS(o){window.__trk&&__trk('vue',o==='web'?'admin':o==='ios'?'iphone':'android');['osI','osA','osW'].forEach((k,i)=>$('#'+k).classList.toggle('on',o===['ios','and','web'][i]));const w=o==='web';$('#model').style.display=w?'none':'';
 $('#pstage').style.display=w?'none':'grid';$('#wstage').style.display=w?'grid':'none';
 if(w){renderAdmin();fit();return}os=o;dev=DEV[o][1];fillModels();buildDevice()}
$('#osI').onclick=()=>setOS('ios');$('#osA').onclick=()=>setOS('and');$('#osW').onclick=()=>setOS('web');
$('#model').onchange=e=>{dev=DEV[os].find(m=>m.id===e.target.value);buildDevice()};
$('#reset').onclick=()=>{clearT();S=fresh();A=AS();closeOv();if($('#wstage').style.display==='grid')renderAdmin();else buildDevice()};
fillModels();buildDevice();
