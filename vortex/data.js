/* Données de démonstration Vortex Sport : toutes fictives */
const DAY=864e5, today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const dkey=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ago=(n,h=18,m=0)=>{const d=today0();d.setDate(d.getDate()-n);d.setHours(h,m);return +d};

const COACHES={
 marc:{n:'Marc Diallo',role:'Force et prise de masse',img:'k-marc',tags:['Musculation','Powerlifting','Reprise du sport'],bio:"Douze ans de salle, dont huit à encadrer des pratiquants de tous niveaux. Marc construit des progressions simples, mesurables et tenables.",dipl:'BPJEPS Activités de la forme'},
 sarah:{n:'Sarah Lemoine',role:'HIIT et perte de poids',img:'k-sarah',tags:['HIIT','Ride','Cross training'],bio:"Ancienne athlète de demi-fond. Sarah aime les séances courtes, intenses et bien préparées.",dipl:'BPJEPS Activités de la forme'},
 denis:{n:'Denis Moreau',role:'Boxe et cardio',img:'k-denis',tags:['Boxe','Cardio','Self-control'],bio:"Quinze ans de ring avant d'enseigner. Denis reprend chaque geste avec vous, du premier jab au travail aux paos.",dipl:'DEJEPS Boxe'},
 ines:{n:'Inès Haddad',role:'Jambes, fessiers et mobilité',img:'k-ines',tags:['Bas du corps','Mobilité','Pilates'],bio:"Inès associe renforcement et mobilité pour progresser longtemps sans se blesser.",dipl:'Licence STAPS'}
};
const EX={
 squat:{n:'Squat barre',mu:'Quadriceps, fessiers',grp:'Jambes',eq:'Barre et rack',d:'2:10',lv:'Intermédiaire',tips:['Pieds largeur des épaules, pointes légèrement ouvertes.','Descendez jusqu\'à ce que les cuisses soient parallèles au sol.','Gardez la poitrine haute et le dos neutre tout au long du mouvement.']},
 bench:{n:'Développé couché',mu:'Pectoraux, triceps',grp:'Haut du corps',eq:'Banc et barre',d:'1:55',lv:'Intermédiaire',tips:['Omoplates serrées et pieds bien ancrés au sol.','Amenez la barre au bas des pectoraux, coudes à 45 degrés.','Poussez en expirant, sans décoller les fessiers.']},
 pompes:{n:'Pompes',mu:'Pectoraux, gainage',grp:'Haut du corps',eq:'Sans matériel',d:'1:20',lv:'Débutant',tips:['Mains un peu plus larges que les épaules.','Corps aligné de la tête aux talons, abdos serrés.','Trop difficile ? Posez les genoux et gardez le dos droit.']},
 swing:{n:'Kettlebell swing',mu:'Fessiers, dos, cardio',grp:'Full body',eq:'Kettlebell',d:'1:45',lv:'Intermédiaire',tips:['Le mouvement part des hanches, les bras accompagnent.','Reculez les fessiers en gardant les tibias verticaux.','Contractez les fessiers en haut, sans cambrer.']},
 fente:{n:'Fentes haltères',mu:'Quadriceps, fessiers',grp:'Jambes',eq:'Haltères',d:'1:35',lv:'Débutant',tips:['Faites un grand pas pour garder le tibia avant vertical.','Descendez jusqu\'à 90 degrés aux deux genoux.','Poussez dans le talon avant pour remonter.']},
 press:{n:'Développé épaules',mu:'Épaules, triceps',grp:'Haut du corps',eq:'Haltères',d:'1:30',lv:'Débutant',tips:['Haltères à hauteur d\'épaules, poignets droits.','Poussez vers le plafond sans creuser le bas du dos.','Contrôlez la descente sur deux secondes.']}
};
const PROGRAMS=[
 {id:'masse',n:'Prise de masse',sub:'Gagnez en force et en volume avec les grands mouvements de base.',img:'p-masse',wk:8,per:4,lv:'Intermédiaire',coach:'marc',goal:'muscle',on:1,ses:[
  {n:'Haut du corps, force',min:55,kcal:420,ex:[['bench',4,8,60],['press',4,10,16],['pompes',3,15,0]]},
  {n:'Jambes, volume',min:60,kcal:510,ex:[['squat',5,5,80],['fente',3,12,14],['swing',3,15,16]]},
  {n:'Full body',min:50,kcal:450,ex:[['squat',3,8,70],['bench',3,8,55],['swing',3,15,16],['press',3,10,14]]}]},
 {id:'hiit',n:'Brûle-graisse',sub:'Des séances courtes et rythmées, trois fois par semaine.',img:'p-hiit',wk:6,per:3,lv:'Tous niveaux',coach:'sarah',goal:'poids',on:1,ses:[
  {n:'Circuit cardio',min:30,kcal:380,ex:[['swing',4,20,12],['pompes',4,12,0],['fente',4,16,8]]},
  {n:'Intervalles',min:28,kcal:360,ex:[['fente',4,16,0],['swing',5,15,12],['press',3,15,8]]}]},
 {id:'jambes',n:'Jambes et fessiers',sub:'Six semaines pour un bas du corps plus solide.',img:'p-jambes',wk:6,per:3,lv:'Intermédiaire',coach:'ines',goal:'muscle',on:1,ses:[
  {n:'Force du bas',min:50,kcal:470,ex:[['squat',5,6,65],['fente',4,10,12],['swing',4,15,16]]},
  {n:'Volume et endurance',min:45,kcal:430,ex:[['fente',4,14,10],['squat',4,12,45],['swing',3,20,12]]}]},
 {id:'reprise',n:'Reprise en douceur',sub:'Vous débutez ou vous revenez : on repart sur de bonnes bases.',img:'p-reprise',wk:4,per:2,lv:'Débutant',coach:'marc',goal:'forme',free:1,on:1,ses:[
  {n:'Découverte des mouvements',min:35,kcal:240,ex:[['pompes',3,8,0],['fente',3,10,0],['press',3,12,6]]},
  {n:'Bases du full body',min:40,kcal:280,ex:[['press',3,12,6],['swing',3,12,8],['pompes',3,8,0]]}]},
 {id:'boxe',n:'Cardio boxe',sub:'Explosivité, souffle et coordination avec Denis.',img:'c-boxe',wk:5,per:3,lv:'Tous niveaux',coach:'denis',goal:'poids',on:1,ses:[
  {n:'Explosivité',min:40,kcal:460,ex:[['pompes',4,15,0],['swing',4,15,16],['press',4,12,10]]}]},
 {id:'mob',n:'Mobilité',sub:'Retrouvez de l\'amplitude et récupérez mieux.',img:'p-mob',wk:4,per:5,lv:'Débutant',coach:'ines',goal:'forme',on:1,ses:[
  {n:'Hanches et chevilles',min:20,kcal:90,ex:[['fente',3,8,0],['pompes',2,8,0]]}]}
];
const PLANS=[
 {id:'start',n:'Start',m:24.9,line:'Pour s\'entraîner en journée',pts:['Accès de 9 h à 16 h, 7 j / 7','Plateau musculation et cardio','Suivi de progression dans l\'app','Sans engagement'],no:['Cours collectifs','Programmes et vidéos coaching']},
 {id:'power',n:'Power',m:39.9,line:'L\'accès complet',best:1,pts:['Accès illimité de 6 h à 23 h','Tous les cours collectifs','Tous les programmes et vidéos coaching','Sans engagement'],no:['Séances avec un coach']},
 {id:'infinity',n:'Infinity',m:59.9,line:'Power, avec un coach à vos côtés',pts:['Tout ce que contient Power','2 séances avec un coach par mois','Suivi nutrition personnalisé','1 invité offert par semaine','Accès à l\'espace récupération'],no:[]},
 {id:'etu',n:'Étudiant',m:29.9,line:'Power, pour les moins de 26 ans',pts:['Accès illimité de 6 h à 23 h','Tous les cours collectifs','Programmes et vidéos coaching','Justificatif demandé à l\'accueil'],no:[]}
];
const ENTRIES=[
 {id:'e1',n:'Entrée à l\'unité',q:1,p:12,l:'Valable 3 mois'},
 {id:'e5',n:'Carnet de 5 entrées',q:5,p:50,l:'10 € l\'entrée, valable 6 mois'},
 {id:'e10',n:'Carnet de 10 entrées',q:10,p:90,l:'9 € l\'entrée, valable 12 mois',best:1}
];
const SHOP=[
 {id:'shaker',n:'Shaker Vortex',p:9.9,st:34,l:'700 ml, sans BPA'},
 {id:'tshirt',n:'T-shirt technique',p:24.9,st:21,l:'Coupe droite, séchage rapide',sizes:['S','M','L','XL']},
 {id:'gants',n:'Gants d\'entraînement',p:19.9,st:12,l:'Maintien du poignet',sizes:['S','M','L']},
 {id:'serviette',n:'Serviette microfibre',p:14.9,st:40,l:'80 x 40 cm'}
];
const CTYPES={
 cross:{n:'Cross training',img:'c-cross',min:50,kcal:480,coach:'sarah',cap:18,room:'Zone fonctionnelle',d:'Un circuit complet en petits groupes : kettlebells, box, rameur. Chaque atelier s\'adapte à votre niveau.'},
 boxe:{n:'Boxe',img:'c-boxe',min:60,kcal:560,coach:'denis',cap:14,room:'Ring',d:'Technique, travail aux paos et renforcement. Gants prêtés pour la première séance.'},
 ride:{n:'Ride',img:'c-ride',min:45,kcal:520,coach:'sarah',cap:22,room:'Studio ride',d:'Quarante-cinq minutes de vélo dans le noir, au rythme de la musique.'},
 mob:{n:'Mobilité',img:'p-mob',min:40,kcal:140,coach:'ines',cap:16,room:'Studio calme',d:'Étirements actifs et respiration pour gagner en amplitude et mieux récupérer.'},
 leg:{n:'Jambes et fessiers',img:'p-jambes',min:45,kcal:430,coach:'ines',cap:16,room:'Plateau musculation',d:'Du renforcement ciblé, à la barre et aux haltères.'}
};
const WEEK=[['7:30','ride'],['12:15','cross'],['17:30','leg'],['18:30','boxe'],['19:30','cross'],['20:30','mob']];
const MEALS=[
 {id:'oats',n:'Porridge fruits rouges et banane',t:'Petit-déjeuner',k:420,p:18,g:62,l:11},
 {id:'bowl',n:'Bowl poulet, riz et avocat',t:'Déjeuner',k:640,p:46,g:58,l:22},
 {id:'yaourt',n:'Yaourt grec, noix et miel',t:'Collation',k:310,p:24,g:26,l:13},
 {id:'saumon',n:'Saumon, patate douce et haricots',t:'Dîner',k:580,p:41,g:44,l:24}
];
const NEWS=[
 {id:'n1',t:'Horaires de fin d\'année',b:'Le club ferme à 18 h les 24 et 31 décembre, et reste fermé les 25 décembre et 1er janvier. Les cours du soir sont avancés à midi.',img:'club'},
 {id:'n2',t:'Nouveau : le Ride arrive',b:'22 vélos, un studio plongé dans le noir et une bande-son montée pour chaque séance. Premier créneau tous les matins à 7 h 30.',img:'c-ride'}
];
const FAQ=[['Comment entrer dans le club ?','Ouvrez l\'onglet Pass et présentez le QR code devant le lecteur du portique. Il se renouvelle toutes les 30 secondes.'],['Puis-je annuler une réservation ?','Oui, gratuitement jusqu\'à 2 heures avant le cours, depuis Mes réservations.'],['Comment mettre mon abonnement en pause ?','Dans Profil, puis Mon abonnement. La pause dure un mois et peut être levée à tout moment.'],['Mes entrées sont-elles limitées dans le temps ?','Une entrée à l\'unité est valable 3 mois, un carnet de 5 entrées 6 mois, un carnet de 10 entrées 12 mois.']];

