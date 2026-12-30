/* ============================================================
   La célébration : le but marqué.

   Une seule chose : FOOT.fete(secondes, question) — le but marqué, avec
   le joueur dont c'est le tour. La scène de classe est dans profs.js.

   ponytail: pas de moteur ici, pas de contenu. Juste la peau.
   ============================================================ */
(function(){
"use strict";

/* ponytail: la scène et le titre viennent de profs.js. Ce fichier ne garde
   que la célébration — c'est tout ce qu'on lui demande. */

/* ------------------------------------------------------------
   2. La célébration
   ------------------------------------------------------------ */
const CSS = `
.fete-foot{position:fixed;inset:0;z-index:70;pointer-events:none;overflow:hidden;
  display:grid;place-items:center;font-family:'Baloo 2',system-ui,sans-serif}
.fete-foot .pelouse{display:none}
.fete-foot .gradin{position:absolute;inset:0;
  background:radial-gradient(130% 95% at 50% 36%, #1A2A46 0%, #0A1120 72%)}
.fete-foot .foule span{position:absolute;width:12px;height:12px;border-radius:50%;
  animation:foule-saute .5s ease-in-out infinite alternate}
@keyframes foule-saute{from{transform:translateY(0)}to{transform:translateY(-9px)}}
.fete-foot .cri{position:relative;z-index:3;text-align:center;color:#fff;
  text-shadow:0 6px 0 rgba(0,0,0,.35);animation:cri-pop .5s cubic-bezier(.2,1.6,.4,1)}
.fete-foot .cri .mot{display:block;font-size:clamp(2.6rem,9vw,6rem);font-weight:800;letter-spacing:.04em}
.fete-foot .cri .qui{display:block;font-size:clamp(1rem,2.6vw,1.6rem);font-weight:700;opacity:.92;margin-top:4px}
@keyframes cri-pop{from{transform:scale(.3) rotate(-8deg);opacity:0}to{transform:scale(1);opacity:1}}
.fete-foot .joueurs{position:relative;z-index:2;display:flex;gap:min(5vw,56px);align-items:flex-end;
  margin:3vh 0 26px}
.fete-foot .conf{position:absolute;top:-24px;width:13px;height:20px;border-radius:3px;
  animation:conf-tombe linear forwards}
@keyframes conf-tombe{to{transform:translateY(112vh) rotate(760deg);opacity:.15}}

/* --- les poses : c'est la photo qui célèbre --- */
.fete-foot .carte{position:relative;border-radius:22px;overflow:hidden;
  width:clamp(190px,34vw,380px);aspect-ratio:3/4;max-height:58vh;box-shadow:0 18px 40px rgba(0,0,0,.45);
  border:5px solid #fff;background:#0E1626;transform-origin:50% 100%}
.fete-foot .carte img{width:100%;height:100%;object-fit:cover;display:block}


.fete-foot .carte .nom{position:absolute;left:0;right:0;bottom:0;padding:22px 6px 9px;
  font-weight:800;font-size:clamp(.78rem,1.7vw,1.05rem);color:#fff;text-align:center;
  background:linear-gradient(transparent,rgba(0,0,0,.82))}
.fete-foot .carte.siuuu{animation:c-siuuu 1.15s cubic-bezier(.3,1.5,.4,1)}
@keyframes c-siuuu{0%{transform:translateY(0)}26%{transform:translateY(-86px) rotateY(180deg)}
  56%{transform:translateY(0) rotateY(360deg)}72%{transform:translateY(-18px)}100%{transform:translateY(0)}}
.fete-foot .carte.sprint{animation:c-sprint .3s ease-in-out infinite alternate}
@keyframes c-sprint{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-17px) rotate(4deg)}}
.fete-foot .carte.genoux{animation:c-genoux 1.25s ease-out}
@keyframes c-genoux{0%{transform:translateX(-120px) rotate(-16deg)}62%{transform:translateX(0) rotate(7deg)}100%{transform:translateX(0)}}
.fete-foot .carte.epaules{animation:c-epaules .32s ease-in-out infinite alternate}
@keyframes c-epaules{from{transform:rotate(-7deg) translateY(0)}to{transform:rotate(7deg) translateY(-9px)}}
.fete-foot .carte.ciel{animation:c-ciel 1.2s ease-out}
@keyframes c-ciel{0%{transform:translateY(34px) scale(.86)}45%{transform:translateY(-30px) scale(1.06)}100%{transform:translateY(0) scale(1)}}
.fete-foot .carte.danse{animation:c-danse .55s ease-in-out infinite}
@keyframes c-danse{0%,100%{transform:translateX(-14px) rotate(-6deg)}50%{transform:translateX(14px) rotate(6deg)}}
.fete-foot .carte.brandi{animation:c-brandi 1s cubic-bezier(.2,1.5,.4,1)}
@keyframes c-brandi{0%{transform:translateY(90px) scale(.5);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}
.fete-foot .joueurs>*:nth-child(2) .carte{animation-delay:.14s}
/* à trois, les cartes doivent tenir dans l'écran */
.fete-foot .joueurs:has(>*:nth-child(3)) .carte{width:clamp(130px,21vw,250px)}
.fete-foot .joueurs>*:nth-child(3) .carte{animation-delay:.28s}

.fete-foot .credit{position:absolute;left:0;right:0;bottom:4px;z-index:4;text-align:center;
  font-family:system-ui,sans-serif;font-size:10px;line-height:1.35;color:#fff;opacity:.62}

.fete-foot .but{position:absolute;z-index:2;left:50%;bottom:16%;transform:translateX(-50%)}
.fete-foot .ballon-tir{position:absolute;z-index:3;left:6%;bottom:14%;font-size:clamp(34px,6vw,64px);
  animation:tir 1.05s cubic-bezier(.3,.1,.6,1) forwards}
@keyframes tir{0%{left:4%;bottom:12%;transform:rotate(0)}
  55%{bottom:40%}100%{left:49%;bottom:26%;transform:rotate(900deg)}}
@media (prefers-reduced-motion: reduce){
  .fete-foot *{animation-duration:.01ms !important;animation-iteration-count:1 !important}
}`;

/* Les trois joueurs, en vraie photo.
   Wikimedia Commons, CC BY-SA 4.0, Bryan Berlin — voir photos/CREDITS.md.
   La licence oblige à citer : le crédit est affiché en bas de la célébration. */
const JOUEURS={
  /* Ses images a lui, en webp anime. Le cadre est vertical comme elles. */
  cr7:{gif:'media/cr7.webp', nom:'Cristiano Ronaldo'},
  ney:{gif:'media/ney.webp', nom:'Neymar Jr'},
  leo:{gif:'media/leo.webp', nom:'Lionel Messi'}
};
const CREDIT='';

function carte(cle, pose){
  const j=JOUEURS[cle];
  return '<div class="carte '+pose+'">'+
         '<img src="'+j.gif+'" alt="'+j.nom+'" loading="eager">'+
         '<span class="nom">'+j.nom+'</span></div>';
}

/* Un joueur par celebration, dans l'ordre : Cristiano, Neymar, Messi. */
const ORDRE=['cr7','ney','leo'];
function fetesDe(cle){ return FETES.filter(function(f){ return f.qui_la.indexOf(cle)>=0; }); }

const FETES=[
  {cri:'SIIIUUU !',       qui:'le saut de Cristiano',     pose:'siuuu',   qui_la:['cr7']},
  {cri:'BUUUT !',         qui:'Cristiano file au poteau', pose:'sprint',  qui_la:['cr7'], ballon:true},
  {cri:'OLÉ !',           qui:'la danse de Neymar',       pose:'epaules', qui_la:['ney']},
  {cri:'GLISSADE !',      qui:'Neymar à genoux',          pose:'genoux',  qui_la:['ney']},
  {cri:'POUR TOI !',      qui:'Messi montre le ciel',     pose:'ciel',    qui_la:['leo']},
  {cri:'LE MAILLOT !',    qui:'Messi devant le stade',    pose:'brandi',  qui_la:['leo']},
  {cri:'QUELLE ÉQUIPE !', qui:'tous les trois',           pose:'danse',   qui_la:['cr7','ney','leo']},
  {cri:'TRIPLÉ !',        qui:'trois buts d’affilée',     pose:'siuuu',   qui_la:['cr7','leo','ney'], ballon:true}
];

const COUL=['#F2C94C','#EB5757','#2F80ED','#27AE60','#9B51E0','#F2994A','#FFFFFF'];
let style=null, boite=null, minuteur=null, dernier=null;

function poser(){
  if(style) return;
  style=document.createElement('style');
  style.textContent=CSS;
  document.head.appendChild(style);
}

function fete(secondes, question){
  poser();
  if(boite) boite.remove();
  clearTimeout(minuteur);

  /* Le joueur est donné par le numéro de la question : Cristiano, puis
     Neymar, puis Messi, et on recommence. Parmi ses célébrations, une au
     hasard — mais jamais la même que la fois d'avant. */
  /* 'parfait' = la série sans faute : les trois joueurs, rien de moins. */
  const lot = (question === 'parfait')      ? FETES.filter(function(f){ return f.qui_la.length>1; })
            : (typeof question==='number')  ? fetesDe(ORDRE[question % ORDRE.length])
            : FETES;
  const bassin = lot.length ? lot : FETES;
  let i=Math.floor(Math.random()*bassin.length);
  if(bassin.length>1 && bassin[i]===dernier) i=(i+1)%bassin.length;
  const f=bassin[i];
  dernier=f;

  boite=document.createElement('div');
  boite.className='fete-foot';

  let foule='';
  for(let k=0;k<34;k++){
    foule+='<span style="left:'+(2+Math.random()*96).toFixed(1)+'%;top:'+(6+Math.random()*52).toFixed(1)+'%;'+
           'background:'+COUL[k%COUL.length]+';animation-delay:'+(Math.random()*.5).toFixed(2)+'s"></span>';
  }
  let conf='';
  for(let k=0;k<46;k++){
    conf+='<i class="conf" style="left:'+(Math.random()*100).toFixed(1)+'%;'+
          'background:'+COUL[k%COUL.length]+';animation-duration:'+(1.5+Math.random()*1.6).toFixed(2)+'s;'+
          'animation-delay:'+(Math.random()*.7).toFixed(2)+'s"></i>';
  }

  boite.innerHTML =
    '<div class="gradin"></div><div class="pelouse"></div>'+
    '<div class="foule">'+foule+'</div>'+
    (f.ballon?'<svg class="but" width="190" height="110" viewBox="0 0 190 110">'+
       '<rect x="6" y="10" width="178" height="92" fill="none" stroke="#fff" stroke-width="7" rx="3"/>'+
       '<path d="M12,16 h166 M12,34 h166 M12,52 h166 M12,70 h166 M12,88 h166" stroke="#fff" stroke-width="1.4" opacity=".55"/>'+
       '<path d="M30,16 v80 M60,16 v80 M90,16 v80 M120,16 v80 M150,16 v80" stroke="#fff" stroke-width="1.4" opacity=".55"/>'+
     '</svg><span class="ballon-tir">⚽</span>':'')+
    '<div class="cri"><span class="mot">'+f.cri+'</span><span class="qui">'+f.qui+'</span></div>'+
    '<div class="joueurs">'+f.qui_la.map(function(c){
        return '<div>'+carte(c, f.pose)+'</div>';
      }).join('')+'</div>'+
    conf;

  document.body.appendChild(boite);
  minuteur=setTimeout(function(){ if(boite){ boite.remove(); boite=null; } },
                      Math.max(1200,(secondes||3)*1000));
}

/* le moteur appelle tenue(domaine) ; ici elle ne change rien pour l'instant */
window.FOOT = {fete:fete, nbFetes:FETES.length, tenue:function(){}, pret:function(){return true;}};
})();
