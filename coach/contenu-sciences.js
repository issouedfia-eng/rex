/* ============================================================
   Le contenu du Coach : Sciences + Agriculture, niveau CM1.

   Tiré mot pour mot du cahier (octobre–décembre 2026) : le corps humain,
   le squelette, les articulations, les muscles, les accidents des os, le
   système nerveux, les organes des sens, l'œil, l'oreille, la plante.

   Même contrat que contenu-cp.js : CONTENU(outils) rend { SAVOIRS, PROG }.
   Rien ici ne touche au moteur.
   ============================================================ */
window.CONTENU = function(O){
"use strict";
const rnd=O.rnd, pick=O.pick, mel=O.mel, norm=O.norm;

/* ------------------------------------------------------------
   Les dessins viennent de schemas.js.
     pic(clé)  — un objet seul, sans légende : ça sert de RÉPONSE.
     pla(clé)  — un schéma légendé : ça sert d'ÉNONCÉ.
   ------------------------------------------------------------ */
const SCH = window.SCHEMAS || {PICTOS:{}, PLANCHES:{}};
function pic(k){ return SCH.PICTOS[k] || ''; }
function pla(k){ return SCH.PLANCHES[k] || ''; }

/* le nom de chaque dessin : il sert de réponse quand on choisit une image,
   et de texte caché pour le micro et les lecteurs d'écran. */
const NOMP={
  nez:'le nez', oeil:'l’œil', oreille:'l’oreille', langue:'la langue', peau:'la peau',
  cerveau:'le cerveau', nerf:'un nerf', moelle:'la moelle épinière',
  'os-long':'un os long', 'os-court':'un os court', 'os-plat':'un os plat',
  muscle:'un muscle', articulation:'une articulation',
  'racine-pivotante':'une racine pivotante', 'racine-fasciculee':'une racine fasciculée',
  'racine-tubereuse':'une racine tubéreuse',
  'feuille-simple':'une feuille simple', 'feuille-dentelee':'une feuille dentelée',
  'feuille-palmee':'une feuille palmée', 'feuille-composee':'une feuille composée',
  tete:'la tête', tronc:'le tronc', membre:'un membre',
  fracture:'une fracture', luxation:'une luxation', entorse:'une entorse',
  attelle:'immobiliser le membre', bandage:'un massage et un bandage',
  'dos-droit':'se tenir droit', 'dos-courbe':'se tenir penché'
};

/* ------------------------------------------------------------
   Une seule fabrique. Chaque savoir n'est qu'une liste de questions.

   Trois formes, selon ce que l'item porte :
     — rien          : énoncé écrit, réponses écrites ;
     — img / planche : on montre un dessin, l'enfant donne le NOM ;
     — choixImg      : on donne le nom, l'enfant touche le bon DESSIN.
   ------------------------------------------------------------ */
function construire(b, facile){
  const faux = mel(b.f.slice()).slice(0, facile ? 1 : 2);
  let reponse = b.r, choix;

  if(b.choixImg){
    /* r et f sont des clés de dessin : l'enfant choisit une image */
    reponse = NOMP[b.r] || b.r;
    choix = mel([b.r].concat(faux)).map(function(k){
      return {t: pic(k) + '<span class="sr">' + (NOMP[k]||k) + '</span>', v: NOMP[k]||k};
    });
  } else {
    choix = mel([b.r].concat(faux)).map(function(v){ return {t:v, v:v}; });
  }

  const visuel = b.img     ? {t:'svg', v:pic(b.img)}
               : b.planche ? {t:'svg', v:pla(b.planche)}
               : (b.vis || null);

  const q = {
    consigne: b.q,
    voix: b.voix || b.q,
    visuel: visuel,
    type: 'mot',
    reponse: reponse,
    choix: choix,
    technique: b.tech || null,
    indice: b.ind,
    explication: b.exp
  };

  /* Le deuxième temps : il a trouvé le mot, maintenant il le montre.
     Dire « membre inférieur » et le reconnaître sur un corps, ce sont
     deux savoirs différents — le second est celui qui reste. */
  if(b.suite) q.suite = construire(b.suite, facile);
  return q;
}

function fabrique(banque){
  return function(o){
    return construire(pick(banque), !!(o && o.facile));
  };
}

const SAVOIRS={

/* ======================= 1. LE CORPS HUMAIN ======================= */
'corps':{dom:'sciences', nom:'Le corps humain',
  lecon:{titre:'Trois parties, et rien de plus',
    lignes:["Le corps humain comprend trois parties : la tête, le tronc et les quatre membres.",
            "La tête porte la face et le crâne. Le tronc se compose du thorax et de l'abdomen.",
            "Les quatre membres, ce sont deux membres supérieurs et deux membres inférieurs."],
    demo:[
      {texte:'Le corps humain comprend trois parties.', grand:{fort:'3'}},
      {texte:'La première, c’est la tête. Elle porte la face et le crâne.', grand:{avant:'1. ',fort:'la tête'}, humeur:'montre'},
      {texte:'La deuxième, c’est le tronc. Le thorax en haut, l’abdomen en bas.', piles:[{nom:'thorax',e:'🫁',n:2},{nom:'abdomen',e:'🍽️',n:3}], humeur:'explique'},
      {texte:'Et la troisième : les quatre membres. Deux bras en haut, deux jambes en bas.', piles:[{nom:'supérieurs',e:'💪',n:2},{nom:'inférieurs',e:'🦵',n:2}], humeur:'montre'},
      {texte:'Voilà le corps en entier : la tête, le tronc, les quatre membres. Le thorax contient le cœur et les poumons ; l’abdomen, l’estomac, les intestins, le foie et la vessie.', montre:pla('corps'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'tête · tronc · 4 membres'}},
  technique:'Pars toujours du haut vers le bas : la tête, puis le tronc, puis les membres. Le corps se raconte dans cet ordre.',
  gen: fabrique([
    {q:'Combien de parties comprend le corps humain ?', r:'3 parties', f:['2 parties','4 parties','5 parties'],
     ind:'La tête, le tronc… et il en manque une.', exp:'Le corps humain comprend 3 parties : la tête, le tronc et les 4 membres.', vis:{t:'texte',v:'?'}},
    {q:'Que porte la tête ?', r:'la face et le crâne', f:['le thorax et l’abdomen','le bras et la main'],
     ind:'Devant, ce qu’on voit ; derrière et dessus, ce qui protège.', exp:'La tête comprend la face, qui porte la bouche, les yeux, le nez et les oreilles, et le crâne, qui porte les cheveux.',
     suite:{q:'Bien. Maintenant montre-moi : où est la tête ?', choixImg:true, r:'tete', f:['tronc','membre'],
            ind:'Tout en haut du corps.', exp:'Voilà la tête : la face et le crâne.'}},
    {q:'De quoi se compose le tronc ?', r:'du thorax et de l’abdomen', f:['de la tête et du cou','des bras et des jambes'],
     ind:'Une partie en haut, une partie en bas.', exp:'Le tronc se compose du thorax et de l’abdomen.',
     suite:{q:'Bien. Maintenant montre-moi : où est le tronc ?', choixImg:true, r:'tronc', f:['tete','membre'],
            ind:'La partie qui contient le cœur et l’estomac.', exp:'Voilà le tronc : le thorax et l’abdomen.'}},
    {q:'Qu’est-ce qui divise le tronc en deux parties ?', r:'le diaphragme', f:['la colonne vertébrale','les côtes'],
     ind:'C’est un muscle plat, tendu en travers.', exp:'C’est le diaphragme qui divise le tronc en deux parties.'},
    {q:'Que contient le thorax ?', r:'le cœur et les poumons', f:['l’estomac et le foie','les intestins et la vessie'],
     ind:'Ce qui bat, et ce qui respire.', exp:'Le thorax contient le cœur et les poumons.', vis:{t:'texte',v:'❤️  🫁'}},
    {q:'Que trouve-t-on dans l’abdomen ?', r:'l’estomac, les intestins, le foie et la vessie', f:['le cœur et les poumons','le cerveau et les nerfs'],
     ind:'Tout ce qui sert à digérer.', exp:'Dans l’abdomen se trouvent l’estomac, les intestins, le foie et la vessie.'},
    {q:'De quoi se compose un membre supérieur ?', r:'le bras, l’avant-bras et la main', f:['la cuisse, la jambe et le pied','l’épaule, le coude et le doigt'],
     ind:'Trois morceaux, de l’épaule jusqu’aux doigts.', exp:'Un membre supérieur comprend le bras, l’avant-bras et la main.', vis:{t:'texte',v:'💪'},
     suite:{q:'Bien. Maintenant montre-moi : où est le membre ?', choixImg:true, r:'membre', f:['tete','tronc'],
            ind:'Un bras ou une jambe.', exp:'Voilà un membre. Il y en a quatre en tout.'}},
    {q:'De quoi se compose un membre inférieur ?', r:'la cuisse, la jambe et le pied', f:['le bras, l’avant-bras et la main','le genou, la hanche et l’orteil'],
     ind:'Trois morceaux, de la hanche jusqu’au sol.', exp:'Un membre inférieur comprend la cuisse, la jambe et le pied.', vis:{t:'texte',v:'🦵'},
     suite:{q:'Bien. Maintenant montre-moi : où est le membre inférieur ?', choixImg:true, r:'membre', f:['tete','tronc'],
            ind:'C’est une jambe : la cuisse, la jambe et le pied.', exp:'Voilà le membre inférieur : la cuisse, la jambe et le pied.'}},
    {q:'Combien le corps humain a-t-il de membres ?', r:'4 membres', f:['2 membres','6 membres'],
     ind:'Deux en haut, deux en bas.', exp:'Le corps humain a 4 membres : 2 membres supérieurs et 2 membres inférieurs.'},

    /* --- avec les dessins --- */
    {q:'Regarde le schéma. Qu’est-ce que la flèche du haut montre ?', planche:'corps',
     r:'la tête', f:['le tronc','les membres'],
     ind:'Tout en haut du corps.', exp:'La flèche du haut montre la tête.'},
    {q:'Regarde le schéma. Où se trouvent le cœur et les poumons ?', planche:'corps',
     r:'dans le thorax', f:['dans l’abdomen','dans la tête'],
     ind:'Au-dessus du diaphragme.', exp:'Le cœur et les poumons sont dans le thorax, au-dessus du diaphragme.'},
    {q:'Touche le dessin de la tête.', choixImg:true, r:'tete', f:['tronc','membre'],
     ind:'C’est la partie qui porte la face et le crâne.', exp:'C’est la tête : la face et le crâne.'},
    {q:'Touche le dessin du tronc.', choixImg:true, r:'tronc', f:['tete','membre'],
     ind:'C’est la partie qui contient le cœur et l’estomac.', exp:'C’est le tronc : le thorax et l’abdomen.'},
    {q:'Touche le dessin d’un membre.', choixImg:true, r:'membre', f:['tete','tronc'],
     ind:'Un bras ou une jambe.', exp:'C’est un membre. Il y en a quatre : deux bras et deux jambes.'}
  ])},

/* ======================= 2. LE SQUELETTE ======================= */
'squelette':{dom:'sciences', nom:'Les os et le squelette',
  lecon:{titre:'208 os, trois familles',
    lignes:["Le squelette est l'ensemble des os du corps humain. Il existe 208 os.",
            "Il y a trois sortes d'os : les os longs, les os courts et les os plats.",
            "L'os est formé d'osséine, qui donne la souplesse, et de calcaire, qui donne la dureté."],
    demo:[
      {texte:'Le squelette, c’est l’ensemble des os du corps humain.', grand:{fort:'🦴'}},
      {texte:'Dans le corps humain, il existe deux cent huit os.', grand:{fort:'208'}, humeur:'montre'},
      {texte:'Il y a trois sortes d’os. Les os longs, comme le fémur et le tibia.', grand:{avant:'os longs → ',fort:'fémur'}, humeur:'explique'},
      {texte:'Les os courts, comme les os du doigt.', grand:{avant:'os courts → ',fort:'doigt'}, humeur:'explique'},
      {texte:'Et les os plats, comme les os du crâne et l’omoplate.', grand:{avant:'os plats → ',fort:'crâne'}, humeur:'explique'},
      {texte:'L’os est formé d’osséine, qui le rend souple, et de calcaire, qui le rend dur et rigide.', assemble:{a:'osséine',b:'calcaire',mot:'un os'}, humeur:'explique'},
      {texte:'Et voici l’intérieur d’un os long. Regarde bien chaque nom.', montre:pla('os-long'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'208 os'}},
  technique:'Pour classer un os, regarde sa forme : allongé c’est un os long, petit et ramassé c’est un os court, large et mince c’est un os plat.',
  gen: fabrique([
    {q:'Qu’est-ce que le squelette ?', r:'l’ensemble des os du corps humain', f:['l’ensemble des muscles du corps','l’ensemble des articulations'],
     ind:'Tout ce qui est dur et qui te tient debout.', exp:'Le squelette est l’ensemble des os du corps humain.'},
    {q:'Combien d’os compte le corps humain ?', r:'208 os', f:['108 os','308 os','500 os'],
     ind:'Deux cents, et huit de plus.', exp:'Il existe dans le corps humain 208 os.', vis:{t:'texte',v:'?'}},
    {q:'Combien y a-t-il de sortes d’os ?', r:'3 sortes', f:['2 sortes','4 sortes'],
     ind:'Longs, courts… et encore une sorte.', exp:'Il y a trois sortes d’os : les os longs, les os courts et les os plats.'},
    {q:'Le fémur est un os…', r:'long', f:['court','plat'],
     ind:'C’est l’os de la cuisse, le plus grand du corps.', exp:'Le fémur est un os long, comme le tibia.', vis:{t:'texte',v:'fémur'},
     suite:{q:'Bien. Maintenant montre-moi un os long.', choixImg:true, r:'os-long', f:['os-court','os-plat'],
            ind:'Cherche celui qui est allongé, avec une tête à chaque bout.', exp:'Voilà un os long, comme le fémur.'}},
    {q:'L’omoplate est un os…', r:'plat', f:['long','court'],
     ind:'Il est large et mince, comme les os du crâne.', exp:'L’omoplate est un os plat, comme les os du crâne.', vis:{t:'texte',v:'omoplate'},
     suite:{q:'Bien. Maintenant montre-moi un os plat.', choixImg:true, r:'os-plat', f:['os-long','os-court'],
            ind:'Cherche celui qui est large et mince.', exp:'Voilà un os plat, comme l’omoplate.'}},
    {q:'Un os du doigt est un os…', r:'court', f:['long','plat'],
     ind:'Il est tout petit et ramassé.', exp:'Les os du doigt, les carpes, sont des os courts.', vis:{t:'texte',v:'doigt'}},
    {q:'De quoi est formé un os ?', r:'d’osséine et de calcaire', f:['de muscle et de tendon','de cartilage et de synovie'],
     ind:'Une matière souple, et une matière dure.', exp:'Un os est formé d’osséine, qui donne la souplesse, et de calcaire.'},
    {q:'Qu’est-ce qui rend l’os dur et rigide ?', r:'le calcaire', f:['l’osséine','la moelle jaune'],
     ind:'C’est la même matière que la pierre blanche.', exp:'C’est le calcaire qui rend l’os dur et rigide.'},
    {q:'Pourquoi dit-on que l’os est vivant ?', r:'parce qu’il grandit avec le corps', f:['parce qu’il bouge tout seul','parce qu’il est dur'],
     ind:'Compare l’os d’un bébé et l’os d’un grand.', exp:'On dit que l’os est vivant car il grandit et se développe en même temps que le corps.'},
    {q:'Quelles sont les parties d’un os long ?', r:'les deux têtes et le corps de l’os', f:['la racine et la tige','le thorax et l’abdomen'],
     ind:'Un morceau au milieu, et un morceau à chaque bout.', exp:'Un os long a trois parties : les deux têtes et le corps de l’os.'},
    {q:'Que contient un os long ?', r:'le périoste, l’os compact, l’os spongieux et la moelle jaune', f:['du sang et de l’eau','des nerfs et des tendons'],
     ind:'Pense à ton dessin colorié en jaune au milieu.', exp:'Dans un os long on distingue : le périoste, l’os compact, l’os spongieux et la moelle jaune.'},

    /* --- avec les dessins --- */
    {q:'Quel os est dessiné ici ?', img:'os-long', r:'un os long', f:['un os court','un os plat'],
     ind:'Regarde sa forme : il est allongé, avec une tête à chaque bout.', exp:'C’est un os long, comme le fémur ou le tibia.'},
    {q:'Quel os est dessiné ici ?', img:'os-plat', r:'un os plat', f:['un os long','un os court'],
     ind:'Il est large et mince.', exp:'C’est un os plat, comme l’omoplate ou les os du crâne.'},
    {q:'Quel os est dessiné ici ?', img:'os-court', r:'un os court', f:['un os long','un os plat'],
     ind:'Il est petit et ramassé.', exp:'C’est un os court, comme les os du doigt.'},
    {q:'Touche le dessin d’un os long.', choixImg:true, r:'os-long', f:['os-court','os-plat'],
     ind:'Cherche celui qui est allongé.', exp:'C’est l’os long. Exemple : le fémur.'},
    {q:'Touche le dessin d’un os plat.', choixImg:true, r:'os-plat', f:['os-long','os-court'],
     ind:'Cherche celui qui est large et mince.', exp:'C’est l’os plat. Exemple : l’omoplate.'},
    {q:'Regarde le schéma. Qu’y a-t-il au milieu de l’os, en jaune ?', planche:'os-long',
     r:'la moelle jaune', f:['l’os compact','le périoste'],
     ind:'Suis la flèche qui va vers le centre.', exp:'Au centre de l’os long se trouve la moelle jaune.'},
    {q:'Regarde le schéma. Comment s’appelle la fine peau qui entoure l’os ?', planche:'os-long',
     r:'le périoste', f:['la moelle jaune','l’os spongieux'],
     ind:'C’est la couche tout extérieure.', exp:'La fine peau qui entoure l’os s’appelle le périoste.'}
  ])},

/* ======================= 3. LES ARTICULATIONS ======================= */
'articulations':{dom:'sciences', nom:'Les articulations',
  lecon:{titre:'L’endroit où deux os se rencontrent',
    lignes:["Une articulation est l'endroit où se fait la jonction de deux os.",
            "Il y a trois sortes d'articulations : mobile, semi-mobile et fixe.",
            "Les têtes des os glissent grâce au cartilage lisse et à la synovie, et les ligaments les maintiennent."],
    demo:[
      {texte:'Une articulation, c’est l’endroit où se fait la jonction de deux os.', assemble:{a:'os',b:'os',mot:'articulation'}},
      {texte:'L’articulation mobile bouge beaucoup : la hanche, le genou, le coude.', grand:{avant:'mobile → ',fort:'le genou'}, humeur:'montre'},
      {texte:'L’articulation semi-mobile bouge un peu : la colonne vertébrale.', grand:{avant:'semi-mobile → ',fort:'la colonne'}, humeur:'explique'},
      {texte:'L’articulation fixe ne bouge pas du tout : les os du crâne.', grand:{avant:'fixe → ',fort:'le crâne'}, humeur:'explique'},
      {texte:'Les têtes des os s’emboîtent et glissent grâce au cartilage lisse et à la synovie. Les ligaments les maintiennent en place.', montre:pla('articulation'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'mobile · semi-mobile · fixe'}},
  technique:'Demande-toi simplement : est-ce que ça bouge beaucoup, un peu, ou pas du tout ? La réponse te donne la sorte d’articulation.',
  gen: fabrique([
    {q:'Qu’est-ce qu’une articulation ?', r:'l’endroit où se fait la jonction de deux os', f:['l’endroit où se fixe un muscle','l’ensemble des os du corps'],
     ind:'C’est là où deux os se rencontrent.', exp:'Une articulation est l’endroit où se fait la jonction de deux os.'},
    {q:'Combien y a-t-il de sortes d’articulations ?', r:'3 sortes', f:['2 sortes','4 sortes'],
     ind:'Mobile, fixe… et une entre les deux.', exp:'Il y a trois sortes d’articulations : mobile, semi-mobile et fixe.'},
    {q:'Le genou est une articulation…', r:'mobile', f:['semi-mobile','fixe'],
     ind:'Plie la jambe : est-ce que ça bouge beaucoup ?', exp:'Le genou est une articulation mobile, comme la hanche et le coude.', vis:{t:'texte',v:'genou'},
     suite:{q:'Bien. Maintenant montre-moi une articulation.', choixImg:true, r:'articulation', f:['muscle','os-long'],
            ind:'Cherche l’endroit où deux os se rencontrent.', exp:'Voilà une articulation : deux os, du cartilage entre les deux, des ligaments autour.'}},
    {q:'Les os du crâne forment une articulation…', r:'fixe', f:['mobile','semi-mobile'],
     ind:'Essaie de bouger les os de ta tête.', exp:'Les os du crâne forment une articulation fixe.', vis:{t:'texte',v:'crâne'}},
    {q:'La colonne vertébrale est une articulation…', r:'semi-mobile', f:['mobile','fixe'],
     ind:'Le dos se penche un peu, mais pas comme un genou.', exp:'La colonne vertébrale est une articulation semi-mobile.', vis:{t:'texte',v:'colonne'}},
    {q:'Cite trois articulations mobiles.', r:'la hanche, le genou et le coude', f:['le crâne, la colonne et la côte','le bras, la main et le pied'],
     ind:'Pense aux endroits qui plient quand tu cours.', exp:'Les principales articulations mobiles sont la hanche, le genou et le coude.'},
    {q:'Qu’est-ce qui facilite le mouvement des os dans une articulation ?', r:'le cartilage et la synovie', f:['les ligaments','les tendons'],
     ind:'Une matière lisse, et un liquide qui glisse.', exp:'C’est le cartilage lisse et la synovie qui facilitent le mouvement des os.',
     suite:{q:'Regarde le schéma. Montre-moi où se trouve le cartilage.', planche:'articulation',
            r:'entre les deux os', f:['autour de l’articulation','au bout du muscle'],
            ind:'La partie bleue, au milieu.', exp:'Le cartilage est entre les deux têtes d’os ; c’est là que ça glisse.'}},
    {q:'Qu’est-ce qui maintient les os d’une articulation ?', r:'les ligaments', f:['les tendons','le cartilage'],
     ind:'Ce sont des liens solides, pas des muscles.', exp:'Les os d’une articulation sont maintenus par les ligaments.'},

    /* --- avec les dessins --- */
    {q:'Qu’est-ce qui est dessiné ici ?', img:'articulation', r:'une articulation', f:['un muscle','un os long'],
     ind:'Deux os qui se rencontrent, avec du bleu entre les deux.', exp:'C’est une articulation : la jonction de deux os.'},
    {q:'Regarde le schéma. Comment s’appelle la matière lisse, en bleu, entre les deux os ?', planche:'articulation',
     r:'le cartilage', f:['le ligament','le tendon'],
     ind:'C’est elle qui fait glisser les deux têtes.', exp:'C’est le cartilage, avec la synovie, qui fait glisser les os.'},
    {q:'Regarde le schéma. Comment s’appellent les deux liens verts sur les côtés ?', planche:'articulation',
     r:'les ligaments', f:['les tendons','les nerfs'],
     ind:'Ce sont eux qui empêchent les os de sortir.', exp:'Ce sont les ligaments : ils maintiennent les os en place.'},
    {q:'Touche le dessin d’une articulation.', choixImg:true, r:'articulation', f:['muscle','os-long'],
     ind:'Cherche l’endroit où deux os se rencontrent.', exp:'C’est l’articulation.'}
  ])},

/* ======================= 4. LES MUSCLES ======================= */
'muscles':{dom:'sciences', nom:'Les muscles',
  lecon:{titre:'Cinq cents muscles, deux couleurs',
    lignes:["Les muscles sont attachés aux os par des tendons.",
            "On distingue deux types de muscles : les muscles rouges et les muscles blancs.",
            "Le corps humain compte environ 500 muscles."],
    demo:[
      {texte:'Les muscles sont attachés aux os par des tendons.', assemble:{a:'muscle',b:'tendon',mot:'os'}},
      {texte:'On distingue deux types de muscles.', grand:{fort:'2'}, humeur:'montre'},
      {texte:'Les muscles rouges sont en forme de fuseau. Exemple : le biceps et le triceps.', grand:{avant:'rouges → ',fort:'biceps'}, humeur:'explique'},
      {texte:'Les muscles blancs, ce sont par exemple les muscles de l’intestin.', grand:{avant:'blancs → ',fort:'intestin'}, humeur:'explique'},
      {texte:'En se contractant, le muscle fait une partie renflée au milieu : le ventre du muscle. À chaque bout, un tendon blanc.', assemble:{a:'tendon',b:'tendon',mot:'ventre'}, humeur:'montre'},
      {texte:'Le corps humain compte environ cinq cents muscles.', grand:{fort:'500'}, humeur:'explique'},
      {texte:'Regarde : le ventre au milieu, un tendon à chaque bout, et l’os de chaque côté.', montre:pla('muscle'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'rouges · blancs'}},
  technique:'Le muscle tire, le tendon attache, l’os bouge. Retiens la chaîne dans cet ordre et tu ne te trompes plus.',
  gen: fabrique([
    {q:'Comment les muscles sont-ils attachés aux os ?', r:'par des tendons', f:['par des ligaments','par du cartilage'],
     ind:'Ce ne sont pas les ligaments : eux tiennent les os entre eux.', exp:'Les muscles sont attachés aux os par des tendons.',
     suite:{q:'Bien. Maintenant montre-moi un muscle.', choixImg:true, r:'muscle', f:['os-long','articulation'],
            ind:'Cherche la forme de fuseau, en rouge.', exp:'Voilà un muscle : le ventre au milieu, un tendon à chaque bout.'}},
    {q:'Combien y a-t-il de types de muscles ?', r:'2 types', f:['3 types','4 types'],
     ind:'Une couleur, et une autre couleur.', exp:'On distingue 2 types de muscles : les muscles rouges et les muscles blancs.'},
    {q:'Quels sont les deux types de muscles ?', r:'les muscles rouges et les muscles blancs', f:['les muscles longs et les muscles courts','les muscles mobiles et les muscles fixes'],
     ind:'On les reconnaît à leur couleur.', exp:'Il y a les muscles rouges et les muscles blancs.'},
    {q:'Quelle est la forme des muscles rouges ?', r:'en forme de fuseau', f:['en forme de plaque','en forme de tube'],
     ind:'Gros au milieu, pointu aux deux bouts.', exp:'Les muscles rouges sont en forme de fuseau.'},
    {q:'Donne un exemple de muscle rouge.', r:'le biceps', f:['l’intestin','le tendon'],
     ind:'C’est celui qui gonfle quand tu plies le bras.', exp:'Le biceps et le triceps sont des muscles rouges.', vis:{t:'texte',v:'💪'}},
    {q:'Donne un exemple de muscle blanc.', r:'les muscles de l’intestin', f:['le biceps','le triceps'],
     ind:'Ils travaillent dans l’abdomen, sans que tu y penses.', exp:'Les muscles de l’intestin sont des muscles blancs.'},
    {q:'Comment s’appelle la partie renflée d’un muscle ?', r:'le ventre', f:['la tête','le tendon'],
     ind:'C’est la partie du milieu, la plus grosse.', exp:'En se contractant, le muscle fait une partie renflée appelée le ventre.'},
    {q:'Combien de muscles compte le corps humain ?', r:'environ 500', f:['environ 208','environ 100'],
     ind:'C’est bien plus que le nombre d’os.', exp:'Le corps humain compte environ 500 muscles.'},

    /* --- avec les dessins --- */
    {q:'Qu’est-ce qui est dessiné ici ?', img:'muscle', r:'un muscle', f:['un os long','une articulation'],
     ind:'C’est rouge, gros au milieu et fin aux deux bouts.', exp:'C’est un muscle rouge, en forme de fuseau.'},
    {q:'Regarde le schéma. Comment s’appelle la partie grosse, au milieu ?', planche:'muscle',
     r:'le ventre', f:['le tendon','la tête'],
     ind:'La flèche du bas la montre.', exp:'La partie renflée du milieu s’appelle le ventre du muscle.'},
    {q:'Regarde le schéma. Comment s’appellent les deux bouts blancs ?', planche:'muscle',
     r:'les tendons', f:['les ligaments','les nerfs'],
     ind:'Ce sont eux qui attachent le muscle à l’os.', exp:'Ce sont les tendons : ils attachent le muscle aux os.'},
    {q:'Touche le dessin d’un muscle.', choixImg:true, r:'muscle', f:['os-long','articulation'],
     ind:'Cherche la forme de fuseau, en rouge.', exp:'C’est le muscle.'}
  ])},

/* ======================= 5. LES ACCIDENTS DES OS ======================= */
'accidents':{dom:'sciences', nom:'Les accidents des os',
  lecon:{titre:'Fracture, luxation, entorse',
    lignes:["Quand l'os se brise, on dit qu'il y a fracture. Il faut immobiliser le membre et conduire le malade à l'hôpital.",
            "Quand la tête de l'os sort de la cavité d'une articulation, c'est une luxation ou déboîtement.",
            "Quand les ligaments se déchirent sans que les os se déboîtent, c'est une entorse ou foulure."],
    demo:[
      {texte:'À la suite d’un choc ou d’une chute, l’os peut se briser. On dit qu’il y a fracture.', grand:{fort:'fracture'}},
      {texte:'Il faut toujours immobiliser le membre fracturé, pour empêcher les morceaux d’os de se déplacer.', grand:{fort:'immobiliser'}, humeur:'explique'},
      {texte:'Une fracture ne se répare jamais toute seule : il faut conduire le malade à l’hôpital.', grand:{fort:'🏥'}, humeur:'montre'},
      {texte:'Quand la tête de l’os sort de la cavité de l’articulation, c’est une luxation, ou déboîtement.', grand:{fort:'luxation'}, humeur:'explique'},
      {texte:'Quand les ligaments se déchirent sans que les os se déboîtent, c’est une entorse, ou foulure. Un massage, puis un bandage.', grand:{fort:'entorse'}, humeur:'explique'},
      {texte:'Et les mauvaises positions assises donnent des déviations, comme la scoliose. Reste droit, les épaules dégagées.', grand:{fort:'🧍 bien droit'}, humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'fracture · luxation · entorse'}},
  technique:'Demande-toi ce qui est abîmé : l’os cassé, c’est une fracture ; l’os sorti de sa place, une luxation ; seulement les ligaments déchirés, une entorse.',
  gen: fabrique([
    {q:'Comment appelle-t-on un os qui se brise ?', r:'une fracture', f:['une luxation','une entorse'],
     ind:'Le mot ressemble à « casser » en plus savant.', exp:'Quand l’os se brise, on dit qu’il y a fracture.'},
    {q:'Qu’est-ce qu’une luxation ?', r:'la tête de l’os sort de la cavité de l’articulation', f:['l’os se brise en deux','les ligaments se déchirent'],
     ind:'L’os n’est pas cassé : il est sorti de sa place.', exp:'On dit qu’il y a luxation ou déboîtement quand la tête de l’os sort de la cavité d’une articulation.'},
    {q:'Qu’est-ce qu’une entorse ?', r:'les ligaments se déchirent sans que les os se déboîtent', f:['l’os se brise','la tête de l’os sort de l’articulation'],
     ind:'Ce ne sont ni les os ni les muscles : ce sont les liens.', exp:'Il y a entorse ou foulure lorsque les ligaments d’une articulation se déchirent sans que les os se déboîtent.'},
    {q:'Que faut-il faire en cas de fracture ?', r:'immobiliser le membre et aller à l’hôpital', f:['faire un massage','mettre de l’eau froide et continuer'],
     ind:'Surtout, le membre ne doit plus bouger.', exp:'En cas de fracture, il faut immobiliser le membre fracturé et conduire le malade à l’hôpital.'},
    {q:'Que faut-il faire en cas de foulure ou d’entorse ?', r:'un massage puis un bandage', f:['immobiliser avec un plâtre','ne rien faire du tout'],
     ind:'On masse d’abord, puis on entoure.', exp:'En cas de foulure ou d’entorse, il faut faire un massage puis un bandage.'},
    {q:'Pourquoi faut-il immobiliser un membre fracturé ?', r:'pour empêcher les morceaux d’os de se déplacer', f:['pour que ça fasse moins mal','pour pouvoir marcher'],
     ind:'Les morceaux d’os ne doivent plus bouger.', exp:'Il faut immobiliser pour empêcher les morceaux d’os de se déplacer. Une fracture ne se répare jamais toute seule.'},
    {q:'Qu’est-ce qui cause la scoliose et la lordose ?', r:'les mauvaises attitudes', f:['les chocs et les chutes','les maladies des os'],
     ind:'Pense à la façon dont on s’assoit en classe.', exp:'La scoliose et la lordose sont des déviations causées par les mauvaises attitudes, les mauvaises positions assises.'},
    {q:'Comment faut-il s’asseoir pour éviter la scoliose ?', r:'rester droit, les épaules dégagées', f:['penché sur le cahier','le dos rond'],
     ind:'Le dos droit, les épaules libres.', exp:'Pour éviter la scoliose, il faut rester droit et les épaules dégagées.',
     suite:{q:'Bien. Maintenant montre-moi la bonne position.', choixImg:true, r:'dos-droit', f:['dos-courbe'],
            ind:'Le dos droit, les épaules dégagées.', exp:'Voilà : le dos droit, les épaules dégagées.'}},

    /* --- avec les dessins --- */
    {q:'Quel accident est dessiné ici ?', img:'fracture', r:'une fracture', f:['une luxation','une entorse'],
     ind:'Regarde l’os : il est cassé en deux morceaux.', exp:'C’est une fracture : l’os s’est brisé.'},
    {q:'Quel accident est dessiné ici ?', img:'luxation', r:'une luxation', f:['une fracture','une entorse'],
     ind:'L’os n’est pas cassé, il est sorti de sa place.', exp:'C’est une luxation : la tête de l’os est sortie de la cavité.'},
    {q:'Quel accident est dessiné ici ?', img:'entorse', r:'une entorse', f:['une fracture','une luxation'],
     ind:'Les os sont en place, mais le lien est déchiré.', exp:'C’est une entorse : les ligaments se sont déchirés.'},
    {q:'Touche le dessin de la fracture.', choixImg:true, r:'fracture', f:['luxation','entorse'],
     ind:'Cherche l’os cassé en deux.', exp:'C’est la fracture.'},
    {q:'Touche le dessin de la luxation.', choixImg:true, r:'luxation', f:['fracture','entorse'],
     ind:'Cherche l’os sorti de l’articulation.', exp:'C’est la luxation, ou déboîtement.'},
    {q:'Touche le dessin de l’entorse.', choixImg:true, r:'entorse', f:['fracture','luxation'],
     ind:'Cherche l’articulation enflée, avec le ligament déchiré.', exp:'C’est l’entorse, ou foulure.'},
    {q:'Voici une fracture. Que fait-on ?', img:'fracture',
     r:'on immobilise et on va à l’hôpital', f:['on fait un massage','on met un bandage et on continue'],
     ind:'Le membre ne doit plus bouger du tout.', exp:'On immobilise le membre fracturé et on conduit le malade à l’hôpital.',
     suite:{q:'Montre-moi le bon geste pour une fracture.', choixImg:true, r:'attelle', f:['bandage'],
            ind:'Deux planchettes et des bandes, pour que ça ne bouge plus.', exp:'Voilà : on immobilise avec une attelle.'}},
    {q:'Voici une entorse. Que fait-on ?', img:'entorse',
     r:'un massage puis un bandage', f:['on immobilise avec une attelle','on ne fait rien'],
     ind:'On masse d’abord, puis on entoure.', exp:'En cas d’entorse, on fait un massage puis un bandage.',
     suite:{q:'Montre-moi le bon geste pour une entorse.', choixImg:true, r:'bandage', f:['attelle'],
            ind:'On entoure l’articulation avec des bandes.', exp:'Voilà : le massage, puis le bandage.'}},
    {q:'Cette position donne-t-elle une scoliose ?', img:'dos-courbe',
     r:'oui, c’est une mauvaise attitude', f:['non, c’est la bonne position','ça ne change rien'],
     ind:'Le dos est courbé, les épaules tombent.', exp:'Oui : ce sont les mauvaises attitudes qui causent la scoliose.'}
  ])},

/* ======================= 6. LE SYSTÈME NERVEUX ======================= */
'nerveux':{dom:'sciences', nom:'Le système nerveux',
  lecon:{titre:'Le cerveau commande, les nerfs transmettent',
    lignes:["Le système nerveux comprend le cerveau, la moelle épinière et les nerfs.",
            "Le cerveau est logé dans le crâne. La moelle épinière est logée dans la colonne vertébrale.",
            "Les nerfs sont des filaments blancs qui relient tous nos organes au cerveau et à la moelle épinière."],
    demo:[
      {texte:'Le système nerveux comprend trois choses : le cerveau, la moelle épinière et les nerfs.', grand:{fort:'3'}},
      {texte:'Le cerveau est logé dans le crâne. Il est bien protégé.', grand:{avant:'crâne → ',fort:'cerveau'}, humeur:'montre'},
      {texte:'La moelle épinière est logée dans la colonne vertébrale.', grand:{avant:'colonne → ',fort:'moelle épinière'}, humeur:'explique'},
      {texte:'Les nerfs sont des filaments blancs. Ils relient tous les organes au cerveau.', grand:{fort:'nerfs'}, humeur:'explique'},
      {texte:'Les nerfs moteurs transmettent aux muscles les ordres du cerveau.', assemble:{a:'cerveau',b:'nerf moteur',mot:'muscle'}, humeur:'montre'},
      {texte:'Les nerfs sensitifs, eux, communiquent au cerveau ce que l’on sent.', assemble:{a:'peau',b:'nerf sensitif',mot:'cerveau'}, humeur:'montre'},
      {texte:'Chasser un moustique sur la joue sans y penser : c’est un mouvement involontaire, un réflexe.', grand:{fort:'🦟 ✋'}, humeur:'explique'},
      {texte:'Voilà le système nerveux en entier : le cerveau, la moelle épinière, et les nerfs qui partent partout.', montre:pla('nerveux'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'cerveau · moelle · nerfs'}},
  technique:'Suis le trajet : ce qui part du cerveau vers le muscle, c’est un nerf moteur ; ce qui remonte vers le cerveau, c’est un nerf sensitif.',
  gen: fabrique([
    {q:'De quoi se compose le système nerveux ?', r:'le cerveau, la moelle épinière et les nerfs', f:['le cœur, les poumons et le sang','les os, les muscles et les tendons'],
     ind:'Le chef, le grand câble, et les petits fils.', exp:'Le système nerveux comprend le cerveau, la moelle épinière et les nerfs.'},
    {q:'Où est logé le cerveau ?', r:'dans le crâne', f:['dans la colonne vertébrale','dans le thorax'],
     ind:'C’est la partie dure de la tête.', exp:'Le cerveau est logé dans le crâne.',
     suite:{q:'Bien. Maintenant montre-moi le cerveau.', choixImg:true, r:'cerveau', f:['nerf','moelle'],
            ind:'C’est lui qui commande tout.', exp:'Voilà le cerveau, logé dans le crâne.'}},
    {q:'Où est logée la moelle épinière ?', r:'dans la colonne vertébrale', f:['dans le crâne','dans l’abdomen'],
     ind:'Tout le long du dos.', exp:'La moelle épinière est logée dans la colonne vertébrale.',
     suite:{q:'Bien. Maintenant montre-moi la moelle épinière.', choixImg:true, r:'moelle', f:['cerveau','nerf'],
            ind:'Elle descend le long des os du dos.', exp:'Voilà la moelle épinière, dans la colonne vertébrale.'}},
    {q:'Qu’est-ce que les nerfs ?', r:'des filaments blancs qui relient les organes au cerveau', f:['des muscles blancs','des liens qui tiennent les os'],
     ind:'Ce sont des fils, pas des muscles.', exp:'Les nerfs sont des filaments blancs qui relient tous nos organes au cerveau et à la moelle épinière.'},
    {q:'Que font les nerfs moteurs ?', r:'ils transmettent aux muscles les ordres du cerveau', f:['ils communiquent au cerveau les impressions','ils tiennent les os ensemble'],
     ind:'« Moteur » veut dire qui fait bouger.', exp:'Les nerfs moteurs transmettent aux muscles les ordres du cerveau.'},
    {q:'Que font les nerfs sensitifs ?', r:'ils communiquent au cerveau les impressions reçues', f:['ils transmettent les ordres aux muscles','ils fabriquent le sang'],
     ind:'« Sensitif » veut dire qui sent.', exp:'Les nerfs sensitifs communiquent au cerveau les impressions reçues.'},
    {q:'Chasser un moustique sur la joue, c’est un mouvement…', r:'involontaire ou réflexe', f:['volontaire','impossible'],
     ind:'Tu le fais sans y penser.', exp:'C’est un mouvement involontaire ou réflexe. Le cerveau commande aussi ces mouvements-là.', vis:{t:'texte',v:'🦟'}},
    {q:'Qui commande les mouvements du corps ?', r:'le cerveau', f:['le cœur','les muscles'],
     ind:'C’est le chef, logé dans le crâne.', exp:'C’est le cerveau qui commande les mouvements.'},

    /* --- avec les dessins --- */
    {q:'Qu’est-ce qui est dessiné ici ?', img:'cerveau', r:'le cerveau', f:['un muscle','un nerf'],
     ind:'C’est lui qui commande tout, et il est logé dans le crâne.', exp:'C’est le cerveau.'},
    {q:'Qu’est-ce qui est dessiné ici ?', img:'nerf', r:'un nerf', f:['un tendon','un ligament'],
     ind:'C’est un filament qui part et qui se divise au bout.', exp:'C’est un nerf : un filament blanc qui relie un organe au cerveau.'},
    {q:'Qu’est-ce qui est dessiné ici ?', img:'moelle', r:'la moelle épinière', f:['un nerf','le cerveau'],
     ind:'Elle descend le long des os du dos.', exp:'C’est la moelle épinière, logée dans la colonne vertébrale.'},
    {q:'Regarde le schéma. Que montre la flèche du haut ?', planche:'nerveux',
     r:'le cerveau', f:['la moelle épinière','les nerfs'],
     ind:'Dans le crâne.', exp:'La flèche du haut montre le cerveau, logé dans le crâne.'},
    {q:'Regarde le schéma. Comment s’appelle le gros trait jaune qui descend dans le dos ?', planche:'nerveux',
     r:'la moelle épinière', f:['un nerf moteur','le cerveau'],
     ind:'Elle est logée dans la colonne vertébrale.', exp:'C’est la moelle épinière.'},
    {q:'Touche le dessin du cerveau.', choixImg:true, r:'cerveau', f:['nerf','moelle'],
     ind:'Cherche l’organe logé dans le crâne.', exp:'C’est le cerveau.'},
    {q:'Touche le dessin d’un nerf.', choixImg:true, r:'nerf', f:['cerveau','moelle'],
     ind:'Cherche le filament qui se divise au bout.', exp:'C’est un nerf.'}
  ])},

/* ======================= 7. LES ORGANES DES SENS ======================= */
'sens':{dom:'sciences', nom:'Les cinq organes des sens',
  lecon:{titre:'Cinq organes, cinq nerfs',
    lignes:["Il existe cinq organes des sens : l'œil, l'oreille, le nez, la langue et la peau.",
            "Chaque organe a son nerf : optique, auditif, olfactif, gustatif et sensitif.",
            "C'est par eux que le cerveau apprend tout ce qui se passe autour de toi."],
    demo:[
      {texte:'Il existe cinq organes des sens.', grand:{fort:'5'}},
      {texte:'L’œil est l’organe de la vue. Son nerf est le nerf optique.', assemble:{a:'👁️ œil',b:'vue',mot:'nerf optique'}, humeur:'montre'},
      {texte:'L’oreille est l’organe de l’ouïe. Son nerf est le nerf auditif.', assemble:{a:'👂 oreille',b:'ouïe',mot:'nerf auditif'}, humeur:'explique'},
      {texte:'Le nez est l’organe de l’odorat. Son nerf est le nerf olfactif.', assemble:{a:'👃 nez',b:'odorat',mot:'nerf olfactif'}, humeur:'explique'},
      {texte:'La langue est l’organe du goût. Son nerf est le nerf gustatif.', assemble:{a:'👅 langue',b:'goût',mot:'nerf gustatif'}, humeur:'explique'},
      {texte:'Et la peau est l’organe du toucher. Son nerf est le nerf sensitif.', assemble:{a:'✋ peau',b:'toucher',mot:'nerf sensitif'}, humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'👁️ 👂 👃 👅 ✋'}},
  technique:'Chaque sens porte le nom de son nerf : la vue va avec optique, l’ouïe avec auditif, l’odorat avec olfactif, le goût avec gustatif.',
  gen: fabrique([
    {q:'Combien y a-t-il d’organes des sens ?', r:'5 organes', f:['3 organes','4 organes','6 organes'],
     ind:'Compte : l’œil, l’oreille, le nez, la langue, la peau.', exp:'Il existe cinq organes des sens.'},
    {q:'L’œil est l’organe de…', r:'la vue', f:['l’ouïe','l’odorat'],
     ind:'C’est l’organe avec lequel tu regardes.', exp:'L’œil est l’organe de la vue.', vis:{t:'texte',v:'👁️'}},
    {q:'L’oreille est l’organe de…', r:'l’ouïe', f:['la vue','le goût'],
     ind:'C’est l’organe avec lequel tu écoutes.', exp:'L’oreille est l’organe de l’ouïe.', vis:{t:'texte',v:'👂'}},
    {q:'Le nez est l’organe de…', r:'l’odorat', f:['le goût','le toucher'],
     ind:'C’est l’organe avec lequel tu sens les odeurs.', exp:'Le nez est l’organe de l’odorat.', vis:{t:'texte',v:'👃'}},
    {q:'La langue est l’organe de…', r:'le goût', f:['l’odorat','le toucher'],
     ind:'C’est l’organe qui te dit si c’est sucré ou salé.', exp:'La langue est l’organe du goût.', vis:{t:'texte',v:'👅'}},
    {q:'La peau est l’organe de…', r:'le toucher', f:['la vue','l’ouïe'],
     ind:'C’est avec elle que tu sens le chaud et le froid.', exp:'La peau est l’organe du toucher.', vis:{t:'texte',v:'✋'}},
    {q:'Quel nerf relie l’œil au cerveau ?', r:'le nerf optique', f:['le nerf auditif','le nerf olfactif'],
     ind:'Le mot ressemble à « optique », comme un appareil photo.', exp:'L’œil est relié au cerveau par le nerf optique.',
     suite:{q:'Bien. Maintenant montre-moi l’organe du nerf optique.', choixImg:true, r:'oeil', f:['oreille','nez'],
            ind:'C’est l’organe de la vue.', exp:'Le nerf optique, c’est celui de l’œil.'}},
    {q:'Quel nerf relie l’oreille au cerveau ?', r:'le nerf auditif', f:['le nerf optique','le nerf gustatif'],
     ind:'« Auditif » vient de entendre.', exp:'L’oreille est reliée au cerveau par le nerf auditif.',
     suite:{q:'Bien. Maintenant montre-moi l’organe du nerf auditif.', choixImg:true, r:'oreille', f:['oeil','nez'],
            ind:'C’est l’organe qui entend.', exp:'Le nerf auditif, c’est celui de l’oreille.'}},
    {q:'Quel est le nerf du nez ?', r:'le nerf olfactif', f:['le nerf gustatif','le nerf sensitif'],
     ind:'Il porte le nom des odeurs.', exp:'Le nez a pour nerf le nerf olfactif.',
     suite:{q:'Bien. Maintenant montre-moi l’organe du nerf olfactif.', choixImg:true, r:'nez', f:['langue','oeil'],
            ind:'C’est l’organe des odeurs.', exp:'Le nerf olfactif, c’est celui du nez.'}},
    {q:'Quel est le nerf de la langue ?', r:'le nerf gustatif', f:['le nerf olfactif','le nerf optique'],
     ind:'Il porte le nom du goût.', exp:'La langue a pour nerf le nerf gustatif.'},

    /* --- avec les dessins : l'organe, puis son nerf --- */
    {q:'Quel organe est dessiné ici ?', img:'nez', r:'le nez', f:['l’oreille','la langue'],
     ind:'C’est l’organe de l’odorat.', exp:'C’est le nez, l’organe de l’odorat.'},
    {q:'Quel organe est dessiné ici ?', img:'oeil', r:'l’œil', f:['l’oreille','le nez'],
     ind:'C’est l’organe de la vue.', exp:'C’est l’œil, l’organe de la vue.'},
    {q:'Quel organe est dessiné ici ?', img:'oreille', r:'l’oreille', f:['l’œil','le nez'],
     ind:'C’est l’organe de l’ouïe.', exp:'C’est l’oreille, l’organe de l’ouïe.'},
    {q:'Quel organe est dessiné ici ?', img:'langue', r:'la langue', f:['la peau','le nez'],
     ind:'C’est l’organe du goût.', exp:'C’est la langue, l’organe du goût.'},
    {q:'Quel organe est dessiné ici ?', img:'peau', r:'la peau', f:['la langue','l’œil'],
     ind:'C’est l’organe du toucher.', exp:'C’est la peau, l’organe du toucher.'},

    {q:'Regarde ce dessin. Quel est le nerf de cet organe ?', img:'nez',
     r:'le nerf olfactif', f:['le nerf optique','le nerf gustatif','le nerf auditif'],
     ind:'Cet organe sert à sentir les odeurs.', exp:'C’est le nez : son nerf est le nerf olfactif.'},
    {q:'Regarde ce dessin. Quel est le nerf de cet organe ?', img:'oeil',
     r:'le nerf optique', f:['le nerf auditif','le nerf olfactif','le nerf sensitif'],
     ind:'Cet organe sert à voir.', exp:'C’est l’œil : son nerf est le nerf optique.'},
    {q:'Regarde ce dessin. Quel est le nerf de cet organe ?', img:'oreille',
     r:'le nerf auditif', f:['le nerf optique','le nerf gustatif','le nerf olfactif'],
     ind:'Cet organe sert à entendre.', exp:'C’est l’oreille : son nerf est le nerf auditif.'},
    {q:'Regarde ce dessin. Quel est le nerf de cet organe ?', img:'langue',
     r:'le nerf gustatif', f:['le nerf olfactif','le nerf sensitif','le nerf optique'],
     ind:'Cet organe sert à goûter.', exp:'C’est la langue : son nerf est le nerf gustatif.'},
    {q:'Regarde ce dessin. Quel est le nerf de cet organe ?', img:'peau',
     r:'le nerf sensitif', f:['le nerf gustatif','le nerf auditif','le nerf optique'],
     ind:'Cet organe sert à toucher.', exp:'C’est la peau : son nerf est le nerf sensitif.'},

    {q:'Touche l’organe de l’odorat.', choixImg:true, r:'nez', f:['oeil','oreille','langue'],
     ind:'C’est celui qui sent les odeurs.', exp:'C’est le nez, l’organe de l’odorat.'},
    {q:'Touche l’organe de la vue.', choixImg:true, r:'oeil', f:['oreille','nez','peau'],
     ind:'C’est celui qui voit.', exp:'C’est l’œil, l’organe de la vue.'},
    {q:'Touche l’organe de l’ouïe.', choixImg:true, r:'oreille', f:['oeil','langue','nez'],
     ind:'C’est celui qui entend.', exp:'C’est l’oreille, l’organe de l’ouïe.'},
    {q:'Touche l’organe du goût.', choixImg:true, r:'langue', f:['nez','peau','oeil'],
     ind:'C’est celui qui goûte.', exp:'C’est la langue, l’organe du goût.'},
    {q:'Touche l’organe du toucher.', choixImg:true, r:'peau', f:['langue','oreille','nez'],
     ind:'C’est celui qui sent le chaud et le froid.', exp:'C’est la peau, l’organe du toucher.'},
    {q:'Touche l’organe qui a le nerf olfactif.', choixImg:true, r:'nez', f:['langue','oeil'],
     ind:'Olfactif, c’est le nom des odeurs.', exp:'Le nerf olfactif est celui du nez.'},
    {q:'Touche l’organe qui a le nerf auditif.', choixImg:true, r:'oreille', f:['oeil','nez'],
     ind:'Auditif, c’est le nom de l’écoute.', exp:'Le nerf auditif est celui de l’oreille.'}
  ])},

/* ======================= 8. L'ŒIL ======================= */
'oeil':{dom:'sciences', nom:'L’œil et la vue',
  lecon:{titre:'L’image se forme à l’envers',
    lignes:["L'œil est l'organe de la vue. Il est logé dans une orbite.",
            "Les paupières, les cils et les sourcils protègent l'œil de la poussière, de la sueur et du danger.",
            "L'image perçue forme une image inversée sur la rétine, transmise au cerveau par le nerf optique."],
    demo:[
      {texte:'L’œil est l’organe de la vue. Il est logé dans une orbite.', grand:{fort:'👁️'}},
      {texte:'Les paupières, les cils et les sourcils le protègent de la poussière, de la sueur et du danger.', piles:[{nom:'protègent',e:'🛡️',n:3}], humeur:'montre'},
      {texte:'Devant, il y a la cornée. Puis l’iris, qui donne la couleur des yeux. Au milieu de l’iris, la pupille.', grand:{avant:'cornée · iris · ',fort:'pupille'}, humeur:'explique'},
      {texte:'Derrière la pupille se trouve le cristallin. Et au fond de l’œil, la rétine.', grand:{avant:'cristallin → ',fort:'rétine'}, humeur:'explique'},
      {texte:'Sur la rétine, l’image se forme à l’envers. Le nerf optique la porte jusqu’au cerveau.', assemble:{a:'rétine',b:'nerf optique',mot:'cerveau'}, humeur:'montre'},
      {texte:'Voici la coupe de l’œil, avec tous ses noms.', montre:pla('oeil'), humeur:'explique'},
      {texte:'Pour garder de bons yeux : ne lis pas trop près, ni sous une lumière trop vive, ni trop faible.', grand:{fort:'📖 💡'}, humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'cornée · iris · rétine'}},
  technique:'Suis le chemin de la lumière, de l’avant vers l’arrière : cornée, iris, pupille, cristallin, rétine, nerf optique, cerveau.',
  gen: fabrique([
    {q:'L’œil est logé dans…', r:'une orbite', f:['une cavité du thorax','le crâne entier'],
     ind:'C’est le trou de l’os qui le tient.', exp:'L’œil est logé dans une orbite.'},
    {q:'Qu’est-ce qui protège l’œil ?', r:'les paupières, les cils et les sourcils', f:['la cornée et l’iris','la rétine et le cristallin'],
     ind:'Tout ce qui est autour de l’œil, pas dedans.', exp:'Les paupières, les cils et les sourcils protègent l’œil de la poussière, de la sueur et du danger.'},
    {q:'Qu’est-ce qui donne sa couleur à l’œil ?', r:'l’iris', f:['la pupille','la cornée'],
     ind:'C’est le rond coloré autour du point noir.', exp:'C’est l’iris, dont la couleur varie selon les races.',
     suite:{q:'Bien. Maintenant montre-moi l’œil.', choixImg:true, r:'oeil', f:['oreille','nez'],
            ind:'C’est l’organe de la vue.', exp:'Voilà l’œil, l’organe de la vue.'}},
    {q:'Que trouve-t-on derrière la pupille ?', r:'le cristallin', f:['la rétine','la cornée'],
     ind:'C’est la petite loupe de l’œil.', exp:'Derrière la pupille se trouve le cristallin.'},
    {q:'Que trouve-t-on au fond de l’œil ?', r:'la rétine', f:['le cristallin','l’iris'],
     ind:'C’est l’écran sur lequel l’image se pose.', exp:'Au fond de l’œil se trouve la rétine, reliée au cerveau par le nerf optique.'},
    {q:'Comment l’image se forme-t-elle sur la rétine ?', r:'à l’envers, inversée', f:['à l’endroit','en couleurs seulement'],
     ind:'Elle n’est pas dans le même sens que l’objet.', exp:'L’image perçue par l’œil forme une image inversée sur la rétine.'},
    {q:'Qui transmet l’image au cerveau ?', r:'le nerf optique', f:['le nerf auditif','le cristallin'],
     ind:'C’est le fil qui part de la rétine.', exp:'L’image est transmise au cerveau par le nerf optique.'},
    {q:'Cite un défaut de l’œil.', r:'la myopie', f:['le trachome','la conjonctivite'],
     ind:'Un défaut, ce n’est pas une maladie : c’est quand on voit mal de loin ou de près.', exp:'Les défauts de l’œil sont la myopie, l’hypermétropie, le daltonisme et la presbytie.'},
    {q:'Cite une maladie de l’œil.', r:'la conjonctivite', f:['la myopie','la presbytie'],
     ind:'Chez nous on l’appelle « apollo ».', exp:'Les maladies de l’œil sont le trachome, l’onchocercose et la conjonctivite, qu’on appelle apollo.'},
    {q:'Que faut-il éviter pour garder de bons yeux ?', r:'lire trop près ou sous une mauvaise lumière', f:['lire assis bien droit','lire le matin'],
     ind:'Pense à la distance et à la lampe.', exp:'Il faut éviter de lire trop près ou sous une lumière trop vive ou trop faible.'},

    /* --- avec la coupe de l'œil --- */
    {q:'Regarde la coupe de l’œil. Comment s’appelle la partie transparente, tout devant ?', planche:'oeil',
     r:'la cornée', f:['la rétine','le cristallin'],
     ind:'C’est la première que la lumière traverse.', exp:'C’est la cornée, tout à l’avant de l’œil.'},
    {q:'Regarde la coupe de l’œil. Comment s’appelle la partie colorée ?', planche:'oeil',
     r:'l’iris', f:['la pupille','la rétine'],
     ind:'C’est elle qui donne la couleur des yeux.', exp:'C’est l’iris, qui donne sa couleur à l’œil.'},
    {q:'Regarde la coupe de l’œil. Comment s’appelle la petite lentille, juste derrière la pupille ?', planche:'oeil',
     r:'le cristallin', f:['la cornée','la rétine'],
     ind:'C’est la loupe de l’œil.', exp:'C’est le cristallin, juste derrière la pupille.'},
    {q:'Regarde la coupe de l’œil. Sur quoi l’image se forme-t-elle, au fond ?', planche:'oeil',
     r:'la rétine', f:['le cristallin','l’iris'],
     ind:'C’est l’écran du fond de l’œil.', exp:'L’image se forme à l’envers sur la rétine.'},
    {q:'Regarde la coupe de l’œil. Qu’est-ce qui part du fond vers le cerveau ?', planche:'oeil',
     r:'le nerf optique', f:['le nerf auditif','le cristallin'],
     ind:'Le trait jaune, à droite.', exp:'C’est le nerf optique : il porte l’image jusqu’au cerveau.'},
    {q:'Touche le dessin de l’œil.', choixImg:true, r:'oeil', f:['oreille','nez'],
     ind:'C’est l’organe de la vue.', exp:'C’est l’œil.'}
  ])},

/* ======================= 9. L'OREILLE ======================= */
'oreille':{dom:'sciences', nom:'L’oreille et l’ouïe',
  lecon:{titre:'Trois parties, trois petits os',
    lignes:["L'oreille comprend trois parties : l'oreille externe, l'oreille moyenne et l'oreille interne.",
            "L'oreille moyenne, ou trompe d'Eustache, contient trois os : le marteau, l'enclume et l'étrier.",
            "Le liquide produit par l'oreille s'appelle le cérumen."],
    demo:[
      {texte:'L’oreille comprend trois parties.', grand:{fort:'3'}},
      {texte:'L’oreille externe, celle qu’on voit : le pavillon, le conduit auditif et le tympan.', grand:{avant:'externe → ',fort:'pavillon'}, humeur:'montre'},
      {texte:'L’oreille moyenne, ou trompe d’Eustache, contient trois petits os.', piles:[{nom:'marteau',e:'🔨',n:1},{nom:'enclume',e:'⚒️',n:1},{nom:'étrier',e:'🪢',n:1}], humeur:'explique'},
      {texte:'L’oreille interne est reliée au cerveau par le nerf auditif.', assemble:{a:'oreille interne',b:'nerf auditif',mot:'cerveau'}, humeur:'explique'},
      {texte:'Le liquide produit par l’oreille s’appelle le cérumen.', grand:{fort:'cérumen'}, humeur:'montre'},
      {texte:'Voici l’oreille en coupe, de l’extérieur jusqu’au nerf.', montre:pla('oreille'), humeur:'explique'},
      {texte:'On nettoie avec un brin d’allumette enroulé de coton. Jamais d’objet pointu : ni compas, ni bic, ni crayon.', grand:{fort:'🚫 ✏️'}, humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'externe · moyenne · interne'}},
  technique:'Va de l’extérieur vers l’intérieur : d’abord ce qu’on voit, puis les trois petits os, puis le nerf qui part au cerveau.',
  gen: fabrique([
    {q:'Combien de parties comprend l’oreille ?', r:'3 parties', f:['2 parties','4 parties'],
     ind:'Externe, moyenne… et une troisième.', exp:'L’oreille comprend trois parties : externe, moyenne et interne.'},
    {q:'Que comprend l’oreille externe ?', r:'le pavillon, le conduit auditif et le tympan', f:['le marteau, l’enclume et l’étrier','le nerf auditif seulement'],
     ind:'C’est la partie visible.', exp:'L’oreille externe comprend le pavillon, le conduit auditif et le tympan.',
     suite:{q:'Bien. Maintenant montre-moi l’oreille.', choixImg:true, r:'oreille', f:['oeil','nez'],
            ind:'C’est l’organe de l’ouïe.', exp:'Voilà l’oreille, l’organe de l’ouïe.'}},
    {q:'Que contient l’oreille moyenne ?', r:'le marteau, l’enclume et l’étrier', f:['le pavillon et le tympan','le cérumen'],
     ind:'Trois tout petits os, aux noms d’outils de forgeron.', exp:'L’oreille moyenne, ou trompe d’Eustache, contient trois os : le marteau, l’enclume et l’étrier.'},
    {q:'Comment s’appelle aussi l’oreille moyenne ?', r:'la trompe d’Eustache', f:['le pavillon','le tympan'],
     ind:'Elle porte le nom d’un savant.', exp:'L’oreille moyenne s’appelle aussi la trompe d’Eustache.'},
    {q:'À quoi l’oreille interne est-elle reliée ?', r:'au cerveau, par le nerf auditif', f:['au tympan, par le pavillon','à la langue, par le nerf gustatif'],
     ind:'C’est le nerf de l’ouïe.', exp:'L’oreille interne est reliée au cerveau par le nerf auditif.'},
    {q:'Comment s’appelle le liquide produit par l’oreille ?', r:'le cérumen', f:['la synovie','la sueur'],
     ind:'C’est la matière jaune qu’on enlève en nettoyant.', exp:'Le liquide produit par les oreilles s’appelle le cérumen.'},
    {q:'Avec quoi faut-il nettoyer les oreilles ?', r:'un brin d’allumette enroulé de coton', f:['un bic ou un crayon','un compas'],
     ind:'Quelque chose de doux, jamais de pointu.', exp:'On nettoie avec un brin d’allumette enroulé de coton. Il ne faut jamais utiliser un objet pointu.'},
    {q:'Que ne faut-il jamais mettre dans l’oreille ?', r:'un objet pointu', f:['du coton','de l’eau tiède'],
     ind:'Ni compas, ni bic, ni crayon.', exp:'Il ne faut jamais utiliser un objet pointu : compas, bic, crayon.'},

    /* --- avec la coupe de l'oreille --- */
    {q:'Regarde le schéma. Comment s’appelle la partie qu’on voit de l’extérieur ?', planche:'oreille',
     r:'le pavillon', f:['le tympan','l’étrier'],
     ind:'C’est la seule partie qu’on peut toucher.', exp:'C’est le pavillon, la partie visible de l’oreille externe.'},
    {q:'Regarde le schéma. Comment s’appelle la membrane au fond du conduit ?', planche:'oreille',
     r:'le tympan', f:['le pavillon','l’enclume'],
     ind:'C’est une peau tendue, comme sur un tambour.', exp:'C’est le tympan, au fond du conduit auditif.'},
    {q:'Regarde le schéma. Comment s’appellent les trois petits os ?', planche:'oreille',
     r:'le marteau, l’enclume et l’étrier', f:['le pavillon, le conduit et le tympan','le périoste, le compact et le spongieux'],
     ind:'Trois noms d’outils de forgeron.', exp:'Ce sont le marteau, l’enclume et l’étrier, dans l’oreille moyenne.'},
    {q:'Regarde le schéma. Où sont logés les trois petits os ?', planche:'oreille',
     r:'dans l’oreille moyenne', f:['dans l’oreille externe','dans le pavillon'],
     ind:'Après le tympan, avant l’oreille interne.', exp:'Ils sont dans l’oreille moyenne, la trompe d’Eustache.'},
    {q:'Touche le dessin de l’oreille.', choixImg:true, r:'oreille', f:['oeil','nez'],
     ind:'C’est l’organe de l’ouïe.', exp:'C’est l’oreille.'}
  ])},

/* ======================= 10. LA PLANTE (AGRICULTURE) ======================= */
'plante':{dom:'agriculture', nom:'La plante',
  lecon:{titre:'En haut l’air, en bas la terre',
    lignes:["Une plante est composée d'une partie aérienne et d'une partie souterraine.",
            "La partie aérienne, c'est la tige ou le tronc, les branches et les feuilles.",
            "La partie souterraine, c'est la racine principale et les radicelles garnies de poils absorbants."],
    demo:[
      {texte:'Une plante est composée de deux parties.', grand:{fort:'2'}},
      {texte:'En haut, la partie aérienne : la tige ou le tronc, les branches et les feuilles.', piles:[{nom:'aérienne',e:'🌿',n:3}], humeur:'montre'},
      {texte:'En bas, la partie souterraine : la racine principale et les radicelles.', piles:[{nom:'souterraine',e:'🪴',n:2}], humeur:'explique'},
      {texte:'Les radicelles sont garnies de poils absorbants : ce sont eux qui boivent l’eau de la terre.', grand:{fort:'poils absorbants'}, humeur:'explique'},
      {texte:'Il existe plusieurs sortes de feuilles : simples, dentelées, palmées et composées.', grand:{fort:'🍃 🍁'}, humeur:'montre'},
      {texte:'Et trois sortes de racines : pivotantes, fasciculées et tubéreuses.', grand:{fort:'3 racines'}, humeur:'explique'},
      {texte:'Voilà la plante entière, avec ses deux parties.', montre:pla('plante'), humeur:'bravo'}
    ],
    visuel:{t:'texte',v:'aérienne · souterraine'}},
  technique:'Coupe la plante en deux au niveau du sol : ce qui est au-dessus est aérien, ce qui est en dessous est souterrain.',
  gen: fabrique([
    {q:'De quelles parties une plante est-elle composée ?', r:'une partie aérienne et une partie souterraine', f:['une tige et une feuille','une racine et un fruit'],
     ind:'Une au-dessus du sol, une en dessous.', exp:'Une plante est composée d’une partie aérienne et d’une partie souterraine.'},
    {q:'Que comprend la partie aérienne ?', r:'la tige ou le tronc, les branches et les feuilles', f:['la racine principale et les radicelles','les poils absorbants'],
     ind:'Tout ce que tu vois au-dessus de la terre.', exp:'La partie aérienne comprend la tige ou le tronc, les branches et les feuilles.'},
    {q:'Que comprend la partie souterraine ?', r:'la racine principale et les radicelles', f:['la tige et les branches','les feuilles et les fleurs'],
     ind:'Tout ce qui est caché sous la terre.', exp:'La partie souterraine comprend la racine principale et les radicelles garnies de poils absorbants.'},
    {q:'De quoi les radicelles sont-elles garnies ?', r:'de poils absorbants', f:['de branches','de feuilles'],
     ind:'Ce sont eux qui boivent l’eau.', exp:'Les radicelles sont garnies de poils absorbants.'},
    {q:'Cite une sorte de feuille.', r:'les feuilles palmées', f:['les feuilles pivotantes','les feuilles tubéreuses'],
     ind:'Attention : pivotante et tubéreuse, ce sont des racines.', exp:'Il existe les feuilles simples, dentelées, palmées et composées.'},
    {q:'Cite une sorte de racine.', r:'les racines pivotantes', f:['les racines dentelées','les racines palmées'],
     ind:'Attention : dentelée et palmée, ce sont des feuilles.', exp:'Les différentes sortes de racines sont : pivotantes, fasciculées et tubéreuses.',
     suite:{q:'Bien. Maintenant montre-moi une racine pivotante.', choixImg:true, r:'racine-pivotante', f:['racine-fasciculee','racine-tubereuse'],
            ind:'Celle qui descend tout droit.', exp:'Voilà la racine pivotante.'}},
    {q:'Combien y a-t-il de sortes de racines ?', r:'3 sortes', f:['2 sortes','4 sortes'],
     ind:'Pivotantes, fasciculées, et encore une.', exp:'Il y a trois sortes de racines : pivotantes, fasciculées et tubéreuses.'},

    /* --- avec les dessins --- */
    {q:'Regarde le schéma. Quelle est la partie aérienne ?', planche:'plante',
     r:'la tige, les branches et les feuilles', f:['la racine et les radicelles','les poils absorbants'],
     ind:'Tout ce qui est au-dessus du trait de la terre.', exp:'La partie aérienne, c’est la tige ou le tronc, les branches et les feuilles.'},
    {q:'Regarde le schéma. Quelle est la partie souterraine ?', planche:'plante',
     r:'la racine et les radicelles', f:['la tige et les feuilles','la fleur'],
     ind:'Tout ce qui est sous le trait de la terre.', exp:'La partie souterraine, c’est la racine principale et les radicelles.'},
    {q:'Quelle sorte de racine est dessinée ici ?', img:'racine-pivotante',
     r:'une racine pivotante', f:['une racine fasciculée','une racine tubéreuse'],
     ind:'Une grosse racine qui descend tout droit.', exp:'C’est une racine pivotante : une racine principale qui plonge droit.'},
    {q:'Quelle sorte de racine est dessinée ici ?', img:'racine-fasciculee',
     r:'une racine fasciculée', f:['une racine pivotante','une racine tubéreuse'],
     ind:'Plusieurs racines de la même taille, en paquet.', exp:'C’est une racine fasciculée : un paquet de racines semblables.'},
    {q:'Quelle sorte de racine est dessinée ici ?', img:'racine-tubereuse',
     r:'une racine tubéreuse', f:['une racine pivotante','une racine fasciculée'],
     ind:'Elle est gonflée, comme une patate douce.', exp:'C’est une racine tubéreuse : elle est renflée et met des réserves.'},
    {q:'Touche la racine pivotante.', choixImg:true, r:'racine-pivotante', f:['racine-fasciculee','racine-tubereuse'],
     ind:'Celle qui descend tout droit.', exp:'C’est la racine pivotante.'},
    {q:'Touche la racine tubéreuse.', choixImg:true, r:'racine-tubereuse', f:['racine-pivotante','racine-fasciculee'],
     ind:'Celle qui est gonflée.', exp:'C’est la racine tubéreuse.'},
    {q:'Quelle sorte de feuille est dessinée ici ?', img:'feuille-dentelee',
     r:'une feuille dentelée', f:['une feuille simple','une feuille palmée'],
     ind:'Regarde son bord : il a des petites dents.', exp:'C’est une feuille dentelée : son bord a des dents.'},
    {q:'Quelle sorte de feuille est dessinée ici ?', img:'feuille-palmee',
     r:'une feuille palmée', f:['une feuille simple','une feuille composée'],
     ind:'Elle s’ouvre comme une main.', exp:'C’est une feuille palmée : elle s’ouvre comme les doigts d’une main.'},
    {q:'Quelle sorte de feuille est dessinée ici ?', img:'feuille-composee',
     r:'une feuille composée', f:['une feuille simple','une feuille dentelée'],
     ind:'Elle est faite de plusieurs petites feuilles sur une tige.', exp:'C’est une feuille composée : plusieurs folioles sur la même tige.'},
    {q:'Quelle sorte de feuille est dessinée ici ?', img:'feuille-simple',
     r:'une feuille simple', f:['une feuille composée','une feuille palmée'],
     ind:'Un seul morceau, au bord lisse.', exp:'C’est une feuille simple : un seul morceau, sans dents.'},
    {q:'Touche la feuille palmée.', choixImg:true, r:'feuille-palmee', f:['feuille-simple','feuille-dentelee','feuille-composee'],
     ind:'Celle qui s’ouvre comme une main.', exp:'C’est la feuille palmée.'},
    {q:'Touche la feuille dentelée.', choixImg:true, r:'feuille-dentelee', f:['feuille-simple','feuille-palmee','feuille-composee'],
     ind:'Celle dont le bord a des dents.', exp:'C’est la feuille dentelée.'}
  ])}

};

/* Le programme : l'ordre du cahier, de la première leçon à la dernière. */
const PROG={
  cm1:{ sciences:['corps','squelette','articulations','muscles','accidents','nerveux','sens','oeil','oreille'],
        agriculture:['plante'] }
};

return {SAVOIRS:SAVOIRS, PROG:PROG};
};
