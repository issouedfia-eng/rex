/* ============================================================
   Professeur Rex — le moteur
   La voix, le micro, le dinosaure, et le contenu CP1 / CP2.
   Partagé par index.html (les séances) et tele.html (les pauses dessin animé).
   ============================================================ */
(function(){
"use strict";

/* ponytail: une page peut poser sa propre scène (Coach Foot) avant de charger
   le moteur. Elle doit fournir #rex et #bulle ; sans .rex-boite, la 3D est sautée. */
const SCENE = window.REX_SCENE || `      <div class="bulle" id="bulle" aria-live="polite">Bonjour&nbsp;! Je suis Rex.</div>
      <div class="rex-boite">
        <svg id="rex" viewBox="0 0 340 330" role="img" aria-label="Rex le dinosaure">
          <defs>
            <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#6ED49B"/><stop offset="1" stop-color="#3FAF78"/>
            </linearGradient>
            <linearGradient id="gv2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#4FBF89"/><stop offset="1" stop-color="#2E9E6B"/>
            </linearGradient>
          </defs>

          <ellipse cx="176" cy="309" rx="112" ry="15" fill="#3A2A1E" opacity=".13"/>

          <g id="rex-tout">
            <!-- queue -->
            <g id="queue">
              <path d="M222 196 C 268 190 302 166 326 118 C 326 184 288 232 232 236 Z" fill="url(#gv2)"/>
              <path d="M300 141 l 16 -9 -4 15 z" fill="#2A8459"/>
              <path d="M276 165 l 15 -11 -2 17 z" fill="#2A8459"/>
            </g>

            <!-- patte arrière -->
            <g fill="#35A06E">
              <ellipse cx="216" cy="232" rx="35" ry="33"/>
              <rect x="201" y="246" width="29" height="44" rx="14"/>
              <path d="M196 294 h 56 q 9 0 9 -8 q 0 -7 -9 -7 h -47 q -12 0 -12 8 q 0 7 3 7 z"/>
              <path d="M240 279 l 14 -3 -2 9 z"/>
            </g>

            <!-- corps -->
            <ellipse cx="178" cy="198" rx="72" ry="64" fill="url(#gv)"/>
            <ellipse cx="168" cy="214" rx="47" ry="43" fill="#F9E6B8"/>
            <path d="M152 186 q 14 6 30 2" stroke="#EBD49B" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>

            <!-- piques du dos -->
            <g fill="#2A8459">
              <path d="M196 140 l 18 -12 -1 19 z"/>
              <path d="M222 155 l 19 -10 -3 19 z"/>
              <path d="M244 174 l 19 -8 -5 18 z"/>
            </g>

            <!-- patte avant -->
            <g fill="#56C98C">
              <ellipse cx="150" cy="242" rx="37" ry="35"/>
              <rect x="134" y="256" width="31" height="38" rx="15"/>
              <path d="M126 298 h 58 q 9 0 9 -8 q 0 -7 -9 -7 h -49 q -12 0 -12 8 q 0 7 3 7 z"/>
              <path d="M132 283 l -14 -3 2 9 z"/>
            </g>

            <!-- petit bras -->
            <g id="bras">
              <path d="M146 182 C 163 187 173 196 177 206" stroke="#3FAF78" stroke-width="21" stroke-linecap="round" fill="none"/>
              <path d="M181 203 l 14 1 M180 211 l 12 7" stroke="#3FAF78" stroke-width="6" stroke-linecap="round" fill="none"/>
              <!-- la baguette du maître -->
              <g id="baguette">
                <path d="M184 206 L 268 150" stroke="#C98A4B" stroke-width="7" stroke-linecap="round"/>
                <circle cx="270" cy="148" r="8" fill="#F2994A"/>
              </g>
            </g>

            <!-- tête -->
            <g id="tete">
              <!-- intérieur de la bouche (visible quand la mâchoire s'ouvre) -->
              <path d="M58 126 L 206 134 L 202 156 C 168 174 92 168 58 132 Z" fill="#8E3F50"/>
              <path d="M150 150 C 170 150 186 154 192 160 C 180 166 158 166 150 162 Z" fill="#E2718A"/>

              <!-- mâchoire du bas -->
              <g id="machoire">
                <path d="M56 128 C 70 154 112 166 152 164 C 182 162 202 152 206 136 L 56 124 Z" fill="#34A271"/>
                <path d="M78 136 C 94 150 130 156 160 153 C 178 151 190 147 194 140 L 78 133 Z" fill="#F4DCA8" opacity=".9"/>
                <path d="M104 146 l 7 8 7 -7 z" fill="#fff"/>
                <path d="M142 151 l 7 8 7 -8 z" fill="#fff"/>
              </g>

              <!-- mâchoire du haut -->
              <path d="M214 92 C 214 54 182 36 150 38 C 108 40 66 58 50 86 C 40 102 42 120 54 130 L 206 136 C 216 128 218 110 214 92 Z" fill="url(#gv)"/>
              <!-- dents du haut -->
              <g fill="#fff">
                <path d="M70 128 l 8 1 -4 9 z"/>
                <path d="M100 131 l 8 1 -4 9 z"/>
                <path d="M130 133 l 8 1 -4 9 z"/>
                <path d="M160 135 l 8 1 -4 8 z"/>
              </g>
              <!-- naseau -->
              <ellipse cx="62" cy="100" rx="7" ry="5" fill="#2A8459"/>
              <!-- joue -->
              <ellipse cx="188" cy="114" rx="17" ry="11" fill="#FF8E7F" opacity=".55"/>
              <!-- oeil -->
              <ellipse cx="160" cy="88" rx="24" ry="25" fill="#fff"/>
              <circle cx="152" cy="92" r="12" fill="#3A2A1E"/>
              <circle cx="147" cy="86" r="4.5" fill="#fff"/>
              <ellipse id="paupiere" cx="160" cy="88" rx="25" ry="26" fill="#4FBF89"/>
              <path id="sourcil" d="M134 57 q 26 -13 50 2" stroke="#2A8459" stroke-width="9" fill="none" stroke-linecap="round"/>
              <!-- les lunettes du maître : apparaissent quand Rex explique -->
              <g id="lunettes">
                <circle cx="160" cy="90" r="27" fill="rgba(255,255,255,.18)" stroke="#3A2A1E" stroke-width="5"/>
                <circle cx="104" cy="100" r="19" fill="rgba(255,255,255,.18)" stroke="#3A2A1E" stroke-width="5"/>
                <path d="M123 96 q 8 -6 12 -3" stroke="#3A2A1E" stroke-width="5" fill="none" stroke-linecap="round"/>
                <path d="M186 83 q 16 -6 22 -16" stroke="#3A2A1E" stroke-width="5" fill="none" stroke-linecap="round"/>
              </g>
              <!-- la goutte quand ça coince -->
              <path id="goutte" d="M206 64 c 0 0 -9 12 -9 18 a 9 9 0 0 0 18 0 c 0 -6 -9 -18 -9 -18 z" fill="#7FC7F5"/>
              <!-- piques du crâne -->
              <path d="M190 48 l 15 -13 1 18 z" fill="#2A8459"/>
              <!-- le chapeau de fête, pour les grandes réussites -->
              <g id="chapeau">
                <path d="M122 46 L 150 -2 L 178 42 Z" fill="#F2994A"/>
                <path d="M134 26 q 16 7 31 2" stroke="#FFF7E8" stroke-width="6" fill="none"/>
                <circle cx="150" cy="-4" r="9" fill="#F6C64B"/>
              </g>
            </g>
          </g>
        </svg>
      </div>`;

/* réglage de voix, partagé par toutes les pages */
const REGL = {nom:'',hauteur:1.65,vitesse:0.95,timbre:'dino',timbreEL:''};
const S = {voix:REGL};          /* le moteur ne connaît que la voix de l'état */

/* ---------- outils ---------- */
const $ = s => document.querySelector(s);
const rnd = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[Math.floor(Math.random()*a.length)];
const mel = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function norm(s){
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[-'’]/g,' ')
    .replace(/[^a-z0-9 ]/g,' ')
    .replace(/\s+/g,' ').trim();
}
function lev(a,b){
  const m=a.length,n=b.length; if(!m)return n; if(!n)return m;
  let p=Array.from({length:n+1},(_,i)=>i), c=new Array(n+1);
  for(let i=1;i<=m;i++){ c[0]=i;
    for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
    [p,c]=[c,p];
  }
  return p[n];
}

/* --- nombres en français --- */
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
function nf(n){
  if(n<20) return U[n];
  if(n>=100) return n===100?'cent':'cent '+nf(n-100);
  const D={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
  const d=Math.floor(n/10), u=n%10;
  if(d<7){ if(u===0)return D[d]; if(u===1)return D[d]+'-et-un'; return D[d]+'-'+U[u]; }
  if(d===7) return n===71 ? 'soixante-et-onze' : 'soixante-'+U[n-60];
  if(d===8) return u===0 ? 'quatre-vingts' : 'quatre-vingt-'+U[u];
  return 'quatre-vingt-'+U[n-80];
}
const NOMS_NB=[]; for(let i=0;i<=100;i++) NOMS_NB.push([i,norm(nf(i))]);
function parseNombre(txt){
  const t=norm(txt);
  const d=t.match(/\d+/); if(d) return parseInt(d[0],10);
  for(let i=NOMS_NB.length-1;i>=0;i--){
    const [n,nom]=NOMS_NB[i];
    if(new RegExp('(^| )'+nom.replace(/ /g,' ')+'( |$)').test(t)) return n;
  }
  return null;
}
const ALIAS_LETTRE={
  a:['a','ah'],e:['e','eu','euh'],i:['i','y'],o:['o','oh','eau'],u:['u'],
  b:['b','be','bay'],c:['c','ce','se'],d:['d','de'],f:['f','effe','ef','af'],
  g:['g','ge','je'],j:['j','ji'],l:['l','elle','el','ale'],m:['m','aime','em','emme','ame'],
  n:['n','enne','en','haine','ane'],p:['p','pe','pay'],q:['q','ku'],
  r:['r','erre','air','ere','are'],s:['s','esse','es','ace'],t:['t','te','tay'],
  v:['v','ve','vay'],w:['w','double ve'],x:['x','ixe'],y:['y','i grec'],z:['z','zede'],
  ch:['ch','che','chuintante']
};

/* ============================================================
   2. Rex : voix, bulle, humeurs
   ============================================================ */
/* remplacés par les vrais éléments dès que monterRex() a posé la scène */
let rex=document.createElement('div'), bulle=document.createElement('div');
let voix=null, voixPrete=false, VOIX_FR=[];

/* Les voix « claires » sonnent plus jeunes une fois montées en hauteur.
   Les noms couvrent macOS, Windows, Android et les voix Google de Chrome. */
const VOIX_CLAIRES=/Am[eé]lie|Aur[eé]lie|Audrey|Virginie|Marie|Chantal|C[eé]line|Hortense|Julie|Flo|Sandy|Shelley|Google fran|female|femme/i;
const VOIX_GRAVES=/Thomas|Nicolas|Jacques|Daniel|Paul|Henri|Rocko|Eddy|Reed|Grandpa|male|homme/i;

const TIMBRES={
  dino:   {nom:'🦖 Petit dinosaure', genre:'clair', hauteur:1.65, vitesse:0.95},
  copain: {nom:'🧒 Copain de classe', genre:'clair', hauteur:1.35, vitesse:0.90},
  maitresse:{nom:'👩🏽‍🏫 Maîtresse', genre:'clair', hauteur:1.05, vitesse:0.85},
  maitre: {nom:'🧑🏽‍🏫 Maître', genre:'grave', hauteur:1.00, vitesse:0.85}
};

function voixParGenre(genre){
  if(!VOIX_FR.length) return null;
  const re = genre==='grave' ? VOIX_GRAVES : VOIX_CLAIRES;
  return VOIX_FR.find(v=>re.test(v.name)) || VOIX_FR[0];
}
function chargerVoix(){
  if(!('speechSynthesis' in window)) return;
  VOIX_FR = speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));
  voix = VOIX_FR.find(v=>v.name===S.voix.nom) || voixParGenre('clair');
  voixPrete = !!voix;
  if(voix && !S.voix.nom) S.voix.nom=voix.name;
  const sel=document.querySelector('#sel-voix');
  if(sel && sel.options.length!==VOIX_FR.length){ listeVoix(sel); majNoteVoix(); }
}
if('speechSynthesis' in window){ speechSynthesis.onvoiceschanged=chargerVoix; }

let jetonParole=0, finSecours=null, sonEnCours=null;

/* Dans l'application Android (télé), la WebView n'a pas de synthèse vocale :
   c'est le code natif qui parle. Contrat :
      window.RexVoix.dispo()      -> true si l'appareil sait parler français
      window.RexVoix.dire(texte)  -> fait parler ; rappelle window.rexVoixFinie()
      window.RexVoix.taire()      -> coupe
   Quand il est là, il prend le pas sur tout le reste. */
const VOIX_NATIVE = (window.RexVoix && typeof window.RexVoix.dire==='function'
                     && (typeof window.RexVoix.dispo!=='function' || window.RexVoix.dispo()))
                    ? window.RexVoix : null;

/* La vraie voix, fabriquée par ElevenLabs et gardée en cache par serveur.py.
   Si le serveur ne répond pas, Rex reprend la voix de l'ordinateur sans rien dire. */
const VOIX_EL={actif:false, nom:'', depense:0, enCache:0, gratuit:true, timbres:[], defaut:''};
function sonderVoixEL(){
  if(!location.protocol.startsWith('http')) return chargerManifeste();
  return chargerManifeste().then(()=>fetch('/voix/etat')).then(r=>r.ok?r.json():null).then(e=>{
    if(!e) return;
    Object.assign(VOIX_EL,{actif:!!e.actif,nom:e.nom||'',depense:e.depense||0,
                           enCache:e.en_cache||0,gratuit:e.gratuit!==false,
                           timbres:e.timbres||[],defaut:e.timbre||''});
    if(!S.voix.timbreEL) S.voix.timbreEL = VOIX_EL.defaut;
    if(VOIX_EL.actif && !memoire().voix) S.voix.timbre='eleven';
  }).catch(()=>{});
}
function arreterSon(){
  if(!sonEnCours) return;
  /* On coupe la source, pas seulement la lecture : un mp3 mis en pause pendant
     son chargement peut encore démarrer tout seul quand les octets arrivent. */
  try{ sonEnCours.pause(); sonEnCours.removeAttribute('src'); sonEnCours.load(); }catch(e){}
  sonEnCours=null;
}

/* ------------------------------------------------------------
   Deux fenêtres ouvertes sur Rex, et deux voix parlent ensemble.
   La dernière ouverte prend la parole ; les autres se taisent.
   ------------------------------------------------------------ */
let canalRex=null, museleee=false;
function surveillerLesFenetres(){
  if(!('BroadcastChannel' in window)) return;
  try{ canalRex=new BroadcastChannel('professeur-rex'); }catch(e){ return; }
  canalRex.onmessage=(e)=>{
    if(e.data!=='bonjour') return;
    museleee=true; taire();
    const b=document.getElementById('autre-fenetre');
    if(b) b.hidden=false;
  };
  canalRex.postMessage('bonjour');
}
function fenetreMuette(){ return museleee; }

/* Les phrases d'Éloïse fabriquées d'avance et posées à côté de la page.
   C'est ce qui permet d'héberger Rex n'importe où, sans serveur de voix :
   un lien, et la vraie voix part avec. */
const STATIQUE={phrases:null, dossier:'voix/'};
function chargerManifeste(){
  return fetch(STATIQUE.dossier+'manifeste.json',{cache:'force-cache'})
    .then(r=>r.ok?r.json():null)
    .then(m=>{ if(m && m.phrases){ STATIQUE.phrases=m.phrases; if(m.dossier) STATIQUE.dossier=m.dossier; } })
    .catch(()=>{});
}
function fichierStatique(texte){
  return STATIQUE.phrases ? STATIQUE.phrases[texte] : null;
}
function direFichier(nom, mien, terminer, texte){
  const a=new Audio(STATIQUE.dossier+nom);
  sonEnCours=a;
  let regle=false;
  const rate=()=>{ if(regle) return; regle=true;
    try{ a.pause(); a.removeAttribute('src'); a.load(); }catch(e){}
    if(mien===jetonParole) direSysteme(texte, mien, terminer); };
  a.addEventListener('playing',()=>{
    if(regle){ try{a.pause();}catch(e){} return; }
    regle=true;
    if(mien!==jetonParole) return;
    rex.classList.add('parle');
    clearTimeout(finSecours);
    finSecours=setTimeout(terminer,(isFinite(a.duration)?a.duration:12)*1000+2000);
  });
  a.addEventListener('ended',terminer);
  a.addEventListener('error',rate);
  const p=a.play(); if(p&&p.catch) p.catch(rate);
}

function dire(texte, apres, qui){
  jetonParole++; const mien=jetonParole;
  /* « qui » impose la voix d'une seule phrase : le maître pose la question,
     la maîtresse explique. Le réglage global n'est pas touché. */
  if(qui){
    S.voix.timbreEL = qui;                       // c'est CE champ que le serveur lit
    if(VOIX_EL.actif) S.voix.timbre = 'eleven';  // et il ne sert que par cette route
    /* Sans serveur de voix, c'est celle du navigateur qui parle : on bascule
       alors le timbre, pour que le maître reste grave et la maîtresse claire. */
    else if(TIMBRES[qui] && S.voix.timbre !== qui) appliquerTimbre(qui);
    if(window.PROFS) PROFS.qui(qui);
  }
  bulle.textContent = texte.charAt(0).toUpperCase()+texte.slice(1);
  if(museleee){ /* une autre fenêtre parle : on affiche, on ne dit rien */
    clearTimeout(finSecours);
    finSecours=setTimeout(()=>{ if(mien===jetonParole && apres) apres(); }, Math.max(1800, texte.split(' ').length*330));
    return;
  }
  clearTimeout(finSecours); arreterSon();
  let fini=false;
  const terminer = ()=>{ if(fini || mien!==jetonParole) return; fini=true;
    rex.classList.remove('parle');
    if(window.REX3D && REX3D.pret()) REX3D.parle(false);
    if(apres) apres(); };
  try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){}
  if(VOIX_NATIVE){ direNatif(texte, mien, terminer); return; }
  if(VOIX_EL.actif && S.voix.timbre==='eleven'){ direEleven(texte, mien, terminer); return; }
  const fichier = fichierStatique(texte);
  if(fichier){ direFichier(fichier, mien, terminer, texte); return; }
  direSysteme(texte, mien, terminer);
}

function direNatif(texte, mien, terminer){
  window.rexVoixFinie = ()=>{ if(mien===jetonParole) terminer(); };
  rex.classList.add('parle');
  /* filet : si le moteur natif ne rappelle jamais, on avance quand même */
  finSecours=setTimeout(terminer, Math.max(2800, texte.split(' ').length*520)+1500);
  try{ VOIX_NATIVE.dire(texte); }catch(e){ terminer(); }
}

function direEleven(texte, mien, terminer){
  const a=new Audio('/voix/dire?t='+encodeURIComponent(texte)
        +(S.voix.timbreEL?'&v='+encodeURIComponent(S.voix.timbreEL):''));
  sonEnCours=a;

  /* Un seul aiguillage, une seule fois. Avant, l'attente de secours lançait la
     voix du système ET laissait le mp3 arriver derrière : deux voix ensemble.
     `tranche` ferme définitivement la porte, et coupe la source du mp3 pour
     qu'il ne puisse plus démarrer tout seul. */
  let regle=false;
  const couperLeSon=()=>{
    try{ a.pause(); a.removeAttribute('src'); a.load(); }catch(e){}
    if(sonEnCours===a) sonEnCours=null;
  };
  const tranche=(quoi)=>{
    if(regle) return;
    regle=true;
    clearTimeout(bascule);
    if(quoi==='systeme'){ couperLeSon(); if(mien===jetonParole) direSysteme(texte,mien,terminer); }
  };

  let bascule=setTimeout(()=>tranche('systeme'), 7000);

  a.addEventListener('playing',()=>{
    if(regle) { couperLeSon(); return; }   /* trop tard : la voix du système a déjà pris la main */
    regle=true; clearTimeout(bascule);
    if(mien!==jetonParole){ couperLeSon(); return; }
    rex.classList.add('parle');
    if(window.REX3D && REX3D.pret()) REX3D.parle(true);
    clearTimeout(finSecours);
    finSecours=setTimeout(terminer, (isFinite(a.duration)?a.duration:12)*1000+2500);
  });
  a.addEventListener('ended',()=>{ if(sonEnCours===a) sonEnCours=null; terminer(); });
  a.addEventListener('error',()=>tranche('systeme'));
  const p=a.play(); if(p&&p.catch) p.catch(()=>tranche('systeme'));
}

function direSysteme(texte, mien, terminer){
  try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){}
  if(!('speechSynthesis' in window) || !voixPrete){
    rex.classList.add('parle');
    finSecours=setTimeout(terminer, Math.max(1600, texte.split(' ').length*330));
    return;
  }
  const u=new SpeechSynthesisUtterance(texte);
  u.voice=voix; u.lang=(voix&&voix.lang)||'fr-FR';
  u.rate=S.voix.vitesse; u.pitch=S.voix.hauteur; u.volume=1;
  u.onstart=()=>{ if(mien===jetonParole){ rex.classList.add('parle');
    if(window.REX3D && REX3D.pret()) REX3D.parle(true); } };
  u.onend=terminer; u.onerror=terminer;
  rex.classList.add('parle');
  if(window.REX3D && REX3D.pret()) REX3D.parle(true);
  finSecours=setTimeout(terminer, Math.max(2600, texte.split(' ').length*520)+1400);
  try{ speechSynthesis.speak(u); }catch(e){ terminer(); }
}
function direSuite(lignes, apres){
  let i=0;
  const suivante=()=>{ if(i>=lignes.length){ if(apres) apres(); return; } dire(lignes[i++], ()=>setTimeout(suivante,180)); };
  suivante();
}
function taire(){
  jetonParole++; clearTimeout(finSecours); arreterSon();
  rex.classList.remove('parle');
  try{ if(VOIX_NATIVE) VOIX_NATIVE.taire(); }catch(e){}
  try{ speechSynthesis.cancel(); }catch(e){}
}