function mkMember(o){return Object.assign({plan:null,per:'m',status:'sans',credits:0,pt:0,visits:[],books:[],done:[],prog:null,goal:'forme',level:'Débutant',days:3,ntf:{sms:1,push:1,cours:1,news:0},water:2,meals:['oats'],weights:[],card:null,cart:[],join:0,chat:{}},o)}
function seedMembers(){
 const v=(...a)=>a.map(([n,h])=>ago(n,h,12));
 return [
 mkMember({id:'u1',fn:'Léa',ln:'Martin',mail:'lea@demo.fr',tel:'06 12 34 56 78',pw:'demo',av:'m1',plan:'power',status:'actif',since:ago(214),next:ago(-11),visits:v([1,18],[3,7],[5,18],[6,12],[8,18],[10,19],[12,18],[15,7],[17,18],[19,18],[22,12],[24,18]),prog:'jambes',done:['jambes-0','jambes-1','jambes-2','jambes-3'],goal:'muscle',level:'Intermédiaire',weights:[64.8,64.3,64.1,63.6,63.2,62.9],card:'Visa 4242',join:46}),
 mkMember({id:'u2',fn:'Karim',ln:'Benali',mail:'karim@demo.fr',tel:'06 98 76 54 32',pw:'demo',av:'m6',credits:7,since:ago(40),visits:v([4,19],[11,19],[20,18]),prog:'reprise',done:['reprise-0'],weights:[78.4,78,77.5]}),
 mkMember({id:'u3',fn:'Thomas',ln:'Petit',mail:'thomas@demo.fr',tel:'06 55 44 33 22',pw:'demo',av:'m4',plan:'power',status:'impayé',since:ago(320),next:ago(6),visits:v([7,18],[9,18]),prog:'masse',done:['masse-0','masse-1'],weights:[84,84.6,85.1],card:'Mastercard 5454'}),
 mkMember({id:'u4',fn:'Mathis',ln:'Traoré',mail:'mathis@demo.fr',tel:'06 21 43 65 87',av:'m2',plan:'infinity',status:'actif',pt:1,since:ago(410),next:ago(-4),visits:v([0,7],[1,7],[2,7],[4,7])}),
 mkMember({id:'u5',fn:'Emma',ln:'Richard',mail:'emma@demo.fr',tel:'06 34 12 90 56',av:'m3',plan:'power',status:'actif',since:ago(96),next:ago(-20),visits:v([0,9],[2,12])}),
 mkMember({id:'u6',fn:'Mei',ln:'Chen',mail:'mei@demo.fr',tel:'06 77 88 99 00',av:'m5',plan:'etu',status:'actif',since:ago(61),next:ago(-9),visits:v([0,8],[3,18])}),
 mkMember({id:'u7',fn:'Awa',ln:'Ndiaye',mail:'awa@demo.fr',tel:'06 19 28 37 46',av:'m7',plan:'infinity',status:'actif',pt:2,since:ago(180),next:ago(-15),visits:v([1,19])}),
 mkMember({id:'u8',fn:'Françoise',ln:'Dubois',mail:'francoise@demo.fr',tel:'06 45 56 67 78',av:'m8',plan:'start',status:'actif',since:ago(520),next:ago(-2),visits:v([0,10],[2,10],[4,10])}),
 mkMember({id:'u9',fn:'Hugo',ln:'Garnier',mail:'hugo@demo.fr',tel:'06 82 73 64 55',av:'m9',plan:'power',status:'pause',since:ago(265),next:ago(-24),visits:v([32,18])})
 ];
}
function seedClasses(){
 const out=[];const fill=[.8,1,.55,.9,.7,.35];
 for(let d=0;d<7;d++){const day=new Date(today0());day.setDate(day.getDate()+d);const wd=day.getDay();
  WEEK.forEach(([h,t],i)=>{if((wd===0&&i>1)||(wd===6&&i>3))return;const [H,M]=h.split(':');const dt=new Date(day);dt.setHours(+H,+M);
   const c=CTYPES[t];const f=Math.min(1,Math.max(.15,fill[(i+d)%6]-(d*.05)));out.push({id:'c'+d+'-'+i,t,at:+dt,cap:c.cap,bk:(i+d)%6===1?c.cap:Math.floor(c.cap*f),coach:c.coach})})}
 return out;
}
function seedPays(){return [
 {id:'F-2061',u:'u6',l:'Abonnement Étudiant',a:29.9,at:ago(0,8,2),m:'Apple Pay',s:'payé'},
 {id:'F-2060',u:'u8',l:'Shaker Vortex',a:9.9,at:ago(0,10,20),m:'Carte',s:'payé'},
 {id:'F-2059',u:'u4',l:'Séance coach, Marc Diallo',a:45,at:ago(1,9,14),m:'Carte',s:'payé'},
 {id:'F-2058',u:'u3',l:'Abonnement Power',a:39.9,at:ago(6,6,0),m:'Mastercard 5454',s:'échoué'},
 {id:'F-2055',u:'u5',l:'Abonnement Power',a:39.9,at:ago(11,6,0),m:'Prélèvement',s:'payé'},
 {id:'F-2049',u:'u1',l:'Abonnement Power',a:39.9,at:ago(20,6,0),m:'Visa 4242',s:'payé'},
 {id:'F-2031',u:'u2',l:'Carnet de 10 entrées',a:90,at:ago(40,17,40),m:'Carte',s:'payé'},
 {id:'F-1988',u:'u1',l:'Abonnement Power',a:39.9,at:ago(50,6,0),m:'Visa 4242',s:'payé'}
]}
function seed(){return {v:3,day:dkey(new Date()),me:null,members:seedMembers(),classes:seedClasses(),pays:seedPays(),plans:JSON.parse(JSON.stringify(PLANS)),entries:JSON.parse(JSON.stringify(ENTRIES)),shop:JSON.parse(JSON.stringify(SHOP)),progs:PROGRAMS.map(p=>({id:p.id,on:p.on})),sms:[],notifs:[],num:2062,
 feed:[{at:ago(0,10,2),k:'in',x:'Entrée validée : Françoise Dubois'},{at:ago(0,9,4),k:'in',x:'Entrée validée : Emma Richard'},{at:ago(0,8,7),k:'in',x:'Entrée validée : Mei Chen'},{at:ago(0,8,2),k:'pay',x:'Paiement de 29,90 € : Mei Chen'},{at:ago(0,7,3),k:'in',x:'Entrée validée : Mathis Traoré'}],camps:[{at:ago(9,11),seg:'Tous les membres',ch:'SMS',x:'Le studio Ride ouvre ses portes. Réservez votre premier créneau dans l\'app.',n:9}]}}
