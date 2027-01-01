/* ============================================================
   Le reste du CM1, tiré des cahiers : histoire, éducation civique,
   géographie, calcul et géométrie.

   Même greffe que contenu-francais.js : on enveloppe window.CONTENU
   au lieu de le remplacer. Le moteur n'a pas bougé.
   ============================================================ */
(function(){
"use strict";
const precedent = window.CONTENU;

function construire(O){
const rnd=O.rnd, pick=O.pick, mel=O.mel;

function construireQ(b, facile){
  const faux = mel(b.f.slice()).slice(0, facile ? 1 : 2);
  const choix = mel([b.r].concat(faux)).map(function(v){ return {t:v, v:v}; });
  const q = {consigne:b.q, voix:b.voix||b.q, visuel:b.vis||null, type:b.type||'mot',
             reponse:b.r, choix:choix, technique:b.tech||null, indice:b.ind, explication:b.exp};
  if(b.suite) q.suite = construireQ(b.suite, facile);
  return q;
}
function fabrique(banque){
  return function(o){ return construireQ(pick(banque), !!(o&&o.facile)); };
}
const T = v => ({t:'texte', v:v});
const N = v => ({t:'nombre', v:v});
const C = v => ({t:'calcul', v:v});
const P = v => ({t:'phrase', v:v});

const SAVOIRS={

/* ========================================================================
   HISTOIRE
   ======================================================================== */
'sources-histoire':{dom:'histoire', nom:'Les sources de l’histoire',
  lecon:{titre:'Comment on sait ce qui s’est passé',
    lignes:["Les sources de l'histoire sont tout ce qui fournit des renseignements sur une histoire.",
            "Il y en a trois : les documents écrits, la tradition orale et les découvertes archéologiques.",
            "Au Burkina, on a trouvé des objets à Rim et à Sindou."],
    demo:[
      {texte:'Les sources de l’histoire, c’est tout ce qui nous renseigne sur le passé.', grand:{fort:'3 sources'}},
      {texte:'Première source : les documents écrits, comme les livres et les cartes.', grand:{avant:'1. ',fort:'l’écrit'}, humeur:'explique'},
      {texte:'Deuxième source : la tradition orale, le récit des griots et des anciens.', grand:{avant:'2. ',fort:'la parole'}, humeur:'montre'},
      {texte:'Troisième source : les découvertes archéologiques. Les dessins sur la roche, les objets en pierre, les ossements, les cimetières.', grand:{avant:'3. ',fort:'la terre'}, humeur:'explique'},
      {texte:'Au Burkina Faso, on a trouvé de tels objets à Rim et à Sindou.', grand:{fort:'Rim · Sindou'}, humeur:'bravo'}
    ],
    visuel:T('écrit · oral · archéologie')},
  technique:'Demande-toi d’où vient le renseignement : d’un papier, d’une bouche, ou de la terre. Chaque réponse est une des trois sources.',
  gen: fabrique([
    {q:'Qu’est-ce qu’une source de l’histoire ?', r:'tout ce qui renseigne sur le passé',
     f:['une rivière ancienne','un livre de contes'],
     ind:'C’est ce qui nous apprend ce qui s’est passé.', exp:'Les sources de l’histoire sont tout ce qui fournit des renseignements sur une histoire.'},
    {q:'Combien y a-t-il de sortes de sources ?', r:'3 sortes', f:['2 sortes','4 sortes'],
     ind:'L’écrit, la parole, et la terre.', exp:'Trois : les documents écrits, la tradition orale et les découvertes archéologiques.'},
    {q:'Le récit des griots et des anciens, c’est…', r:'la tradition orale', f:['un document écrit','une découverte archéologique'],
     ind:'Cela se transmet par la bouche.', exp:'Le récit des griots et des anciens, c’est la tradition orale.'},
    {q:'La Bible et le Coran sont…', r:'des documents écrits', f:['de la tradition orale','des découvertes archéologiques'],
     ind:'Ce sont des livres.', exp:'La Bible et le Coran sont des documents écrits.'},
    {q:'Les ossements et les cimetières sont…', r:'des découvertes archéologiques', f:['des documents écrits','de la tradition orale'],
     ind:'On les trouve en creusant.', exp:'Les ossements et les cimetières sont des découvertes archéologiques.'},
    {q:'Cite deux lieux du Burkina où l’on a découvert des objets anciens.', r:'Rim et Sindou',
     f:['Bobo et Banfora','Koudougou et Fada'],
     ind:'Deux noms courts.', exp:'On a découvert des objets à Rim et à Sindou.'},
    {q:'Les dessins et peintures sur la roche sont…', r:'des découvertes archéologiques',
     f:['des documents écrits','de la tradition orale'],
     ind:'Ce sont des traces laissées dans la pierre.', exp:'Les peintures rupestres sont des découvertes archéologiques.'}
  ])},

'peuplement':{dom:'histoire', nom:'Le peuplement du Burkina',
  lecon:{titre:'Qui habitait là avant',
    lignes:["Les populations du Burkina Faso sont nombreuses et variées.",
            "Les plus anciennes : les Gourmantché, les Bobo, les Sénoufo, les Dioula, les Lobi, les Dagara.",
            "Chaque peuple avait sa forme d'organisation : le plus souvent villageoise."],
    demo:[
      {texte:'Les populations du Burkina Faso sont nombreuses et variées.', grand:{fort:'🇧🇫'}},
      {texte:'Parmi les plus anciennes : les Gourmantché, les Bobo, les Sénoufo.', piles:[{nom:'anciens',e:'👥',n:3}], humeur:'explique'},
      {texte:'Et aussi les Dioula, les Lobi, les Dagara.', piles:[{nom:'et encore',e:'👥',n:3}], humeur:'montre'},
      {texte:'Chaque peuple avait sa forme d’organisation, le plus souvent villageoise.', grand:{fort:'le village'}, humeur:'bravo'}
    ],
    visuel:T('Gourmantché · Bobo · Sénoufo')},
  technique:'Retiens-les par trois : Gourmantché, Bobo, Sénoufo d’abord ; Dioula, Lobi, Dagara ensuite.',
  gen: fabrique([
    {q:'Les populations du Burkina Faso sont…', r:'nombreuses et variées', f:['toutes identiques','venues d’un seul pays'],
     ind:'Il y en a beaucoup, et elles sont différentes.', exp:'Les populations du Burkina Faso sont nombreuses et variées.'},
    {q:'Cite trois peuples anciens du Burkina.', r:'les Gourmantché, les Bobo, les Sénoufo',
     f:['les Mossi, les Peuls, les Touaregs','les Wolof, les Bambara, les Soninké'],
     ind:'Ce sont les plus anciennes populations.', exp:'Les Gourmantché, les Bobo et les Sénoufo font partie des plus anciens.'},
    {q:'Quelle était la forme d’organisation la plus courante ?', r:'villageoise', f:['royale','militaire'],
     ind:'Le village décidait.', exp:'La forme d’organisation la plus courante était villageoise.'},
    {q:'Un « autochtone », c’est…', r:'le premier habitant d’un village ou d’un pays',
     f:['un étranger de passage','un commerçant'],
     ind:'Il était là avant les autres.', exp:'Un autochtone est le premier habitant d’un village ou d’un pays.'}
  ])},

'royaumes-mossi':{dom:'histoire', nom:'Les royaumes mossi',
  lecon:{titre:'Cinq royaumes, cinq fondateurs',
    lignes:["Le royaume de Tenkodogo a été fondé par Ouédraogo, l'ancêtre des Mossi.",
            "Le royaume de Ouagadougou a été fondé par Oubri. Le Yatenga par Yadega.",
            "Le royaume du Gourma par Diaba Lompo, et le Zandoma par Rawa."],
    demo:[
      {texte:'Ouédraogo est l’ancêtre des Mossi. Il est le fils de la princesse Yennenga.', grand:{fort:'Ouédraogo'}},
      {texte:'Il fonde le royaume de Tenkodogo, le premier.', assemble:{a:'Ouédraogo',b:'fonde',mot:'Tenkodogo'}, humeur:'explique'},
      {texte:'Oubri fonde le royaume de Ouagadougou.', assemble:{a:'Oubri',b:'fonde',mot:'Ouagadougou'}, humeur:'montre'},
      {texte:'Yadega fonde le royaume du Yatenga.', assemble:{a:'Yadega',b:'fonde',mot:'Yatenga'}, humeur:'montre'},
      {texte:'Diaba Lompo fonde le royaume du Gourma, au treizième siècle.', assemble:{a:'Diaba Lompo',b:'fonde',mot:'Gourma'}, humeur:'explique'},
      {texte:'Et Rawa fonde le royaume du Zandoma.', assemble:{a:'Rawa',b:'fonde',mot:'Zandoma'}, humeur:'bravo'}
    ],
    visuel:T('5 royaumes')},
  technique:'Associe chaque fondateur à son royaume par la première lettre quand tu peux : Yadega → Yatenga. Pour les autres, retiens la paire entière.',
  gen: fabrique([
    {q:'Qui est l’ancêtre des Mossi ?', r:'Ouédraogo', f:['Oubri','Yadega'],
     ind:'Il est le fils de la princesse Yennenga.', exp:'Ouédraogo est l’ancêtre des Mossi.'},
    {q:'Qui a fondé le royaume de Tenkodogo ?', r:'Ouédraogo', f:['Oubri','Rawa'],
     ind:'C’est l’ancêtre des Mossi lui-même.', exp:'Le royaume de Tenkodogo a été fondé par Ouédraogo.'},
    {q:'Qui a fondé le royaume de Ouagadougou ?', r:'Oubri', f:['Ouédraogo','Yadega'],
     ind:'Son nom commence comme Ouagadougou.', exp:'Le royaume de Ouagadougou a été fondé par Oubri.'},
    {q:'Qui a fondé le royaume du Yatenga ?', r:'Yadega', f:['Oubri','Diaba Lompo'],
     ind:'Yadega, Yatenga : même début.', exp:'Le royaume du Yatenga a été fondé par Yadega.'},
    {q:'Qui a fondé le royaume du Gourma ?', r:'Diaba Lompo', f:['Rawa','Oubri'],
     ind:'C’est le fondateur des Gulmanceba.', exp:'Le royaume du Gourma a été fondé par Diaba Lompo, au 13ᵉ siècle.'},
    {q:'Qui a fondé le royaume du Zandoma ?', r:'Rawa', f:['Yadega','Ouédraogo'],
     ind:'Un nom de trois lettres.', exp:'Le royaume du Zandoma a été fondé par Rawa.'},
    {q:'Quel royaume Ouédraogo a-t-il fondé ?', r:'Tenkodogo', f:['Ouagadougou','Yatenga'],
     ind:'C’est le premier royaume mossi.', exp:'Ouédraogo a fondé le royaume de Tenkodogo.'},
    {q:'Quel royaume Diaba Lompo a-t-il fondé ?', r:'le Gourma', f:['le Zandoma','le Yatenga'],
     ind:'C’est le pays des Gulmanceba.', exp:'Diaba Lompo a fondé le royaume du Gourma.'},
    {q:'Qui est la mère de Ouédraogo ?', r:'la princesse Yennenga', f:['la reine Zandoma','la princesse Rawa'],
     ind:'Une princesse cavalière, très connue.', exp:'Ouédraogo est le fils de la princesse Yennenga.'},
    {q:'Au quel siècle le royaume du Gourma a-t-il été fondé ?', r:'au 13ᵉ siècle', f:['au 11ᵉ siècle','au 15ᵉ siècle'],
     ind:'Treize.', exp:'Les royaumes gulmanceba ont été fondés à partir du 13ᵉ siècle par Diaba Lompo.'}
  ])},

'moogho-naaba':{dom:'histoire', nom:'L’organisation du royaume mossi',
  lecon:{titre:'Le Moogho Naaba et ses ministres',
    lignes:["Le Moogho Naaba est le chef suprême des Mossi.",
            "Le Ouidi Naaba est le ministre de la cavalerie ; le Larlé Naaba, chef de l'infanterie.",
            "Le Baloum Naaba est le chef de l'intendance du palais."],
    demo:[
      {texte:'Le Moogho Naaba est le chef suprême des Mossi.', grand:{fort:'Moogho Naaba'}},
      {texte:'Il est entouré d’une cour. Lui seul pouvait faire la guerre.', grand:{fort:'👑'}, humeur:'explique'},
      {texte:'Le Ouidi Naaba est le ministre de la cavalerie, les hommes à cheval.', assemble:{a:'Ouidi Naaba',b:'→',mot:'cavalerie'}, humeur:'montre'},
      {texte:'Le Larlé Naaba est le chef de l’infanterie, les hommes à pied.', assemble:{a:'Larlé Naaba',b:'→',mot:'infanterie'}, humeur:'montre'},
      {texte:'Le Baloum Naaba est le chef de l’intendance du palais.', assemble:{a:'Baloum Naaba',b:'→',mot:'le palais'}, humeur:'explique'},
      {texte:'C’est le Moogho Naaba qui nommait les chefs de provinces et de districts.', grand:{fort:'il nomme'}, humeur:'bravo'}
    ],
    visuel:T('Moogho Naaba')},
  technique:'Retiens par le métier : Ouidi et le cheval, Larlé et les pieds, Baloum et la maison.',
  gen: fabrique([
    {q:'Qui est le chef suprême des Mossi ?', r:'le Moogho Naaba', f:['le Ouidi Naaba','le Baloum Naaba'],
     ind:'Moogho veut dire le pays mossi.', exp:'Le Moogho Naaba est le chef suprême des Mossi.'},
    {q:'Qui est le ministre de la cavalerie ?', r:'le Ouidi Naaba', f:['le Larlé Naaba','le Baloum Naaba'],
     ind:'La cavalerie, ce sont les cavaliers.', exp:'Le Ouidi Naaba est le ministre de la cavalerie.'},
    {q:'Qui est le chef de l’infanterie ?', r:'le Larlé Naaba', f:['le Ouidi Naaba','le Moogho Naaba'],
     ind:'L’infanterie, ce sont les soldats à pied.', exp:'Le Larlé Naaba est le chef de l’infanterie.'},
    {q:'Qui est le chef de l’intendance du palais ?', r:'le Baloum Naaba', f:['le Larlé Naaba','le Ouidi Naaba'],
     ind:'Il s’occupe de la maison du roi.', exp:'Le Baloum Naaba est le chef de l’intendance du palais.'},
    {q:'Qui seul pouvait déclarer la guerre ?', r:'le Moogho Naaba', f:['le Ouidi Naaba','le chef de province'],
     ind:'Le chef suprême.', exp:'Le Moogho Naaba seul pouvait faire la guerre.'},
    {q:'Qui nommait les chefs de provinces ?', r:'le Moogho Naaba', f:['les villageois','le Baloum Naaba'],
     ind:'Celui qui commande tout.', exp:'Le Moogho Naaba nommait les chefs de provinces et de districts.'}
  ])},

'haute-volta':{dom:'histoire', nom:'De la Haute-Volta au Burkina Faso',
  lecon:{titre:'Trois dates à retenir',
    lignes:["Le 11 décembre 1958 : proclamation de la République de Haute-Volta.",
            "Le 5 août 1960 : proclamation de l'indépendance.",
            "Le 4 août 1984 : la Haute-Volta devient le Burkina Faso."],
    demo:[
      {texte:'Le onze décembre mille neuf cent cinquante-huit : la République de Haute-Volta est proclamée.', grand:{fort:'11·12·1958'}},
      {texte:'Le cinq août mille neuf cent soixante : l’indépendance est proclamée.', grand:{fort:'05·08·1960'}, humeur:'explique'},
      {texte:'Le pays s’appelle encore la Haute-Volta.', grand:{fort:'Haute-Volta'}, humeur:'montre'},
      {texte:'Le quatre août mille neuf cent quatre-vingt-quatre : il devient le Burkina Faso.', grand:{fort:'04·08·1984'}, humeur:'explique'},
      {texte:'Burkina Faso veut dire : le pays des hommes intègres.', grand:{fort:'hommes intègres'}, humeur:'bravo'}
    ],
    visuel:T('1958 · 1960 · 1984')},
  technique:'Range les trois dates dans l’ordre : d’abord la République, ensuite l’indépendance, enfin le nouveau nom.',
  gen: fabrique([
    {q:'Quand la République de Haute-Volta a-t-elle été proclamée ?', r:'le 11 décembre 1958',
     f:['le 5 août 1960','le 4 août 1984'],
     ind:'C’est la première des trois dates.', exp:'Le 11 décembre 1958 : proclamation de la République de Haute-Volta.'},
    {q:'Quand l’indépendance a-t-elle été proclamée ?', r:'le 5 août 1960', f:['le 11 décembre 1958','le 4 août 1984'],
     ind:'Deux ans après la République.', exp:'Le 5 août 1960 : proclamation de l’indépendance de la Haute-Volta.'},
    {q:'Quand la Haute-Volta est-elle devenue le Burkina Faso ?', r:'le 4 août 1984',
     f:['le 5 août 1960','le 11 décembre 1958'],
     ind:'C’est la plus récente.', exp:'Le 4 août 1984, la Haute-Volta prend le nom de Burkina Faso.'},
    {q:'Comment s’appelait le Burkina Faso avant 1984 ?', r:'la Haute-Volta', f:['le Soudan français','le Mossi'],
     ind:'Le nom vient des trois Volta.', exp:'Avant 1984, le pays s’appelait la Haute-Volta.'},
    {q:'Que veut dire « Burkina Faso » ?', r:'le pays des hommes intègres', f:['le pays des fleuves','le pays des rois'],
     ind:'Intègre veut dire droit, honnête.', exp:'Burkina Faso signifie : le pays des hommes intègres.'},
    {q:'Mets dans l’ordre : indépendance, République, Burkina Faso.', r:'République, indépendance, Burkina Faso',
     f:['indépendance, République, Burkina Faso','Burkina Faso, République, indépendance'],
     ind:'1958, puis 1960, puis 1984.', exp:'République (1958), indépendance (1960), Burkina Faso (1984).'}
  ])},

/* ========================================================================
   ÉDUCATION CIVIQUE
   ======================================================================== */
'bien-commun':{dom:'civique', nom:'Le bien commun et le bien public',
  lecon:{titre:'Ce qui est à nous, ce qui est à tous',
    lignes:["Le bien commun est un bien qui appartient à un groupe de personnes ou à une communauté.",
            "Le bien public est un bien qui appartient à tout le monde.",
            "Je dois prendre soin de tous les biens communs et de tous les biens publics."],
    demo:[
      {texte:'Le bien commun appartient à un groupe de personnes, à une communauté.', grand:{fort:'bien commun'}},
      {texte:'Exemple : la classe de CM1 est un bien commun pour les élèves du CM1.', grand:{fort:'🏫'}, humeur:'explique'},
      {texte:'Le bien public appartient à tout le monde.', grand:{fort:'bien public'}, humeur:'montre'},
      {texte:'Exemple : les feux tricolores, les dispensaires, les écoles publiques.', piles:[{nom:'à tous',e:'🚦',n:1},{nom:'',e:'🏥',n:1},{nom:'',e:'🏫',n:1}], humeur:'explique'},
      {texte:'Je dois prendre soin de tous les biens communs et de tous les biens publics.', grand:{fort:'j’en prends soin'}, humeur:'bravo'}
    ],
    visuel:T('commun · public')},
  technique:'Demande-toi à qui c’est. À un groupe précis, c’est un bien commun. À tout le monde, c’est un bien public.',
  gen: fabrique([
    {q:'Qu’est-ce qu’un bien commun ?', r:'un bien qui appartient à un groupe ou à une communauté',
     f:['un bien qui appartient à tout le monde','un bien qui n’appartient à personne'],
     ind:'Un groupe précis le partage.', exp:'Le bien commun appartient à un groupe de personnes ou à une communauté.'},
    {q:'Qu’est-ce qu’un bien public ?', r:'un bien qui appartient à tout le monde',
     f:['un bien qui appartient à un groupe','un bien du directeur'],
     ind:'Personne n’en est exclu.', exp:'Le bien public est un bien qui appartient à tout le monde.'},
    {q:'Ta classe de CM1 est un bien…', r:'commun', f:['public','privé'],
     ind:'Elle est au groupe des élèves de CM1.', exp:'La classe de CM1 est un bien commun pour les élèves du CM1.'},
    {q:'Un feu tricolore est un bien…', r:'public', f:['commun','privé'],
     ind:'Il sert à tout le monde.', exp:'Les feux tricolores sont des biens publics.'},
    {q:'Un dispensaire est un bien…', r:'public', f:['commun','privé'],
     ind:'Tout le monde peut s’y soigner.', exp:'Le dispensaire est un bien public.'},
    {q:'Que dois-je faire des biens communs et publics ?', r:'en prendre soin', f:['les emporter chez moi','les laisser se casser'],
     ind:'Ils servent à tous, y compris à toi.', exp:'Je dois prendre soin de tous les biens communs et de tous les biens publics.'}
  ])},

'circulation':{dom:'civique', nom:'La circulation routière',
  lecon:{titre:'Respecter la route pour éviter les accidents',
    lignes:["La circulation routière est le déplacement réglementé des véhicules et des piétons sur la voie.",
            "Les véhicules : automobiles, deux-roues, poids lourds.",
            "Je dois respecter la circulation routière afin d'éviter les accidents."],
    demo:[
      {texte:'La circulation routière, c’est le déplacement réglementé sur la voie.', grand:{fort:'🚦'}},
      {texte:'Elle concerne les véhicules : automobiles, deux-roues, poids lourds.', piles:[{nom:'véhicules',e:'🚗',n:1},{nom:'',e:'🏍️',n:1},{nom:'',e:'🚚',n:1}], humeur:'explique'},
      {texte:'Et aussi les piétons, ceux qui marchent.', grand:{fort:'🚶'}, humeur:'montre'},
      {texte:'Je dois respecter la circulation routière afin d’éviter les accidents.', grand:{fort:'respecter'}, humeur:'bravo'}
    ],
    visuel:T('la circulation routière')},
  technique:'Avant de traverser : je m’arrête, je regarde à gauche, à droite, encore à gauche, et je traverse tout droit.',
  gen: fabrique([
    {q:'Qu’est-ce que la circulation routière ?', r:'le déplacement réglementé sur la voie',
     f:['la construction des routes','le nombre de voitures du pays'],
     ind:'Il y a des règles à suivre.', exp:'La circulation routière est le déplacement réglementé des véhicules et des piétons sur la voie.'},
    {q:'Pourquoi faut-il respecter la circulation routière ?', r:'pour éviter les accidents',
     f:['pour aller plus vite','pour faire plaisir à la police'],
     ind:'C’est une question de vie.', exp:'Je dois respecter la circulation routière afin d’éviter les accidents.'},
    {q:'Cite trois sortes de véhicules.', r:'automobiles, deux-roues, poids lourds',
     f:['piétons, cyclistes, passagers','feux, panneaux, passages'],
     ind:'Ce qui roule avec un moteur ou des pédales.', exp:'Les véhicules : automobiles, deux-roues, poids lourds.'},
    {q:'Celui qui marche sur la voie s’appelle…', r:'un piéton', f:['un conducteur','un passager'],
     ind:'Il se déplace à pied.', exp:'Celui qui marche sur la voie est un piéton.'}
  ])},

/* ========================================================================
   GÉOGRAPHIE
   ======================================================================== */
'la-terre':{dom:'geographie', nom:'La Terre',
  lecon:{titre:'Ronde, avec deux pôles et un équateur',
    lignes:["La Terre est ronde. Elle a 2 pôles : le pôle nord et le pôle sud.",
            "L'équateur partage la Terre en deux hémisphères : nord et sud.",
            "Elle tourne sur elle-même en 24 heures, et autour du soleil en 365 jours."],
    demo:[
      {texte:'La Terre est ronde.', grand:{fort:'🌍'}},
      {texte:'Elle a deux pôles : le pôle nord et le pôle sud.', piles:[{nom:'nord',e:'🧭',n:1},{nom:'sud',e:'🧭',n:1}], humeur:'explique'},
      {texte:'Des lignes imaginaires la traversent : les latitudes et les longitudes, les méridiens et les parallèles.', grand:{fort:'lignes imaginaires'}, humeur:'montre'},
      {texte:'L’équateur la partage en deux hémisphères : nord et sud.', assemble:{a:'hémisphère nord',b:'équateur',mot:'hémisphère sud'}, humeur:'explique'},
      {texte:'Elle tourne sur elle-même en vingt-quatre heures : c’est le jour et la nuit.', grand:{fort:'24 h'}, humeur:'montre'},
      {texte:'Et autour du soleil en trois cent soixante-cinq jours : c’est l’année.', grand:{fort:'365 jours'}, humeur:'bravo'}
    ],
    visuel:T('🌍')},
  technique:'Sépare les deux mouvements : sur elle-même, c’est la journée ; autour du soleil, c’est l’année.',
  gen: fabrique([
    {q:'Quelle est la forme de la Terre ?', r:'elle est ronde', f:['elle est plate','elle est carrée'],
     ind:'Comme une balle.', exp:'La Terre est ronde.'},
    {q:'Combien la Terre a-t-elle de pôles ?', r:'2 pôles', f:['1 pôle','4 pôles'],
     ind:'Un en haut, un en bas.', exp:'La Terre a deux pôles : le pôle nord et le pôle sud.'},
    {q:'Comment s’appellent les deux pôles ?', r:'le pôle nord et le pôle sud', f:['le pôle est et le pôle ouest','le pôle chaud et le pôle froid'],
     ind:'Comme les points cardinaux du haut et du bas.', exp:'Le pôle nord et le pôle sud.'},
    {q:'Qu’est-ce qui partage la Terre en deux hémisphères ?', r:'l’équateur', f:['le méridien','le pôle nord'],
     ind:'Une ligne qui fait le tour au milieu.', exp:'L’équateur partage la Terre en deux hémisphères : nord et sud.'},
    {q:'En combien de temps la Terre tourne-t-elle sur elle-même ?', r:'en 24 heures', f:['en 365 jours','en 12 heures'],
     ind:'C’est la durée d’un jour.', exp:'La Terre tourne sur elle-même en 24 heures.'},
    {q:'En combien de temps la Terre tourne-t-elle autour du soleil ?', r:'en 365 jours', f:['en 24 heures','en 30 jours'],
     ind:'C’est la durée d’une année.', exp:'La Terre tourne autour du soleil en 365 jours.'},
    {q:'Dans quel hémisphère se trouve le Burkina Faso ?', r:'l’hémisphère nord', f:['l’hémisphère sud','sur l’équateur'],
     ind:'Au-dessus de l’équateur.', exp:'Le Burkina Faso est situé dans l’hémisphère nord.'},
    {q:'Les lignes imaginaires qui traversent la Terre s’appellent…', r:'les méridiens et les parallèles',
     f:['les frontières et les routes','les fleuves et les montagnes'],
     ind:'On ne les voit pas, on les dessine sur les cartes.', exp:'Ce sont les méridiens et les parallèles, les latitudes et les longitudes.'}
  ])},

'burkina-voisins':{dom:'geographie', nom:'Le Burkina et ses voisins',
  lecon:{titre:'Six pays autour',
    lignes:["Le Burkina Faso est un pays sans accès à la mer, au cœur de l'Afrique de l'Ouest.",
            "Au nord et à l'ouest : le Mali. À l'est : le Niger.",
            "Au sud : le Bénin, le Togo, le Ghana et la Côte d'Ivoire."],
    demo:[
      {texte:'Le Burkina Faso n’a pas d’accès à la mer.', grand:{fort:'🇧🇫'}},
      {texte:'Au nord et à l’ouest, il touche le Mali.', grand:{avant:'nord · ouest → ',fort:'Mali'}, humeur:'explique'},
      {texte:'À l’est, il touche le Niger.', grand:{avant:'est → ',fort:'Niger'}, humeur:'montre'},
      {texte:'Au sud, il touche quatre pays : le Bénin, le Togo, le Ghana et la Côte d’Ivoire.', piles:[{nom:'au sud',e:'🧭',n:4}], humeur:'explique'},
      {texte:'Cela fait six voisins en tout.', grand:{fort:'6 voisins'}, humeur:'bravo'}
    ],
    visuel:T('Mali · Niger · Bénin · Togo · Ghana · Côte d’Ivoire')},
  technique:'Pars du nord et tourne dans le sens des aiguilles d’une montre : Mali, Niger, Bénin, Togo, Ghana, Côte d’Ivoire.',
  gen: fabrique([
    {q:'Combien le Burkina Faso a-t-il de pays voisins ?', r:'6 pays', f:['4 pays','8 pays'],
     ind:'Un au nord-ouest, un à l’est, quatre au sud.', exp:'Le Burkina Faso a six voisins.'},
    {q:'Quel pays se trouve au nord et à l’ouest du Burkina ?', r:'le Mali', f:['le Niger','le Ghana'],
     ind:'Sa capitale est Bamako.', exp:'Au nord et à l’ouest : le Mali.'},
    {q:'Quel pays se trouve à l’est du Burkina ?', r:'le Niger', f:['le Mali','le Togo'],
     ind:'Sa capitale est Niamey.', exp:'À l’est : le Niger.'},
    {q:'Cite deux pays au sud du Burkina.', r:'le Ghana et la Côte d’Ivoire', f:['le Mali et le Niger','le Sénégal et la Guinée'],
     ind:'Ils donnent sur la mer.', exp:'Au sud : le Bénin, le Togo, le Ghana et la Côte d’Ivoire.'},
    {q:'Le Burkina Faso a-t-il un accès à la mer ?', r:'non', f:['oui'],
     ind:'Regarde la carte : il est entouré de terres.', exp:'Non : le Burkina Faso n’a pas d’accès à la mer.'},
    {q:'Le Bénin et le Togo se trouvent…', r:'au sud', f:['au nord','à l’ouest'],
     ind:'Vers la mer.', exp:'Le Bénin et le Togo sont au sud du Burkina Faso.'}
  ])},

'capitales':{dom:'geographie', nom:'Les capitales des pays voisins',
  lecon:{titre:'Chaque pays, sa capitale',
    lignes:["Burkina Faso : Ouagadougou. Mali : Bamako. Niger : Niamey.",
            "Ghana : Accra. Togo : Lomé. Bénin : Porto-Novo.",
            "Côte d'Ivoire : Yamoussoukro."],
    demo:[
      {texte:'La capitale du Burkina Faso est Ouagadougou.', assemble:{a:'Burkina Faso',b:'→',mot:'Ouagadougou'}},
      {texte:'La capitale du Mali est Bamako. Celle du Niger, Niamey.', assemble:{a:'Mali',b:'→',mot:'Bamako'}, humeur:'explique'},
      {texte:'La capitale du Ghana est Accra. Celle du Togo, Lomé.', assemble:{a:'Ghana',b:'→',mot:'Accra'}, humeur:'montre'},
      {texte:'La capitale du Bénin est Porto-Novo.', assemble:{a:'Bénin',b:'→',mot:'Porto-Novo'}, humeur:'explique'},
      {texte:'Et celle de la Côte d’Ivoire est Yamoussoukro.', assemble:{a:'Côte d’Ivoire',b:'→',mot:'Yamoussoukro'}, humeur:'bravo'}
    ],
    visuel:T('pays → capitale')},
  technique:'Apprends-les deux par deux, en commençant par les voisins que tu connais déjà.',
  gen: fabrique([
    {q:'Quelle est la capitale du Burkina Faso ?', r:'Ouagadougou', f:['Bobo-Dioulasso','Bamako'],
     ind:'C’est la ville où tu es.', exp:'La capitale du Burkina Faso est Ouagadougou.'},
    {q:'Quelle est la capitale du Mali ?', r:'Bamako', f:['Niamey','Accra'],
     ind:'Elle commence par B.', exp:'La capitale du Mali est Bamako.'},
    {q:'Quelle est la capitale du Niger ?', r:'Niamey', f:['Bamako','Lomé'],
     ind:'Elle commence comme le pays.', exp:'La capitale du Niger est Niamey.'},
    {q:'Quelle est la capitale du Ghana ?', r:'Accra', f:['Lomé','Porto-Novo'],
     ind:'Elle commence par A.', exp:'La capitale du Ghana est Accra.'},
    {q:'Quelle est la capitale du Togo ?', r:'Lomé', f:['Accra','Cotonou'],
     ind:'Un nom court, de deux syllabes.', exp:'La capitale du Togo est Lomé.'},
    {q:'Quelle est la capitale du Bénin ?', r:'Porto-Novo', f:['Lomé','Yamoussoukro'],
     ind:'Un nom en deux morceaux.', exp:'La capitale du Bénin est Porto-Novo.'},
    {q:'Quelle est la capitale de la Côte d’Ivoire ?', r:'Yamoussoukro', f:['Abidjan','Accra'],
     ind:'Ce n’est pas la plus grande ville.', exp:'La capitale de la Côte d’Ivoire est Yamoussoukro.'},
    {q:'Bamako est la capitale de quel pays ?', r:'le Mali', f:['le Niger','le Ghana'],
     ind:'Le voisin du nord-ouest.', exp:'Bamako est la capitale du Mali.'},
    {q:'Niamey est la capitale de quel pays ?', r:'le Niger', f:['le Mali','le Bénin'],
     ind:'Le voisin de l’est.', exp:'Niamey est la capitale du Niger.'}
  ])},

'zones-climatiques':{dom:'geographie', nom:'Les zones climatiques du Burkina',
  lecon:{titre:'Trois bandes, du nord au sud',
    lignes:["Le Burkina Faso compte trois zones climatiques.",
            "Au nord, la zone sahélienne : la plus sèche, il pleut peu.",
            "Au centre, la zone soudanienne. Au sud, la zone soudano-guinéenne, la plus arrosée."],
    demo:[
      {texte:'Le Burkina Faso compte trois zones climatiques.', grand:{fort:'3 zones'}},
      {texte:'Au nord, la zone sahélienne. C’est la plus sèche : il y pleut peu.', grand:{avant:'nord → ',fort:'sahélienne'}, humeur:'explique'},
      {texte:'Au centre, la zone soudanienne.', grand:{avant:'centre → ',fort:'soudanienne'}, humeur:'montre'},
      {texte:'Au sud, la zone soudano-guinéenne. C’est la plus arrosée : il y pleut le plus.', grand:{avant:'sud → ',fort:'soudano-guinéenne'}, humeur:'explique'},
      {texte:'Plus on descend vers le sud, plus il pleut.', grand:{fort:'🌧️ ↓'}, humeur:'bravo'}
    ],
    visuel:T('sahélienne · soudanienne · soudano-guinéenne')},
  technique:'Descends du nord vers le sud et la pluie augmente. Sahélienne en haut, soudano-guinéenne en bas.',
  gen: fabrique([
    {q:'Combien y a-t-il de zones climatiques au Burkina Faso ?', r:'3 zones', f:['2 zones','4 zones'],
     ind:'Une au nord, une au centre, une au sud.', exp:'Le Burkina Faso compte trois zones climatiques.'},
    {q:'Quelle zone se trouve au nord ?', r:'la zone sahélienne', f:['la zone soudanienne','la zone soudano-guinéenne'],
     ind:'Le mot ressemble à Sahara.', exp:'Au nord : la zone sahélienne.'},
    {q:'Quelle zone se trouve au sud ?', r:'la zone soudano-guinéenne', f:['la zone sahélienne','la zone soudanienne'],
     ind:'Le nom contient « guinéenne », vers la Guinée.', exp:'Au sud : la zone soudano-guinéenne.'},
    {q:'Quelle est la zone la plus sèche ?', r:'la zone sahélienne', f:['la zone soudanienne','la zone soudano-guinéenne'],
     ind:'Celle du nord, près du désert.', exp:'La zone sahélienne est la plus sèche : il y pleut peu.'},
    {q:'Quelle est la zone la plus arrosée ?', r:'la zone soudano-guinéenne', f:['la zone sahélienne','la zone soudanienne'],
     ind:'Celle du sud.', exp:'La zone soudano-guinéenne est la plus arrosée.'},
    {q:'Quelle zone se trouve au centre ?', r:'la zone soudanienne', f:['la zone sahélienne','la zone soudano-guinéenne'],
     ind:'Entre les deux autres.', exp:'Au centre : la zone soudanienne.'},
    {q:'Quand on descend du nord vers le sud, la pluie…', r:'augmente', f:['diminue','ne change pas'],
     ind:'Le sud est plus vert.', exp:'Plus on descend vers le sud, plus il pleut.'}
  ])},

/* ========================================================================
   CALCUL
   ======================================================================== */
'addition-soustraction':{dom:'calcul', nom:'Addition et soustraction',
  lecon:{titre:'Mettre ensemble, ou enlever',
    lignes:["Additionner, c'est mettre ensemble, regrouper. Le résultat est le total, la somme.",
            "Soustraire, c'est enlever, retrancher. Le résultat est le reste, la différence.",
            "Pour poser l'opération : les unités sous les unités, les dizaines sous les dizaines."],
    demo:[
      {texte:'Additionner, c’est mettre ensemble, regrouper.', assemble:{a:'26',b:'+ 13',mot:'39'}},
      {texte:'Le résultat s’appelle le total, ou la somme.', grand:{fort:'la somme'}, humeur:'explique'},
      {texte:'Soustraire, c’est enlever, retrancher.', assemble:{a:'39',b:'− 13',mot:'26'}, humeur:'montre'},
      {texte:'Le résultat s’appelle le reste, ou la différence.', grand:{fort:'la différence'}, humeur:'explique'},
      {texte:'Pour poser l’opération : les unités sous les unités, les dizaines sous les dizaines, les centaines sous les centaines.', grand:{fort:'aligner'}, humeur:'bravo'}
    ],
    visuel:C('26 + 13 = 39')},
  technique:'Écris les nombres l’un sous l’autre en alignant la colonne de droite. Puis calcule colonne par colonne, en partant de la droite.',
  gen: function(o){
    const facile = !!(o&&o.facile);
    const t = rnd(1,4);
    if(t===1){
      return construireQ({q:'Comment s’appelle le résultat d’une addition ?', r:'la somme', f:['la différence','le reste'],
        ind:'On met ensemble, donc on obtient un total.', exp:'Le résultat d’une addition est le total, la somme.'}, facile);
    }
    if(t===2){
      return construireQ({q:'Comment s’appelle le résultat d’une soustraction ?', r:'la différence', f:['la somme','le total'],
        ind:'On enlève, donc il reste quelque chose.', exp:'Le résultat d’une soustraction est le reste, la différence.'}, facile);
    }
    if(t===3){
      const a=rnd(facile?12:120, facile?89:899), b=rnd(facile?11:110, facile?89:899);
      const s=a+b;
      return {consigne:'Calcule : '+a+' + '+b, voix:'Calcule '+a+' plus '+b,
        visuel:C(a+' + '+b), type:'nombre', reponse:s,
        choix:mel([s, s+10, s-1, s+100].slice(0, facile?2:3)).map(function(v){return {t:String(v), v:v};}),
        technique:'Pose les unités sous les unités, les dizaines sous les dizaines, et commence par la droite.',
        indice:'Additionne d’abord les unités, puis les dizaines.',
        explication:a+' + '+b+' = '+s+'.'};
    }
    const a=rnd(facile?40:300, facile?99:999), b=rnd(facile?10:110, a-1);
    const d=a-b;
    return {consigne:'Calcule : '+a+' − '+b, voix:'Calcule '+a+' moins '+b,
      visuel:C(a+' − '+b), type:'nombre', reponse:d,
      choix:mel([d, d+10, d-1, d+100].slice(0, facile?2:3)).map(function(v){return {t:String(v), v:v};}),
      technique:'Pose les unités sous les unités. Si le chiffre du haut est trop petit, tu empruntes une dizaine.',
      indice:'Enlève d’abord les unités, puis les dizaines.',
      explication:a+' − '+b+' = '+d+'.'};
  }},

'metrique-longueur':{dom:'calcul', nom:'Les mesures de longueur',
  lecon:{titre:'Du kilomètre au millimètre',
    lignes:["L'unité principale de longueur est le mètre.",
            "Les unités : km, hm, dam, m, dm, cm, mm. Chacune vaut 10 fois la suivante.",
            "1 km = 1000 m ; 1 m = 100 cm ; 1 m = 1000 mm."],
    demo:[
      {texte:'L’unité principale de longueur est le mètre.', grand:{fort:'le mètre'}},
      {texte:'À gauche du mètre, les grandes unités : kilomètre, hectomètre, décamètre.', grand:{fort:'km · hm · dam'}, humeur:'explique'},
      {texte:'À droite, les petites : décimètre, centimètre, millimètre.', grand:{fort:'dm · cm · mm'}, humeur:'montre'},
      {texte:'Chaque case vaut dix fois la suivante. On avance d’un rang, on multiplie par dix.', grand:{fort:'×10'}, humeur:'explique'},
      {texte:'Un kilomètre fait mille mètres. Un mètre fait cent centimètres.', grand:{fort:'1 km = 1000 m'}, humeur:'bravo'}
    ],
    visuel:T('km hm dam m dm cm mm')},
  technique:'Écris le tableau km, hm, dam, m, dm, cm, mm. Compte les cases entre l’unité de départ et celle d’arrivée : autant de zéros à ajouter.',
  gen: function(o){
    const facile = !!(o&&o.facile);
    const t = rnd(1,5);
    if(t===1) return construireQ({q:'Quelle est l’unité principale de longueur ?', r:'le mètre', f:['le kilomètre','le centimètre'],
      ind:'C’est celle du milieu du tableau.', exp:'L’unité principale de mesure de longueur est le mètre.'}, facile);
    if(t===2) return construireQ({q:'Combien de mètres dans 1 kilomètre ?', r:'1000 m', f:['100 m','10 m'],
      ind:'Kilo veut dire mille.', exp:'1 km = 1000 m.', vis:T('1 km = ? m')}, facile);
    if(t===3) return construireQ({q:'Combien de centimètres dans 1 mètre ?', r:'100 cm', f:['10 cm','1000 cm'],
      ind:'Centi veut dire centième.', exp:'1 m = 100 cm.', vis:T('1 m = ? cm')}, facile);
    if(t===4){
      const k=rnd(2,9), m=k*1000;
      return {consigne:'Convertis : '+k+' km = ? m', voix:'Convertis '+k+' kilomètres en mètres',
        visuel:T(k+' km = ? m'), type:'nombre', reponse:m,
        choix:mel([m, m/10, m*10].slice(0, facile?2:3)).map(function(v){return {t:String(v)+' m', v:v};}),
        technique:'Du kilomètre au mètre il y a trois cases : on ajoute trois zéros.',
        indice:'1 km = 1000 m, donc '+k+' km = '+k+' × 1000.',
        explication:k+' km = '+m+' m.'};
    }
    const c=rnd(2,9)*100, m2=c/100;
    return {consigne:'Convertis : '+c+' cm = ? m', voix:'Convertis '+c+' centimètres en mètres',
      visuel:T(c+' cm = ? m'), type:'nombre', reponse:m2,
      /* pas de décimale dans les fausses réponses : « 0.9 m » s'écrit avec un point,
         et un point décimal n'a rien à faire dans un cahier français. */
      choix:mel([m2, m2*10, m2*100].slice(0, facile?2:3)).map(function(v){return {t:String(v)+' m', v:v};}),
      technique:'Du centimètre au mètre il y a deux cases : on enlève deux zéros.',
      indice:'100 cm font 1 m.',
      explication:c+' cm = '+m2+' m.'};
  }},

'metrique-masse':{dom:'calcul', nom:'Les mesures de masse',
  lecon:{titre:'Le gramme et ses multiples',
    lignes:["Le gramme est l'unité principale de mesure de masse.",
            "Les multiples servent à mesurer les corps solides : le riz, le mil.",
            "1 kg = 1000 g ; 1 hg = 100 g ; 1 dag = 10 g."],
    demo:[
      {texte:'Le gramme est l’unité principale de mesure de masse.', grand:{fort:'le gramme'}},
      {texte:'Les multiples du gramme servent à peser les corps solides, comme le riz ou le mil.', grand:{fort:'🍚'}, humeur:'explique'},
      {texte:'Un décagramme vaut dix grammes.', grand:{fort:'1 dag = 10 g'}, humeur:'montre'},
      {texte:'Un hectogramme vaut cent grammes.', grand:{fort:'1 hg = 100 g'}, humeur:'montre'},
      {texte:'Et un kilogramme vaut mille grammes.', grand:{fort:'1 kg = 1000 g'}, humeur:'bravo'}
    ],
    visuel:T('kg hg dag g')},
  technique:'Les multiples se suivent de dix en dix, comme pour les longueurs : dag, hg, kg.',
  gen: function(o){
    const facile = !!(o&&o.facile);
    const t = rnd(1,4);
    if(t===1) return construireQ({q:'Quelle est l’unité principale de masse ?', r:'le gramme', f:['le kilogramme','le litre'],
      ind:'Les autres se construisent à partir d’elle.', exp:'Le gramme est l’unité principale de mesure de masse.'}, facile);
    if(t===2) return construireQ({q:'Combien de grammes dans 1 kilogramme ?', r:'1000 g', f:['100 g','10 g'],
      ind:'Kilo veut dire mille.', exp:'1 kg = 1000 g.', vis:T('1 kg = ? g')}, facile);
    if(t===3) return construireQ({q:'Combien de grammes dans 1 hectogramme ?', r:'100 g', f:['10 g','1000 g'],
      ind:'Hecto veut dire cent.', exp:'1 hg = 100 g.', vis:T('1 hg = ? g')}, facile);
    const k=rnd(2,9), g=k*1000;
    return {consigne:'Convertis : '+k+' kg = ? g', voix:'Convertis '+k+' kilogrammes en grammes',
      visuel:T(k+' kg = ? g'), type:'nombre', reponse:g,
      choix:mel([g, g/10, g*10].slice(0, facile?2:3)).map(function(v){return {t:String(v)+' g', v:v};}),
      technique:'Un kilogramme fait mille grammes : on ajoute trois zéros.',
      indice:'1 kg = 1000 g.', explication:k+' kg = '+g+' g.'};
  }},

'rectangle':{dom:'calcul', nom:'Le rectangle',
  lecon:{titre:'Quatre angles droits',
    lignes:["Le rectangle est un quadrilatère dont les 4 angles sont droits.",
            "Ses côtés sont égaux deux à deux et parallèles.",
            "Le plus grand côté s'appelle la longueur (L), le plus petit la largeur (l)."],
    demo:[
      {texte:'Le rectangle est un quadrilatère : il a quatre côtés.', grand:{fort:'4 côtés'}},
      {texte:'Ses quatre angles sont droits.', grand:{fort:'4 angles droits'}, humeur:'explique'},
      {texte:'Ses côtés sont égaux deux à deux et parallèles.', piles:[{nom:'longueur',e:'▬',n:2},{nom:'largeur',e:'▮',n:2}], humeur:'montre'},
      {texte:'Le plus grand côté s’appelle la longueur, on l’écrit grand L.', grand:{fort:'L'}, humeur:'explique'},
      {texte:'Le plus petit côté s’appelle la largeur, on l’écrit petit l.', grand:{fort:'l'}, humeur:'montre'},
      {texte:'Les droites qui joignent les sommets opposés sont les diagonales.', grand:{fort:'diagonales'}, humeur:'bravo'}
    ],
    visuel:T('L = 6 cm · l = 3 cm')},
  technique:'Le périmètre, c’est le tour : on additionne les quatre côtés, donc deux fois la longueur plus deux fois la largeur.',
  gen: function(o){
    const facile = !!(o&&o.facile);
    const t = rnd(1,4);
    if(t===1) return construireQ({q:'Combien le rectangle a-t-il d’angles droits ?', r:'4 angles droits', f:['2 angles droits','3 angles droits'],
      ind:'Tous ses coins.', exp:'Le rectangle est un quadrilatère dont les 4 angles sont droits.'}, facile);
    if(t===2) return construireQ({q:'Comment s’appelle le plus grand côté du rectangle ?', r:'la longueur', f:['la largeur','la diagonale'],
      ind:'On l’écrit avec un grand L.', exp:'Le plus grand côté s’appelle la longueur (L).'}, facile);
    if(t===3) return construireQ({q:'Comment s’appellent les droites qui joignent les sommets opposés ?', r:'les diagonales',
      f:['les médianes','les parallèles'],
      ind:'Elles se croisent au milieu.', exp:'Les droites qui joignent les sommets opposés sont les diagonales.'}, facile);
    const L=rnd(facile?4:6, facile?9:19), l=rnd(2, L-1);
    const p=2*(L+l);
    return {consigne:'Un rectangle mesure '+L+' cm de longueur et '+l+' cm de largeur. Quel est son périmètre ?',
      voix:'Un rectangle mesure '+L+' centimètres de longueur et '+l+' centimètres de largeur. Quel est son périmètre ?',
      visuel:C('L = '+L+' cm   l = '+l+' cm'), type:'nombre', reponse:p,
      choix:mel([p, L+l, L*l, p+2].slice(0, facile?2:3)).map(function(v){return {t:String(v)+' cm', v:v};}),
      technique:'Le périmètre d’un rectangle, c’est deux fois la longueur plus deux fois la largeur.',
      indice:'Fais le tour : '+L+' + '+l+' + '+L+' + '+l+'.',
      explication:'Périmètre = 2 × ('+L+' + '+l+') = '+p+' cm.'};
  }}

};

const PROG={ cm1:{
  histoire:['sources-histoire','peuplement','royaumes-mossi','moogho-naaba','haute-volta'],
  civique:['bien-commun','circulation'],
  geographie:['la-terre','burkina-voisins','capitales','zones-climatiques'],
  calcul:['addition-soustraction','metrique-longueur','metrique-masse','rectangle']
} };
return {SAVOIRS:SAVOIRS, PROG:PROG};
}

window.CONTENU = function(O){
  const base = precedent ? precedent(O) : {SAVOIRS:{}, PROG:{}};
  const ajout = construire(O);
  Object.keys(ajout.SAVOIRS).forEach(function(k){ base.SAVOIRS[k] = ajout.SAVOIRS[k]; });
  base.PROG = base.PROG || {};
  base.PROG.cm1 = Object.assign(base.PROG.cm1 || {}, ajout.PROG.cm1);
  return base;
};
})();