/* Les airs de Rex. Ils changent son corps, son visage et ses accessoires. */
const HUMEURS=['saute','triste','reflechit','explique','encourage','montre','danse','coucou','bravo','oups','regarde'];
let humeurFixe='';
function humeur(h, ms){
  rex.classList.remove.apply(rex.classList, HUMEURS);
  if(window.REX3D && REX3D.pret()) REX3D.humeur(h||'');
  if(!h){ humeurFixe=''; return; }
  rex.classList.add(h);
  if(ms){ setTimeout(()=>{
            rex.classList.remove(h);
            if(humeurFixe) rex.classList.add(humeurFixe);
            if(window.REX3D && REX3D.pret()) REX3D.humeur(humeurFixe||'');
          }, ms); }
  else humeurFixe=h;
}

/* Rex n'est jamais tout à fait immobile : entre deux phrases, il regarde autour,
   remue la queue, fait un petit bond. */
let vie=null;
function vivre(){
  if(vie) return;
  vie=setInterval(()=>{
    if(!rex.isConnected) return;
    if(rex.classList.contains('parle')) return;
    if(HUMEURS.some(h=>h!=='regarde' && rex.classList.contains(h))) return;
    const geste=pick(['regarde','regarde','saute','danse']);
    rex.classList.add(geste);
    setTimeout(()=>rex.classList.remove(geste), geste==='danse'?1800:900);
  }, 7000);
}
let battement=null;
function lancerClignement(){
  if(battement) return;
  battement=setInterval(()=>{ if(Math.random()<.65){ rex.classList.add('cligne'); setTimeout(()=>rex.classList.remove('cligne'),140); } }, 3200);
}

