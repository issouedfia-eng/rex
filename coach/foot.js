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
   2. La célébration — elle se joue À LA PLACE DU COACH.

   Pas de page, pas de carte, pas de plein écran : le coach s'efface et
   le joueur prend sa place dans le même cadre, le temps de sa
   célébration. C'est une transition, pas une interruption.
   ------------------------------------------------------------ */
const JOUEURS={
  cr7:{gif:'media/cr7.webp', nom:'Cristiano Ronaldo', cri:'SIIIUUU !'},
  ney:{gif:'media/ney.webp', nom:'Neymar Jr',         cri:'OLÉ !'},
  leo:{gif:'media/leo.webp', nom:'Lionel Messi',      cri:'POUR TOI !'}
};
/* Un joueur par célébration, chacun son tour. */
const ORDRE=['cr7','ney','leo'];
const PASTILLES=['⚽','🎉','🏆','⭐','🔥','🥇'];

let minuteur=null, tour=0;

function fete(secondes, quand){
  const cadre=document.querySelector('.prof');
  if(!cadre) return;
  const boite=cadre.querySelector('.joueur'), bulles=cadre.querySelector('.bulles');
  if(!boite) return;
  clearTimeout(minuteur);

  /* 'parfait' = la série sans faute : on reprend le dernier joueur,
     mais plus longtemps et avec plus de pastilles. */
  const parfait = (quand === 'parfait');
  const cle = ORDRE[(parfait ? tour : tour++) % ORDRE.length];
  const j = JOUEURS[cle];

  boite.innerHTML = '<img src="'+j.gif+'" alt="'+j.nom+'">'+
                    '<span class="cri">'+(parfait ? 'QUELLE SÉRIE !' : j.cri)+'</span>'+
                    '<span class="qui">'+j.nom+'</span>';
  let h='';
  for(let k=0;k<(parfait?22:12);k++){
    h+='<i style="left:'+(5+Math.random()*88).toFixed(0)+'%;'+
       'animation-duration:'+(1.5+Math.random()*1.3).toFixed(2)+'s;'+
       'animation-delay:'+(Math.random()*.7).toFixed(2)+'s;'+
       '--t:'+(Math.random()*720-360).toFixed(0)+'deg">'+
       PASTILLES[Math.floor(Math.random()*PASTILLES.length)]+'</i>';
  }
  if(bulles) bulles.innerHTML=h;
  cadre.classList.add('fete');

  minuteur=setTimeout(function(){
    cadre.classList.remove('fete');
    boite.innerHTML=''; if(bulles) bulles.innerHTML='';
  }, Math.max(1500, (secondes||3.5)*1000));
}

window.FOOT = {fete:fete, nbFetes:ORDRE.length, tenue:function(){}, pret:function(){return true;}};
})();
