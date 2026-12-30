/* ============================================================
   Le maître et la maîtresse.

   Un seul dessin, deux apparences. On ne monte JAMAIS deux scènes :
   deux fois les mêmes identifiants, et c'est la copie cachée qui
   reçoit la parole. Ici, #rex porte la classe « mme » ou « mr », et
   ce sont les cheveux, le col et le teint qui changent — les ids
   restent uniques.

   Les identifiants internes sont ceux de Rex (#rex-tout, #tete, #bras,
   #machoire, #paupiere, #sourcil, #lunettes, #baguette, #chapeau),
   donc toutes les animations d'humeur de rex.css s'appliquent telles
   quelles. Le portrait est en buste, pas en pied : à cette taille on
   voit le visage, et c'est le visage qui porte la leçon.
   ============================================================ */
(function(){
"use strict";

window.REX_MARQUE = '✎ La méthode du Professeur Coach';

/* #rex EST le cadre du professeur : le moteur pose ses classes d'humeur
   dessus, et le CSS n'a plus qu'à montrer la bonne image. Pas de .rex-boite :
   elle ne servait qu'a la 3D, qui n'est pas chargee ici. */
window.REX_SCENE = `      <div class="prof" id="rex">
        <img class="c-repos" src="media/coach-repos.webp" alt="Le Professeur Coach">
        <img class="c-bravo" src="media/coach-bravo.webp" alt="" loading="eager">
        <img class="c-non"   src="media/coach-non.webp"   alt="" loading="eager">
        <div class="joueur" aria-hidden="true"></div>
        <div class="bulles" aria-hidden="true"></div>
        <div class="voile"></div>
        <div class="bulle" id="bulle" aria-live="polite">Bonjour. Installe-toi, on commence.</div>
      </div>`;

/* ------------------------------------------------------------
   Le décor et la peau « grands élèves ».
   Tout est ici : la page de sciences charge ce fichier, et rien
   d'autre ne bouge dans rex.css.
   ------------------------------------------------------------ */
const CSS = `
:root{ --or:#C9962F; --encre:#16202C; --encre2:#5A6676; }
/* fond clair : le professeur est détouré, il se tient sur du blanc. */
body{background:#F4F1EA!important}

.barre{background:#FFFFFF!important;border-bottom:1px solid rgba(0,0,0,.08)!important}
.barre .marque{color:var(--encre)!important;letter-spacing:.01em}
.barre .pastille{background:var(--or)!important;color:#fff!important}
.barre .btn.ghost{background:#F4F1EA!important;color:#44505F!important;
  border-color:rgba(0,0,0,.1)!important}

/* ====== le professeur ====== */
.col-rex{padding:0!important;background:none!important}
.prof{position:relative;background:#fff;border-radius:18px;
  border:1px solid rgba(0,0,0,.07);box-shadow:0 10px 30px rgba(20,30,45,.09);
  padding:10px 10px 0;display:flex;flex-direction:column;align-items:center}
.prof img{width:100%;max-width:330px;height:auto;display:none}
.prof .c-repos{display:block}
/* Il applaudit UNIQUEMENT quand c'est trouvé.
   « encourage » arrive juste après une erreur : l'y relier le faisait
   applaudir une faute. Il reste neutre pendant qu'on cherche. */
#rex.bravo .c-repos{display:none}
#rex.bravo .c-bravo{display:block}
#rex.oups .c-repos,#rex.triste .c-repos{display:none}
#rex.oups .c-non,#rex.triste .c-non{display:block}

/* ====== la célébration se joue ICI, à la place du coach ====== */
.prof .joueur{position:absolute;inset:10px 10px 0;z-index:3;display:none;
  align-items:flex-end;justify-content:center;background:#fff;border-radius:14px}
.prof.fete .joueur{display:flex;animation:entree .45s cubic-bezier(.2,1.5,.4,1)}
.prof.fete .c-repos,.prof.fete .c-bravo,.prof.fete .c-non{visibility:hidden}
@keyframes entree{from{opacity:0;transform:translateX(26%) scale(.9)}to{opacity:1;transform:none}}
.prof .joueur img{width:100%;max-width:330px;height:auto;display:block}
.prof .joueur .cri{position:absolute;left:0;right:0;top:6%;text-align:center;
  font-family:'Baloo 2',system-ui,sans-serif;font-weight:800;color:#1E7A4D;
  font-size:clamp(1.5rem,3.4vw,2.6rem);letter-spacing:.02em;
  text-shadow:0 2px 0 #fff,0 0 14px #fff;animation:cri .5s cubic-bezier(.2,1.6,.4,1)}
@keyframes cri{from{transform:scale(.4) rotate(-7deg);opacity:0}to{transform:none;opacity:1}}
.prof .joueur .qui{position:absolute;left:0;right:0;bottom:8px;text-align:center;
  font-family:'Baloo 2',system-ui,sans-serif;font-weight:700;color:#5A6676;font-size:.95rem}
/* les pastilles qui montent, à la place des confettis plein écran */
.prof .bulles{position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden;display:none}
.prof.fete .bulles{display:block}
.prof .bulles i{position:absolute;bottom:-24px;font-size:26px;animation:monte linear forwards}
@keyframes monte{to{transform:translateY(-105%) rotate(var(--t));opacity:0}}
.prof .voile{display:none}

/* ce qu'il dit : une bulle posée sous lui */
.col-rex .bulle{position:static!important;width:100%;
  background:#FFF8E6!important;border:2px solid #F0E2C6!important;border-radius:14px!important;
  box-shadow:none!important;color:var(--encre)!important;
  font-family:'Baloo 2',system-ui,sans-serif;font-weight:600;
  font-size:clamp(1rem,1.3vw,1.3rem);line-height:1.45;
  padding:14px 16px!important;margin:4px 0 12px!important;min-height:0}
.col-rex .bulle:after,.col-rex .bulle:before{display:none!important}
#rex.parle{animation:souffle 2.4s ease-in-out infinite}
@keyframes souffle{0%,100%{transform:scale(1)}50%{transform:scale(1.01)}}

/* ====== la carte des exercices ====== */
.carte{background:#fff!important;border:1px solid rgba(0,0,0,.07)!important;
  border-radius:16px!important;box-shadow:0 10px 30px rgba(20,30,45,.09)!important}
.carte,.carte .accueil{color:var(--encre)}
.consigne{font-size:clamp(1.3rem,2.1vw,1.85rem)!important;line-height:1.35!important;color:var(--encre)!important}
.rep{border-radius:12px!important;border-width:2px!important;font-size:clamp(1.05rem,1.5vw,1.3rem)!important;
  padding:18px 16px!important}
.etiq{border-radius:8px!important;letter-spacing:.02em;text-transform:none}
.btn{border-radius:12px!important}
.btn.vert{background:#1E7A4D!important}
.micro{border-radius:12px!important}
.scenevis{background:#FAF7EF!important;border-radius:12px!important}
.technique{border-radius:12px!important}
.accueil h1{color:var(--encre)}
.accueil .sous,.accueil .lab{color:var(--encre2)!important}
.accueil .pill[aria-pressed="true"]{background:var(--or)!important;color:#fff!important;
  border-color:#B0831F!important}

@media (max-width:820px){ .prof img{max-width:190px} }
`;
const st=document.createElement('style');
st.textContent=CSS;
document.head.appendChild(st);

/* ------------------------------------------------------------
   Qui parle. Le maître interroge, la maîtresse explique :
   deux voix valent mieux qu'une, l'enfant sait où il en est.
   ------------------------------------------------------------ */
let actuel='maitre';
/* Il n'y a qu'un professeur a l'ecran — ce sont les voix qui alternent.
   La fonction reste pour que le moteur n'ait rien a savoir de tout ca. */
function qui(q){ actuel = (q==='maitresse') ? 'maitresse' : 'maitre'; return actuel; }
/* Une image animee cachee continue de tourner : quand on la montre, on
   tombe au milieu du geste. On recharge sa source pour qu'elle reparte du
   debut — l'applaudissement commence au moment ou l'enfant trouve. */
function relancer(){
  const r=document.querySelector('#rex'); if(!r) return;
  const vue=[...r.querySelectorAll('img')].find(i=>getComputedStyle(i).display!=='none');
  if(!vue || vue===relancer.derniere) return;
  relancer.derniere=vue;
  const src=vue.getAttribute('src');
  vue.setAttribute('src',''); vue.setAttribute('src',src);
}
function surveiller(){
  const r=document.querySelector('#rex');
  if(!r){ setTimeout(surveiller,300); return; }
  new MutationObserver(relancer).observe(r,{attributes:true,attributeFilter:['class']});
}
surveiller();

window.PROFS = {qui:qui, actuel:function(){ return actuel; }};
})();