/* --- petits sons --- */
let ctx=null;
function bip(type){
  try{
    ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
    const notes = type==='ok' ? [523,659,784] : [392,311];
    notes.forEach((f,i)=>{
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type='sine'; o.frequency.value=f;
      g.gain.setValueAtTime(0,ctx.currentTime+i*.1);
      g.gain.linearRampToValueAtTime(.18,ctx.currentTime+i*.1+.02);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.1+.26);
      o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime+i*.1); o.stop(ctx.currentTime+i*.1+.3);
    });
  }catch(e){}
}

/* ============================================================
   3. Micro
   ============================================================ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* Deux micros possibles.
   1. Le navigateur (Chrome, Safari) : webkitSpeechRecognition.
   2. L'application Android : une WebView n'a PAS de reconnaissance vocale, c'est le code
      natif qui écoute — avec le micro de la télécommande sur une télé Android — et qui
      rappelle la page. Le contrat tient en trois lignes :
         window.RexNatif.dispo()    -> true si l'appareil sait écouter
         window.RexNatif.ecouter()  -> lance l'écoute côté natif
         window.rexEntendu(json)    -> le natif rend ce qu'il a compris : {"props":["sept","cette"]}
         window.rexEchec(raison)    -> "refus", "silence", "indisponible"
   La page ne change pas : elle prend celui des deux qui est là. */
