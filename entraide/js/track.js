/* Suivi des visites (Microsoft Clarity) : renseigner l'ID du projet Clarity ci-dessous. */
(function(){
 var ID='zw4fpv20cp';                       // <- ID projet Clarity (ex. "abcd1234ef")
 if(!ID)return;
 (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",ID);
 var q=new URLSearchParams(location.search),who=q.get('p')||q.get('from');
 var C=function(){try{clarity.apply(null,arguments)}catch(e){}};
 if(who){C('identify',who,null,null,who);C('set','visiteur',who)}
 C('set','ecran_largeur',String(screen.width));
 window.__trk=function(kind,name){C('event',kind+':'+name);C('set','dernier_'+kind,name)};
})();
