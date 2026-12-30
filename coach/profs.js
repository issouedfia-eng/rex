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
        <div class="voile"></div>
        <div class="bulle" id="bulle" aria-live="polite">Bonjour. Installe-toi, on commence.</div>
      </div>`;

/* ------------------------------------------------------------
   Le décor et la peau « grands élèves ».
   Tout est ici : la page de sciences charge ce fichier, et rien
   d'autre ne bouge dans rex.css.
   ------------------------------------------------------------ */
const CSS = `
:root{ --or:#E7B64B; }
/* le fond sombre ne doit PAS teindre la carte blanche : la couleur du texte
   se pose la ou elle sert, jamais sur body. */
body{background:linear-gradient(170deg,#0F1621,#1B2838 60%,#16202C)!important}

.barre{background:rgba(10,16,24,.82)!important;border-bottom:1px solid rgba(255,255,255,.08)!important;
  backdrop-filter:blur(8px)}
.barre .marque{color:#F2F5F9!important;letter-spacing:.01em}
.barre .pastille{background:var(--or)!important;color:#1A1208!important}
.barre .btn.ghost{background:rgba(255,255,255,.07)!important;color:#D7E0EC!important;
  border-color:rgba(255,255,255,.14)!important}

/* ====== le professeur ====== */
.col-rex{padding:0!important;background:none!important}
.prof{position:relative;border-radius:18px;overflow:hidden;background:#0D1520;
  box-shadow:0 26px 54px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,255,255,.07);
  aspect-ratio:3/4;max-height:74vh}
.prof img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}
.prof .c-repos{display:block}
/* il applaudit quand c'est trouve, il ecarte les bras quand ca rate,
   et le reste du temps il attend. */
#rex.bravo .c-repos,#rex.encourage .c-repos{display:none}
#rex.bravo .c-bravo,#rex.encourage .c-bravo{display:block}
#rex.oups .c-repos,#rex.triste .c-repos{display:none}
#rex.oups .c-non,#rex.triste .c-non{display:block}

.prof .voile{position:absolute;left:0;right:0;bottom:0;height:48%;
  background:linear-gradient(transparent,rgba(6,11,18,.5) 36%,rgba(6,11,18,.94))}
.col-rex .bulle{position:absolute!important;left:0;right:0;bottom:0;z-index:2;
  background:none!important;border:0!important;box-shadow:none!important;
  color:#F4F7FB!important;font-family:'Baloo 2',system-ui,sans-serif;font-weight:600;
  font-size:clamp(1rem,1.35vw,1.4rem);line-height:1.45;
  padding:18px 20px 20px!important;margin:0!important;min-height:0;
  text-shadow:0 2px 8px rgba(0,0,0,.85)}
.col-rex .bulle:after,.col-rex .bulle:before{display:none!important}
#rex.parle{animation:souffle 2.4s ease-in-out infinite}
@keyframes souffle{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}

/* ====== la carte des exercices ====== */
.carte{background:#FFFDF8!important;border:1px solid rgba(0,0,0,.08)!important;
  border-radius:16px!important;box-shadow:0 22px 48px rgba(0,0,0,.42)!important}
.carte,.carte .accueil{color:#16202C}
.consigne{font-size:clamp(1.3rem,2.1vw,1.85rem)!important;line-height:1.35!important;color:#16202C!important}
.rep{border-radius:12px!important;border-width:2px!important;font-size:clamp(1.05rem,1.5vw,1.3rem)!important;
  padding:18px 16px!important}
.etiq{border-radius:8px!important;letter-spacing:.02em;text-transform:none}
.btn{border-radius:12px!important}
.btn.vert{background:#1E7A4D!important}
.micro{border-radius:12px!important}
.scenevis{background:#FAF7EF!important;border-radius:12px!important}
.technique{border-radius:12px!important}
.accueil h1{color:#16202C}
.accueil .sous,.accueil .lab{color:#5A6676!important}
.accueil .pill[aria-pressed="true"]{background:var(--or)!important;color:#1A1208!important;
  border-color:#C9962F!important}

@media (max-width:820px){ .prof{aspect-ratio:4/3;max-height:42vh} }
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