const NATIF = (window.RexNatif && typeof window.RexNatif.ecouter==='function'
               && (typeof window.RexNatif.dispo!=='function' || window.RexNatif.dispo()))
               ? window.RexNatif : null;
const MICRO_OK = !!(SR || NATIF);
let reco=null, enEcoute=false, arretAuto=null, rappelNatif=null;

function ecouter(onFini){
  if(!MICRO_OK) return;
  if(enEcoute){ stopEcoute(); return; }
  taire();
  if(NATIF) return ecouterNatif(onFini);
  try{ reco = new SR(); }catch(e){ return; }
  reco.lang='fr-FR'; reco.interimResults=true; reco.maxAlternatives=5; reco.continuous=false;
  let fini=false;
  const zone=$('#ecoute'), bt=$('#btn-micro');
  enEcoute=true; if(bt){ bt.classList.add('on'); bt.innerHTML='<span>🎙️</span> Je t\'écoute…'; }
  if(zone) zone.textContent='…';
  reco.onresult=(ev)=>{
    const r=ev.results[ev.results.length-1];
    const props=[]; for(let i=0;i<r.length;i++) props.push(r[i].transcript);
    if(zone) zone.textContent = '« '+props[0]+' »';
    if(r.isFinal && !fini){ fini=true; stopEcoute(); onFini(props); }
  };
  reco.onerror=(ev)=>{
    stopEcoute();
    if(ev.error==='not-allowed' || ev.error==='service-not-allowed'){
      if(zone) zone.textContent='Le micro est bloqué. Autorise le micro dans le navigateur, ou réponds avec les boutons.';
      dire("Je n'arrive pas à ouvrir le micro. Tu peux répondre avec les boutons.");
    } else if(ev.error==='no-speech'){
      if(zone) zone.textContent="Je n'ai rien entendu.";
      dire("Je n'ai rien entendu. Appuie sur le micro et parle fort.");
    }
  };
  reco.onend=()=>{ if(!fini) stopEcoute(); };
  try{ reco.start(); }catch(e){ stopEcoute(); }
  clearTimeout(arretAuto);
  arretAuto=setTimeout(()=>{ if(enEcoute) try{reco.stop();}catch(e){} }, 8000);
}
/* ---- le micro de l'application Android (et donc de la télécommande) ---- */
function ecouterNatif(onFini){
  const zone=$('#ecoute'), bt=$('#btn-micro');
  enEcoute=true; rappelNatif=onFini;
  if(bt){ bt.classList.add('on'); bt.innerHTML='<span>🎙️</span> Je t\'écoute…'; }
  if(zone) zone.textContent='…';
  window.rexEntendu = (brut)=>{
    let props=[];
    try{ props = typeof brut==='string' ? (JSON.parse(brut).props||[]) : (brut.props||brut||[]); }
    catch(e){ props = [String(brut)]; }
    const suite=rappelNatif; stopEcoute();
    if(zone && props[0]) zone.textContent='« '+props[0]+' »';
    if(suite && props.length) suite(props);
  };
  window.rexEchec = (raison)=>{
    stopEcoute();
    if(zone) zone.textContent = raison==='refus' ? 'Le micro est bloqué : réponds avec les boutons.'
                              : raison==='silence' ? 'Je n’ai rien entendu.'
                              : 'Le micro n’est pas disponible ici.';
    if(raison==='silence') dire('Je n’ai rien entendu. Appuie sur le micro et parle fort.');
  };
  try{ NATIF.ecouter(); }catch(e){ window.rexEchec('indisponible'); }
  clearTimeout(arretAuto);
  arretAuto=setTimeout(()=>{ if(enEcoute) window.rexEchec('silence'); }, 12000);
}

function stopEcoute(){
  enEcoute=false; clearTimeout(arretAuto); rappelNatif=null;
  try{ if(reco) reco.stop(); }catch(e){}
  const bt=$('#btn-micro'); if(bt){ bt.classList.remove('on'); bt.innerHTML='<span>🎤</span> Parler'; }
}

/* ============================================================
   4. Le contenu — il vit dans contenu-cp.js
   ============================================================ */
if(!window.CONTENU) throw new Error('contenu-cp.js doit être chargé avant rex.js');
const {SAVOIRS, PROG} = window.CONTENU({
  rnd:rnd, pick:pick, mel:mel, norm:norm, nf:nf,
  MICRO_OK:MICRO_OK, ALIAS_LETTRE:ALIAS_LETTRE, U:U
});


function memoire(){
  try{ return JSON.parse(localStorage.getItem('profrex')||'{}'); }catch(e){ return {}; }
}
function sauver(o){ try{ localStorage.setItem('profrex',JSON.stringify(o)); }catch(e){} }



function rendreVisuel(v){
  if(!v) return '';
  switch(v.t){
    case 'emojis': return Array.from({length:v.n},(_,i)=>'<span class="emo-item" style="animation-delay:'+(i*55)+'ms">'+v.e+'</span>').join('');
    case 'emoji-geant': return '<span style="font-size:5.5rem;line-height:1">'+v.v+'</span>';
    /* ponytail: un schéma dessiné. Le contenu fournit le SVG, le moteur ne le lit pas. */
    case 'svg': return '<span class="schema">'+v.v+'</span>';
    case 'texte': return '<span class="gros-texte">'+v.v+'</span>';
    case 'nombre': return '<span class="gros-nombre">'+v.v+'</span>';
    case 'mot': return '<span class="mot-cible">'+v.v+'</span>';
    case 'phrase': return '<span class="phrase">'+v.v+'</span>';
    case 'calcul': return '<span class="calcul">'+v.v+'</span>';
    case 'rangees': return '<span class="rangees">'+
      v.lignes.map(function(l){
        return '<span class="rangee-objets"><span class="etiquette">'+(l.nom||'')+'</span>'+
          Array.from({length:l.n},function(_,i){ return '<span class="emo-item" style="animation-delay:'+(i*45)+'ms">'+l.e+'</span>'; }).join('')+
        '</span>';
      }).join('')+'</span>';
    case 'cases': return '<span class="cases">'+
      v.cases.map(function(c,i){
        return '<span class="case-objets"><span class="numero">'+(i+1)+'</span>'+
          Array.from({length:c.n},function(_,k){ return '<span class="emo-item">'+c.e+'</span>'; }).join('')+
        '</span>';
      }).join('')+'</span>';
    case 'jetons': return '<span class="jetons">'+v.g.map(g=>'<span class="paquet">'+('<span class="jeton'+(g.b?' b':'')+'"></span>').repeat(g.n)+'</span>').join('<span class="calcul">+</span>')+'</span>';
  }
  return '';
}


function estJuste(q, brut){
  if(q.type==='nombre'){ const n=parseNombre(brut); return n!==null && n===Number(q.reponse); }
  const a=norm(q.reponse), b=norm(brut);
  if(!b) return false;
  if(q.type==='lettre'){
    const al=(q.alias||[]).concat([q.reponse]).map(norm);
    return al.some(x=> b===x || new RegExp('(^| )'+x+'( |$)').test(b));
  }
  if(b===a) return true;
  if(new RegExp('(^| )'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'( |$)').test(b)) return true;
  if(a.length>=4 && lev(a,b)<=1) return true;
  const dits=b.split(' ');
  if(dits.some(w=> w.length>=3 && (w===a || (a.length>=4 && lev(w,a)<=1)))) return true;
  // l'enfant répond avec les mots importants seulement : « école » pour « à l'école »
  const cles=a.split(' ').filter(w=>w.length>=4);
  return cles.length>0 && cles.every(w=> dits.some(x=> x===w || lev(x,w)<=1));
}



/* ---------- réglage de la voix ---------- */
function listeVoix(sel){
  sel.innerHTML = VOIX_FR.length
    ? VOIX_FR.map(v=>'<option value="'+esc(v.name)+'"'+(voix&&v.name===voix.name?' selected':'')+'>'+esc(v.name)+' ('+esc(v.lang)+')</option>').join('')
    : '<option>aucune voix française installée</option>';
}
function poserVoix(nom){
  const v=VOIX_FR.find(x=>x.name===nom);
  if(v){ voix=v; voixPrete=true; S.voix.nom=v.name; garderVoix(); majNoteVoix(); }
}
function appliquerTimbre(cle){
  if(cle && cle.indexOf('el:')===0){
    S.voix.timbre='eleven'; S.voix.timbreEL=cle.slice(3);
    const t=VOIX_EL.timbres.find(x=>x.cle===S.voix.timbreEL); if(t) VOIX_EL.nom=t.nom;
    garderVoix(); majNoteVoix(); return;
  }
  if(cle==='eleven'){ S.voix.timbre='eleven'; garderVoix(); majNoteVoix(); return; }
  const t=TIMBRES[cle]; if(!t) return;
  const v=voixParGenre(t.genre);
  if(v){ voix=v; voixPrete=true; S.voix.nom=v.name; }
  S.voix.hauteur=t.hauteur; S.voix.vitesse=t.vitesse; S.voix.timbre=cle;
  const rh=$('#rg-hauteur'), rv=$('#rg-vitesse'), sel=$('#sel-voix');
  if(rh){ rh.value=t.hauteur; $('#v-hauteur').textContent=t.hauteur.toFixed(2); }
  if(rv){ rv.value=t.vitesse; $('#v-vitesse').textContent=t.vitesse.toFixed(2); }
  if(sel && voix) sel.value=voix.name;
  garderVoix(); majNoteVoix();
}
function essaiVoix(){ humeur('saute',700); dire('Bonjour ! Moi c’est Rex. On va bien travailler aujourd’hui !'); }
function garderVoix(){ const m=memoire(); m.voix={nom:S.voix.nom,hauteur:S.voix.hauteur,vitesse:S.voix.vitesse,timbre:S.voix.timbre,timbreEL:S.voix.timbreEL}; sauver(m); }
function majNoteVoix(){
  const n=$('#note-voix'); if(!n) return;
  if(S.voix.timbre==='eleven' && VOIX_EL.actif){
    n.textContent='Vraie voix : '+VOIX_EL.nom+'. '+VOIX_EL.enCache+' phrases déjà fabriquées et gardées sur la machine'
      +(VOIX_EL.gratuit?' — ces voix sont gratuites et ne coûtent rien.'
                       :' — '+VOIX_EL.depense+' caractères dépensés depuis le début.')
      +' La première fois qu’une phrase est dite, elle met une seconde ou deux à arriver ; ensuite elle est immédiate, même sans réseau.'
      +' Les curseurs ci-dessous ne règlent que la voix de l’ordinateur.';
    return;
  }
  n.textContent = VOIX_FR.length>1
    ? 'Cette machine a '+VOIX_FR.length+' voix françaises. Si la hauteur ne change rien, essayez Safari : il la respecte toujours.'
    : (VOIX_FR.length===1
        ? 'Une seule voix française installée ('+VOIX_FR[0].name+'). Pour en ajouter : Préférences Système → Accessibilité → Contenu énoncé → Voix du système → Personnaliser → Français.'
        : 'Aucune voix française trouvée : Rex affiche le texte sans le dire.');
}



function panneauVoix(){
  return '<div class="bloc"><span class="lab">La voix de Rex</span><div class="choix" id="g-timbre">'+
     (VOIX_EL.actif
        ? (VOIX_EL.timbres.length
            ? VOIX_EL.timbres.map(t=>'<button class="pill" data-v="el:'+esc(t.cle)+'" aria-pressed="'+
                (S.voix.timbre==='eleven' && S.voix.timbreEL===t.cle)+'">🎙️ '+esc(t.nom)+'</button>').join('')
            : '<button class="pill" data-v="eleven" aria-pressed="'+(S.voix.timbre==='eleven')+'">🎙️ Vraie voix'+(VOIX_EL.nom?' ('+esc(VOIX_EL.nom)+')':'')+'</button>')
        : '')+
     Object.keys(TIMBRES).map(k=>'<button class="pill" data-v="'+k+'" aria-pressed="'+(S.voix.timbre===k)+'">'+TIMBRES[k].nom+'</button>').join('')+
   '</div>'+
   '<details class="reglages"><summary>Régler finement la voix</summary>'+
     '<div class="rangee"><span class="t">Voix</span><select id="sel-voix"></select></div>'+
     '<div class="rangee"><span class="t">Hauteur</span><input type="range" id="rg-hauteur" min="0.5" max="2" step="0.05" value="'+S.voix.hauteur+'"><span class="val" id="v-hauteur">'+S.voix.hauteur.toFixed(2)+'</span></div>'+
     '<div class="rangee"><span class="t">Vitesse</span><input type="range" id="rg-vitesse" min="0.6" max="1.3" step="0.05" value="'+S.voix.vitesse+'"><span class="val" id="v-vitesse">'+S.voix.vitesse.toFixed(2)+'</span></div>'+
     '<button class="btn ghost" id="btn-ecouter">🔊 Écouter Rex</button>'+
     '<p class="sous" id="note-voix" style="margin:10px 0 0;font-size:.95rem"></p>'+
   '</details></div>';
}
function cablerPanneauVoix(){
  // réglage de la voix
  const sel=$('#sel-voix'); if(sel){ listeVoix(sel); sel.addEventListener('change',()=>{ poserVoix(sel.value); essaiVoix(); }); }
  $('#g-timbre').addEventListener('click',e=>{
    const b=e.target.closest('.pill'); if(!b) return;
    [...$('#g-timbre').children].forEach(x=>x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
    appliquerTimbre(b.dataset.v); essaiVoix();
  });
  ['hauteur','vitesse'].forEach(k=>{
    const r=$('#rg-'+k); if(!r) return;
    r.addEventListener('input',()=>{ S.voix[k]=parseFloat(r.value); $('#v-'+k).textContent=S.voix[k].toFixed(2); });
    r.addEventListener('change',()=>{ S.voix.timbre='perso'; garderVoix(); essaiVoix(); });
  });
  const be=$('#btn-ecouter'); if(be) be.addEventListener('click',essaiVoix);
  majNoteVoix();

}

/* ============================================================
   La démonstration : Rex ne dit pas « on ajoute », il ajoute
   devant l'enfant. Chaque étape montre le geste, puis Rex parle.
   ============================================================ */
function rendreDemo(e){
  if(e.objets){
    const o=e.objets, n=o.n|0, neufs=o.nouveaux|0, barres=o.barres|0;
    let h='<div class="demo-rangee">';
    for(let i=0;i<n;i++){
      const neuf = neufs && i >= n-neufs;
      const barre = barres && i >= n-barres;
      h+='<span class="demo-objet'+(neuf?' neuf':'')+(barre?' barre':'')+'"'+
         ' style="animation-delay:'+(i*90)+'ms">'+
         (o.compte?'<span class="demo-num">'+(i+1)+'</span>':'')+o.e+'</span>';
    }
    return h+'</div>';
  }
  if(e.piles){
    return '<div class="demo-piles'+(e.paires?' paires':'')+'">'+e.piles.map(function(p){
      let h='<div class="demo-pile"><span class="demo-etiq">'+(p.nom||'')+'</span>';
      for(let i=0;i<(p.n|0);i++){
        const barre = p.barres && i >= p.n-p.barres;
        const seul  = p.seuls  && i >= p.n-p.seuls;
        h+='<span class="demo-objet'+(barre?' barre':'')+(seul?' seul':'')+(p.neuf?' neuf':'')+
           '" style="animation-delay:'+(i*80)+'ms">'+p.e+'</span>';
      }
      return h+'</div>';
    }).join('')+'</div>';
  }
  if(e.assemble){
    const a=e.assemble;
    return '<div class="demo-assemble">'+
      '<span class="demo-morceau gauche">'+a.a+'</span>'+
      (a.b ? '<span class="demo-morceau droite">'+a.b+'</span>' : '')+
      (a.mot ? '<span class="demo-fleche">→</span><span class="demo-mot">'+a.mot+'</span>' : '')+
    '</div>';
  }
  if(e.grand){
    return '<div class="demo-grand">'+
      (e.grand.avant||'')+
      (e.grand.fort ? '<span class="demo-fort">'+e.grand.fort+'</span>' : '')+
      (e.grand.apres||'')+'</div>';
  }
  return '<div class="demo-grand">'+(e.montre||'')+'</div>';
}

/* joue la démonstration pas à pas, chaque étape parlée */
function jouerDemo(hote, etapes, apres, qui){
  const cible = typeof hote==='string' ? document.querySelector(hote) : hote;
  if(!cible || !etapes || !etapes.length){ if(apres) apres(); return; }
  let i=0;
  const pas = ()=>{
    if(i >= etapes.length){ humeur('montre',1800); if(apres) apres(); return; }
    const e = etapes[i++];
    cible.innerHTML = rendreDemo(e);
    humeur(e.humeur || 'explique');
    dire(e.texte, ()=>setTimeout(pas, 400), qui);
  };
  pas();
}

/* ---------- tirer une question ---------- */
function tirerQuestion(id, opts){
  const sv=SAVOIRS[id];
  const q=sv.gen(opts||{});
  q.id=id; q.dom=sv.dom; q.nom=sv.nom;
  /* une question peut donner SA technique, avec ses nombres à elle :
     un exemple figé qui ne colle pas à l'énoncé embrouille plus qu'il n'aide. */
  q.technique = q.technique || sv.technique;
  return q;
}

/* ---------- le coin technique, quand ça n'est pas trouvé ---------- */
function blocTechnique(q){
  return '<div class="technique">'+
    '<span class="t">'+(window.REX_MARQUE||'🦖 La technique de Rex')+'</span>'+
    '<p>'+q.technique+'</p>'+
    '<p class="reponse-dite">'+q.explication+'</p>'+
  '</div>';
}

/* ---------- montage de la scène ---------- */
let hoteActuel=null;
function monterRex(ou){
  const hote = typeof ou==='string' ? document.querySelector(ou) : ou;
  if(!hote) return false;
  if(hote===hoteActuel) return true;
  /* un seul Rex à la fois : deux scènes montées, ce sont deux fois les mêmes
     identifiants, et c'est le dinosaure caché qui recevrait la parole. */
  if(hoteActuel) hoteActuel.innerHTML='';
  hote.innerHTML = SCENE;
  hoteActuel = hote;
  rex = hote.querySelector('#rex');
  bulle = hote.querySelector('#bulle');
  lancerClignement();
  vivre();
  surveillerLesFenetres();

  /* On tente la 3D. Si elle prend, elle remplace le dessin ; sinon il reste. */
  if(window.REX3D && !REX3D.pret()){
    const boite = hote.querySelector('.rex-boite');
    if(boite){
      const bac = document.createElement('div');
      bac.id = 'rex-3d';
      bac.style.cssText = 'width:100%;aspect-ratio:1/1;max-height:60vh';
      boite.parentNode.insertBefore(bac, boite);
      REX3D.monter(bac).then(function(ok){
        if(ok){ boite.style.display = 'none'; rex = bac; REX3D.humeur(humeurFixe||''); }
        else  { bac.remove(); }
      });
    }
  }
  return true;
}

window.REX = {
  $:$, rnd:rnd, pick:pick, mel:mel, esc:esc, norm:norm, lev:lev, nf:nf,
  parseNombre:parseNombre, estJuste:estJuste, rendreVisuel:rendreVisuel,
  SAVOIRS:SAVOIRS, PROG:PROG, ALIAS_LETTRE:ALIAS_LETTRE,
  dire:dire, direSuite:direSuite, taire:taire, humeur:humeur, bip:bip,
  ecouter:ecouter, stopEcoute:stopEcoute, MICRO_OK:MICRO_OK,
  memoire:memoire, sauver:sauver,
  VOIX_EL:VOIX_EL, sonderVoixEL:sonderVoixEL, chargerVoix:chargerVoix,
  voix:REGL, panneauVoix:panneauVoix, cablerPanneauVoix:cablerPanneauVoix,
  monterRex:monterRex, TIMBRES:TIMBRES, NATIF:NATIF, VOIX_NATIVE:VOIX_NATIVE,
  fenetreMuette:fenetreMuette,
  STATIQUE:STATIQUE,
  tirerQuestion:tirerQuestion, blocTechnique:blocTechnique, HUMEURS:HUMEURS,
  jouerDemo:jouerDemo, rendreDemo:rendreDemo
};
})();
