/* ============================================================
   Le français de CM1, tiré du cahier (octobre – décembre 2026).

   Morale, vocabulaire, grammaire, conjugaison, orthographe, rédaction.
   Les mots de vocabulaire sont ceux du cahier, avec ses exemples à lui.

   Ce fichier NE REMPLACE PAS contenu-sciences.js : il se greffe dessus.
   Chargé après lui, il enveloppe window.CONTENU et ajoute ses savoirs.
   Le moteur n'en sait rien et n'a pas bougé d'une ligne.
   ============================================================ */
(function(){
"use strict";
const precedent = window.CONTENU;

function construire(O){
const pick=O.pick, mel=O.mel;

/* La même fabrique que pour les sciences : un savoir n'est qu'une liste
   de questions. Une question peut porter une `suite` — le deuxième temps. */
function construireQ(b, facile){
  const faux = mel(b.f.slice()).slice(0, facile ? 1 : 2);
  const choix = mel([b.r].concat(faux)).map(function(v){ return {t:v, v:v}; });
  const q = {
    consigne:b.q, voix:b.voix||b.q, visuel:b.vis||null, type:'mot',
    reponse:b.r, choix:choix, technique:b.tech||null, indice:b.ind, explication:b.exp
  };
  if(b.suite) q.suite = construireQ(b.suite, facile);
  return q;
}
function fabrique(banque){
  return function(o){ return construireQ(pick(banque), !!(o&&o.facile)); };
}
const T = v => ({t:'texte', v:v});
const P = v => ({t:'phrase', v:v});

const SAVOIRS={

/* ======================= MORALE ======================= */
'tolerance':{dom:'morale', nom:'La tolérance',
  lecon:{titre:'Accepter l’autre malgré ses défauts',
    lignes:["La tolérance, c'est accepter de vivre avec l'autre malgré ses défauts.",
            "Je dois toujours être tolérant pour me faire accepter et aimer de l'autre.",
            "Personne n'est parfait : celui qui ne supporte aucun défaut finit tout seul."],
    demo:[
      {texte:'La tolérance, c’est accepter de vivre avec l’autre malgré ses défauts.', grand:{fort:'tolérer'}},
      {texte:'Ton camarade est lent. Tu l’attends au lieu de te moquer : voilà de la tolérance.', grand:{fort:'🤝'}, humeur:'explique'},
      {texte:'Je dois toujours être tolérant, pour me faire accepter et aimer de l’autre.', grand:{avant:'tolérant → ',fort:'accepté'}, humeur:'montre'},
      {texte:'Personne n’est parfait. Celui qui ne supporte aucun défaut finit tout seul.', grand:{fort:'🙍'}, humeur:'bravo'}
    ],
    visuel:T('la tolérance')},
  technique:'Avant de juger quelqu’un, demande-toi si toi-même tu n’as aucun défaut. La réponse te dit comment te conduire.',
  gen: fabrique([
    {q:'Qu’est-ce que la tolérance ?', r:'accepter de vivre avec l’autre malgré ses défauts',
     f:['faire tout ce que les autres demandent','ne jamais dire ce qu’on pense'],
     ind:'Le mot veut dire supporter, accepter.', exp:'La tolérance, c’est accepter de vivre avec l’autre malgré ses défauts.'},
    {q:'Pourquoi dois-je être tolérant ?', r:'pour me faire accepter et aimer de l’autre',
     f:['pour avoir de meilleures notes','pour commander les autres'],
     ind:'Ce que je donne, je le reçois.', exp:'Je dois toujours être tolérant pour me faire accepter et aimer de l’autre.'},
    {q:'Ton voisin de table écrit très lentement. Que fais-tu ?', r:'je l’attends sans me moquer',
     f:['je me moque de lui','je préviens le maître pour qu’il le punisse'],
     ind:'La lenteur est un défaut, pas une faute.', exp:'On accepte l’autre avec ses défauts : c’est cela, la tolérance.'},
    {q:'Un camarade n’a pas la même religion que toi. Comment te conduis-tu ?', r:'je le respecte comme il est',
     f:['je l’évite','j’essaie de le faire changer'],
     ind:'Accepter l’autre, c’est l’accepter différent.', exp:'La tolérance, c’est accepter l’autre tel qu’il est.'},
    {q:'Celui qui ne supporte aucun défaut chez les autres…', r:'finit tout seul',
     f:['devient le plus aimé','a toujours raison'],
     ind:'Personne n’est parfait.', exp:'Personne n’est parfait : qui ne supporte aucun défaut finit sans ami.'}
  ])},

'modestie':{dom:'morale', nom:'La modestie',
  lecon:{titre:'Vivre simplement avec les autres',
    lignes:["La modestie, c'est vivre de manière très simple avec les autres.",
            "L'homme modeste est aimé de tous.",
            "Je dois toujours être modeste au milieu des autres."],
    demo:[
      {texte:'La modestie, c’est vivre de manière très simple avec les autres.', grand:{fort:'modeste'}},
      {texte:'Tu es premier de la classe. Tu ne le cries pas partout : tu restes simple.', grand:{fort:'🥇 🤫'}, humeur:'explique'},
      {texte:'L’homme modeste est aimé de tous.', grand:{avant:'modeste → ',fort:'aimé de tous'}, humeur:'montre'},
      {texte:'Je dois toujours être modeste au milieu des autres.', grand:{fort:'🙂'}, humeur:'bravo'}
    ],
    visuel:T('la modestie')},
  technique:'Demande-toi si ce que tu dis sert à informer, ou seulement à te faire admirer. Si c’est la deuxième, tais-toi.',
  gen: fabrique([
    {q:'Qu’est-ce que la modestie ?', r:'vivre de manière très simple avec les autres',
     f:['se taire tout le temps','cacher ce qu’on sait faire'],
     ind:'C’est une manière de se conduire, pas un secret.', exp:'La modestie, c’est vivre de manière très simple avec les autres.'},
    {q:'Comment est l’homme modeste ?', r:'il est aimé de tous', f:['il est craint de tous','il est oublié de tous'],
     ind:'On aime ceux qui ne se vantent pas.', exp:'L’homme modeste est aimé de tous.'},
    {q:'Tu as eu la meilleure note. Que fais-tu ?', r:'je reste simple et je n’humilie personne',
     f:['je le répète à toute la classe','je me moque des derniers'],
     ind:'Une bonne note se montre au cahier, pas à la bouche.', exp:'Être modeste, c’est réussir sans écraser les autres.'},
    {q:'Le contraire de la modestie, c’est…', r:'la vantardise', f:['la tolérance','la simplicité'],
     ind:'C’est celui qui se vante tout le temps.', exp:'Le contraire de la modestie, c’est la vantardise, l’orgueil.'}
  ])},

/* ======================= VOCABULAIRE ======================= */
'sens-mots':{dom:'vocabulaire', nom:'Le sens des mots',
  lecon:{titre:'Les mots du cahier',
    lignes:["Une multitude d'enfants, c'est un grand nombre d'enfants.",
            "Interpeller ses camarades, c'est les appeler.",
            "Les retrouvailles, c'est le moment où l'on se retrouve après une séparation."],
    demo:[
      {texte:'Une multitude d’enfants, c’est un grand nombre d’enfants.', grand:{fort:'multitude'}},
      {texte:'Exemple : au mariage de mon frère, il y avait une multitude de personnes.', grand:{fort:'👨‍👩‍👧‍👦'}, humeur:'explique'},
      {texte:'Interpeller ses camarades, c’est les appeler.', grand:{avant:'interpeller = ',fort:'appeler'}, humeur:'montre'},
      {texte:'Les retrouvailles : après les vacances, les élèves se retrouvent à l’école.', grand:{fort:'retrouvailles'}, humeur:'explique'},
      {texte:'Une prouesse, c’est un grand courage. Être à bout de souffle, c’est être très fatigué.', grand:{fort:'prouesse'}, humeur:'bravo'}
    ],
    visuel:T('multitude · interpeller · retrouvailles')},
  technique:'Remplace le mot difficile par celui que tu proposes, et relis la phrase. Si elle garde son sens, c’est le bon.',
  gen: fabrique([
    {q:'« Une multitude d’enfants » veut dire…', r:'un grand nombre d’enfants', f:['deux ou trois enfants','des enfants turbulents'],
     ind:'Pense à une foule.', exp:'Une multitude d’enfants, c’est un grand nombre d’enfants.',
     vis:P('Au mariage de mon frère, il y avait une multitude de personnes.')},
    {q:'« Les anciens interpellent leurs camarades » veut dire…', r:'ils les appellent', f:['ils les bousculent','ils les écoutent'],
     ind:'On interpelle quelqu’un avec la voix.', exp:'Interpeller ses camarades, c’est les appeler.',
     vis:P('À la rentrée, le directeur interpelle les parents.')},
    {q:'« Les retrouvailles », c’est…', r:'le moment où l’on se retrouve', f:['le moment où l’on se sépare','un objet perdu'],
     ind:'Le mot contient « retrouver ».', exp:'Après les vacances, les élèves se retrouvent à l’école : ce sont les retrouvailles.'},
    {q:'« Les souvenirs de vacances », ce sont…', r:'ce qu’on se rappelle des vacances', f:['les cadeaux des vacances','les devoirs de vacances'],
     ind:'Le mot contient « se souvenir ».', exp:'Les élèves se racontent ce qu’ils ont fait pendant les vacances.'},
    {q:'« Une prouesse », c’est…', r:'un grand courage', f:['une grande peur','une grande paresse'],
     ind:'On parle d’un exploit.', exp:'Une prouesse, c’est un grand courage. Exemple : les pompiers ont fait une prouesse.'},
    {q:'« Être à bout de souffle », c’est…', r:'être très fatigué', f:['être très en colère','être très pressé'],
     ind:'Après une longue course, on respire fort.', exp:'Être à bout de souffle, c’est être très fatigué, épuisé.',
     vis:P('Les coureurs sont à bout de souffle après un long parcours.')},
    {q:'« Reprendre haleine », c’est…', r:'bien respirer, reprendre son souffle', f:['recommencer à courir','se mettre en colère'],
     ind:'On s’arrête pour respirer.', exp:'Reprendre haleine, c’est bien respirer, reprendre du souffle.'},
    {q:'« Risquer sa vie », c’est…', r:'mettre sa vie en danger', f:['sauver une vie','perdre son chemin'],
     ind:'Le danger est sur soi.', exp:'Risquer sa vie, c’est mettre sa vie en danger.',
     vis:P('Maman risque sa vie en nous mettant au monde.')},
    {q:'« Ma ville natale », c’est…', r:'la ville où je suis né', f:['la ville où j’habite','la ville où je travaille'],
     ind:'Le mot contient « naître ».', exp:'Natal : qui a rapport au lieu de naissance. Ouagadougou est ma ville natale.'},
    {q:'« Un autochtone », c’est…', r:'le premier habitant d’un village ou d’un pays', f:['un voyageur de passage','un commerçant étranger'],
     ind:'Il était là avant tout le monde.', exp:'Un autochtone, c’est le premier habitant d’un village ou d’un pays.'},
    {q:'« Les convives », ce sont…', r:'les invités', f:['les cuisiniers','les voisins'],
     ind:'Ce sont ceux qu’on a invités à manger.', exp:'Les convives, ce sont les invités.',
     vis:P('Il y a beaucoup de convives à mon baptême.')},
    {q:'« Les femmes s’assemblent » veut dire…', r:'elles se réunissent', f:['elles se disputent','elles se séparent'],
     ind:'Le mot contient « ensemble ».', exp:'S’assembler, c’est se réunir, se rassembler.'}
  ])},

'racine-suffixe':{dom:'vocabulaire', nom:'La racine et le suffixe',
  lecon:{titre:'Racine + suffixe = un dérivé',
    lignes:["Tous les mots formés d'une racine et d'un suffixe sont des dérivés.",
            "Exemple : retrouvaille — racine « retrouv- », suffixe « -aille ».",
            "Retrouvaille est dérivé de retrouver."],
    demo:[
      {texte:'Dans un mot, la racine est la partie qui porte le sens.', assemble:{a:'retrouv',b:'aille',mot:'retrouvaille'}},
      {texte:'Ce qu’on ajoute à la fin s’appelle le suffixe.', grand:{avant:'retrouv',fort:'aille'}, humeur:'montre'},
      {texte:'Tous les mots formés d’une racine et d’un suffixe sont des dérivés.', grand:{fort:'dérivé'}, humeur:'explique'},
      {texte:'Exemple : écolier est formé de la racine « écol- » et du suffixe « -ier ».', assemble:{a:'écol',b:'ier',mot:'écolier'}, humeur:'bravo'}
    ],
    visuel:T('racine + suffixe')},
  technique:'Cherche d’abord le mot simple caché dedans : c’est la racine. Ce qui reste à la fin, c’est le suffixe.',
  gen: fabrique([
    {q:'Un mot formé d’une racine et d’un suffixe s’appelle…', r:'un dérivé', f:['un composé','un synonyme'],
     ind:'Il dérive d’un autre mot.', exp:'Tous les mots formés d’une racine et d’un suffixe sont des dérivés.'},
    {q:'Dans « retrouvaille », quelle est la racine ?', r:'retrouv', f:['aille','re'],
     ind:'C’est la partie qui porte le sens.', exp:'Retrouvaille : racine « retrouv- », suffixe « -aille ».', vis:T('retrouvaille')},
    {q:'Dans « écolier », quel est le suffixe ?', r:'ier', f:['écol','é'],
     ind:'C’est ce qui vient après la racine.', exp:'Écolier est formé de la racine « écol- » et du suffixe « -ier ».', vis:T('écolier')},
    {q:'« Retrouvaille » est dérivé de quel mot ?', r:'retrouver', f:['trouver','rouler'],
     ind:'Enlève le suffixe et remets un verbe.', exp:'Retrouvaille est dérivé de retrouver.'},
    {q:'Trouve un mot de la même famille que « école ».', r:'écolier', f:['épicier','étoile'],
     ind:'Même racine, sens voisin.', exp:'École, écolier, scolaire : même famille.'},
    {q:'Trouve un dérivé de « matin ».', r:'matinée', f:['matelas','maturité'],
     ind:'Même racine « matin », plus un suffixe.', exp:'Matinal, matinée : dérivés de matin.'},
    {q:'Trouve un mot de la même famille que « village ».', r:'villageois', f:['visage','vitrine'],
     ind:'Celui qui habite le village.', exp:'Village, villageois, villageoise : même famille.'},
    {q:'Trouve un mot de la même famille que « enfant ».', r:'enfantin', f:['enfin','enflure'],
     ind:'Ce qui convient à un enfant.', exp:'Enfant, enfantin, enfantement : même famille.'}
  ])},

'prefixe':{dom:'vocabulaire', nom:'Le préfixe et les mots composés',
  lecon:{titre:'Préfixe + racine = un composé',
    lignes:["Un préfixe est un groupe de lettres placé DEVANT une racine pour former d'autres mots.",
            "Les mots formés d'un préfixe placé devant une racine sont des composés.",
            "Exemple : revenir est composé de « re- » et de « venir »."],
    demo:[
      {texte:'Un préfixe est un groupe de lettres placé devant une racine.', assemble:{a:'re',b:'venir',mot:'revenir'}},
      {texte:'Les mots formés d’un préfixe placé devant une racine sont des composés.', grand:{fort:'composé'}, humeur:'explique'},
      {texte:'Dans « découper », « dé- » est le préfixe et « couper » la racine.', assemble:{a:'dé',b:'couper',mot:'découper'}, humeur:'montre'},
      {texte:'Attention : le préfixe est devant, le suffixe est derrière.', grand:{avant:'préfixe · ',fort:'RACINE',apres:' · suffixe'}, humeur:'bravo'}
    ],
    visuel:T('préfixe + racine')},
  technique:'Regarde où est la petite partie ajoutée. Devant, c’est un préfixe, et le mot est composé. Derrière, c’est un suffixe, et le mot est dérivé.',
  gen: fabrique([
    {q:'Où se place un préfixe ?', r:'devant la racine', f:['derrière la racine','au milieu du mot'],
     ind:'Pré- veut dire avant.', exp:'Un préfixe est un groupe de lettres placé devant une racine.'},
    {q:'Un mot formé d’un préfixe et d’une racine s’appelle…', r:'un composé', f:['un dérivé','un contraire'],
     ind:'Il est composé de deux morceaux.', exp:'Les mots formés d’un préfixe placé devant une racine sont des composés.'},
    {q:'Dans « découper », quel est le préfixe ?', r:'dé', f:['couper','er'],
     ind:'C’est ce qui est devant.', exp:'Dans découper, « dé- » est le préfixe et « couper » la racine.', vis:T('découper')},
    {q:'« Revenir » est composé de…', r:'re + venir', f:['reve + nir','r + evenir'],
     ind:'Coupe devant le verbe que tu connais.', exp:'Revenir est composé du préfixe « re- » et de la racine « venir ».'},
    {q:'Trouve un composé de « couper ».', r:'recouper', f:['coupure','coupable'],
     ind:'Attention : coupure est un dérivé, pas un composé.', exp:'Recouper, découper : préfixe devant la racine « couper ».'},
    {q:'« Coupure » est un…', r:'dérivé', f:['composé','préfixe'],
     ind:'L’ajout est derrière, pas devant.', exp:'Coupure = racine « coup- » + suffixe « -ure » : c’est un dérivé.'}
  ])},

'propre-figure':{dom:'vocabulaire', nom:'Sens propre et sens figuré',
  lecon:{titre:'Le vrai sens, et le sens imagé',
    lignes:["Un mot est au sens propre quand il a son sens vrai, juste.",
            "Un mot est au sens figuré quand il prend un nouveau sens, par comparaison ou ressemblance.",
            "Exemple : « le bon riz » est au sens propre ; « le bon matin » est au sens figuré."],
    demo:[
      {texte:'Un mot est au sens propre quand il a son sens vrai, juste.', grand:{fort:'le bon riz'}},
      {texte:'Là, « bon » parle vraiment du goût : c’est le sens propre.', grand:{fort:'🍚'}, humeur:'explique'},
      {texte:'Un mot est au sens figuré quand il prend un nouveau sens, par comparaison.', grand:{fort:'le bon matin'}, humeur:'montre'},
      {texte:'Un matin ne se goûte pas : « bon » est ici une image. C’est le sens figuré.', grand:{fort:'🌅'}, humeur:'bravo'}
    ],
    visuel:T('propre · figuré')},
  technique:'Demande-toi si la phrase peut être vraie pour de bon. Si oui, c’est le sens propre. Si c’est une image, c’est le sens figuré.',
  gen: fabrique([
    {q:'Un mot au sens propre, c’est un mot…', r:'qui a son sens vrai, juste', f:['qui a un sens imagé','qui n’a pas de sens'],
     ind:'Propre veut dire exact ici.', exp:'Un mot est au sens propre quand il a son sens vrai, juste.'},
    {q:'Un mot au sens figuré, c’est un mot…', r:'qui prend un nouveau sens par comparaison', f:['qui s’écrit autrement','qui vient d’une autre langue'],
     ind:'C’est une image.', exp:'Un mot est au sens figuré quand il prend un nouveau sens par comparaison ou ressemblance.'},
    {q:'« Le bon riz » : quel sens ?', r:'sens propre', f:['sens figuré'],
     ind:'Le riz se goûte vraiment.', exp:'« Le bon riz » : « bon » garde son sens vrai. C’est le sens propre.', vis:P('Maman a préparé du bon riz.')},
    {q:'« Le bon matin » : quel sens ?', r:'sens figuré', f:['sens propre'],
     ind:'Un matin ne se goûte pas.', exp:'« Le bon matin » : « bon » est une image. C’est le sens figuré.', vis:P('Nous sommes partis de bon matin.')},
    {q:'« Il a brisé la branche de l’arbre » : quel sens ?', r:'sens propre', f:['sens figuré'],
     ind:'La branche se casse vraiment.', exp:'La branche est cassée pour de bon : sens propre.'},
    {q:'« Il a brisé le cœur de sa mère » : quel sens ?', r:'sens figuré', f:['sens propre'],
     ind:'Un cœur ne se casse pas comme du bois.', exp:'C’est une image : sens figuré.'},
    {q:'« Ce garçon est un lion » : quel sens ?', r:'sens figuré', f:['sens propre'],
     ind:'Un garçon n’est pas un animal.', exp:'On le compare à un lion : sens figuré.'}
  ])},

/* ======================= GRAMMAIRE ======================= */
'phrase':{dom:'grammaire', nom:'Les mots et la phrase',
  lecon:{titre:'Majuscule au début, point à la fin',
    lignes:["Pour parler ou écrire, on emploie des mots. Avec les mots, on forme des phrases.",
            "Une phrase commence par une lettre majuscule et se termine par un point.",
            "Exemple : « Les anciens interpellent leurs amis, ils se racontent les souvenirs de vacances. » — 12 mots."],
    demo:[
      {texte:'Pour parler ou écrire, on emploie des mots. Avec les mots, on forme des phrases.', grand:{fort:'mot → phrase'}},
      {texte:'Une phrase commence par une lettre majuscule.', grand:{fort:'L',apres:'es anciens…'}, humeur:'montre'},
      {texte:'Et elle se termine par un point.', grand:{avant:'…de vacances',fort:'.'}, humeur:'montre'},
      {texte:'Pour compter les mots, on compte les groupes de lettres séparés par un blanc.', grand:{fort:'12 mots'}, humeur:'bravo'}
    ],
    visuel:T('Majuscule … point.')},
  technique:'Pour savoir si c’est une phrase, cherche deux choses : la majuscule au début, et le point à la fin.',
  gen: fabrique([
    {q:'Par quoi commence une phrase ?', r:'par une lettre majuscule', f:['par un point','par un verbe'],
     ind:'Regarde la toute première lettre.', exp:'Une phrase commence par une lettre majuscule.'},
    {q:'Par quoi se termine une phrase ?', r:'par un point', f:['par une majuscule','par une virgule'],
     ind:'Regarde le tout dernier signe.', exp:'Une phrase se termine par un point.'},
    {q:'Avec quoi forme-t-on des phrases ?', r:'avec des mots', f:['avec des lettres','avec des points'],
     ind:'On assemble des mots.', exp:'Pour parler ou écrire, on emploie des mots ; avec les mots, on forme des phrases.'},
    {q:'Combien de mots dans : « Les élèves jouent dans la cour. » ?', r:'6 mots', f:['5 mots','7 mots'],
     ind:'Compte les groupes de lettres séparés par un blanc : Les-élèves-jouent-dans-la-cour.',
     exp:'Les (1) élèves (2) jouent (3) dans (4) la (5) cour (6) : six mots.', vis:P('Les élèves jouent dans la cour.')},
    {q:'Combien de mots dans : « Papa lit le journal. » ?', r:'4 mots', f:['3 mots','5 mots'],
     ind:'Papa-lit-le-journal.', exp:'Papa (1) lit (2) le (3) journal (4) : quatre mots.', vis:P('Papa lit le journal.')},
    {q:'« les enfants jouent » — qu’est-ce qui manque pour en faire une phrase ?',
     r:'la majuscule et le point', f:['un verbe','un sujet'],
     ind:'Le début et la fin.', exp:'Il manque la majuscule au début et le point à la fin : « Les enfants jouent. »'}
  ])},

'ponctuation':{dom:'grammaire', nom:'La ponctuation',
  lecon:{titre:'Les signes qui font respirer la phrase',
    lignes:["La virgule (,) marque un petit arrêt quand on lit.",
            "Le point d'interrogation (?) sert à poser une question. Le point d'exclamation (!) marque un étonnement.",
            "Les deux points (:) annoncent une citation ou une énumération."],
    demo:[
      {texte:'La virgule marque un petit arrêt quand on lit.', grand:{fort:','}},
      {texte:'Le point-virgule sépare les parties d’une longue phrase.', grand:{fort:';'}, humeur:'explique'},
      {texte:'Le point d’interrogation sert à poser une question.', grand:{fort:'?'}, humeur:'montre'},
      {texte:'Le point d’exclamation marque un étonnement, une admiration : quelle belle chaussure !', grand:{fort:'!'}, humeur:'montre'},
      {texte:'Les deux points annoncent une citation ou une liste.', grand:{fort:':'}, humeur:'explique'},
      {texte:'Et les guillemets s’emploient quand on cite quelqu’un.', grand:{fort:'« »'}, humeur:'bravo'}
    ],
    visuel:T(', ; ? ! : « »')},
  technique:'Lis la phrase à voix haute. Là où ta voix s’arrête un peu, c’est une virgule. Là où elle monte, c’est un point d’interrogation.',
  gen: fabrique([
    {q:'Que marque la virgule ?', r:'un petit arrêt quand on lit', f:['la fin de la phrase','une question'],
     ind:'La voix s’arrête, puis repart.', exp:'La virgule (,) marque un petit arrêt quand on lit.', vis:T(',')},
    {q:'À quoi sert le point d’interrogation ?', r:'à poser une question', f:['à marquer l’étonnement','à citer quelqu’un'],
     ind:'La voix monte à la fin.', exp:'Le point d’interrogation (?) sert à poser une question.', vis:T('?')},
    {q:'Que marque le point d’exclamation ?', r:'un étonnement, une admiration', f:['une question','une liste'],
     ind:'Quelle belle chaussure !', exp:'Le point d’exclamation (!) marque un étonnement, une admiration.', vis:T('!')},
    {q:'Que font les deux points ?', r:'ils annoncent une citation ou une liste', f:['ils terminent la phrase','ils posent une question'],
     ind:'Après eux, on énumère ou on cite.', exp:'Les deux points (:) marquent une citation ou une énumération.', vis:T(':')},
    {q:'Que sépare le point-virgule ?', r:'les parties d’une longue phrase', f:['les mots d’une liste','les paragraphes'],
     ind:'Plus fort que la virgule, moins que le point.', exp:'Le point-virgule (;) sépare les parties d’une longue phrase.', vis:T(';')},
    {q:'Quand emploie-t-on les guillemets ?', r:'quand on cite quelqu’un', f:['quand on pose une question','quand on fait une liste'],
     ind:'On rapporte les paroles exactes.', exp:'Les guillemets « » s’emploient quand on cite quelqu’un.', vis:T('« »')},
    {q:'Quel signe faut-il ici : « Où vas-tu ■ »', r:'?', f:['!',',' ],
     ind:'C’est une question.', exp:'« Où vas-tu ? » : c’est une question, donc un point d’interrogation.', vis:P('Où vas-tu ■')},
    {q:'Quel signe faut-il ici : « Quelle belle chaussure ■ »', r:'!', f:['?','.'],
     ind:'C’est de l’admiration.', exp:'« Quelle belle chaussure ! » : admiration, donc point d’exclamation.', vis:P('Quelle belle chaussure ■')},
    {q:'Quel signe faut-il ici : « À la rentrée, maman achète ■ règle, crayon, cahier. »', r:':', f:[';','?'],
     ind:'Une liste commence juste après.', exp:'Les deux points annoncent l’énumération : règle, crayon, cahier.'}
  ])},

'nom':{dom:'grammaire', nom:'Le nom, le genre et le nombre',
  lecon:{titre:'Nom commun, nom propre, masculin, féminin',
    lignes:["Le nom propre commence toujours par une lettre majuscule.",
            "Le nom commun désigne toutes les personnes ou choses de la même espèce.",
            "Un nom est masculin ou féminin, singulier ou pluriel."],
    demo:[
      {texte:'Le nom propre commence toujours par une lettre majuscule.', grand:{fort:'Moussa'}},
      {texte:'Le nom commun désigne toutes les personnes ou les choses de la même espèce.', grand:{fort:'un élève'}, humeur:'explique'},
      {texte:'Un nom est masculin ou féminin : le maître, la maîtresse.', piles:[{nom:'masculin',e:'👨',n:1},{nom:'féminin',e:'👩',n:1}], humeur:'montre'},
      {texte:'Et singulier ou pluriel : un élève, des élèves.', piles:[{nom:'singulier',e:'🧒',n:1},{nom:'pluriel',e:'🧒',n:3}], humeur:'bravo'}
    ],
    visuel:T('commun · propre')},
  technique:'Pour trouver le genre, mets « un » ou « une » devant. Pour le nombre, demande-toi s’il y en a un seul ou plusieurs.',
  gen: fabrique([
    {q:'Par quoi commence toujours un nom propre ?', r:'par une lettre majuscule', f:['par un article','par une minuscule'],
     ind:'Regarde la première lettre de Moussa.', exp:'Le nom propre commence toujours par une lettre majuscule.'},
    {q:'« Ouagadougou » est un nom…', r:'propre', f:['commun'],
     ind:'C’est le nom d’une seule ville.', exp:'Ouagadougou est un nom propre : il prend une majuscule.', vis:T('Ouagadougou')},
    {q:'« élève » est un nom…', r:'commun', f:['propre'],
     ind:'Il désigne tous les élèves.', exp:'« Élève » est un nom commun : il désigne toute l’espèce.', vis:T('élève')},
    {q:'« les élèves » : quel genre et quel nombre ?', r:'masculin pluriel', f:['féminin pluriel','masculin singulier'],
     ind:'On dit « les » et il y en a plusieurs.', exp:'« Les élèves » : masculin, pluriel.', vis:T('les élèves')},
    {q:'« la fille » : quel genre et quel nombre ?', r:'féminin singulier', f:['masculin singulier','féminin pluriel'],
     ind:'On dit « la », et il n’y en a qu’une.', exp:'« La fille » : féminin, singulier.', vis:T('la fille')},
    {q:'Dans « les billes », « les » est…', r:'un article défini', f:['un nom','un adjectif'],
     ind:'C’est le petit mot devant le nom.', exp:'« Les » est un article défini.'},
    {q:'Trouve le nom commun de personne : « Les élèves saluent les anciens. »',
     r:'élèves', f:['saluent','les'],
     ind:'Qui fait l’action ? Ce sont des personnes.', exp:'« Élèves » et « anciens » sont des noms communs de personne.',
     vis:P('Les élèves saluent les anciens.')}
  ])},

'adjectif':{dom:'grammaire', nom:'L’adjectif qualificatif',
  lecon:{titre:'Le mot qui dit comment',
    lignes:["L'adjectif qualificatif est un mot qui dit COMMENT est une personne, un animal ou une chose.",
            "Exemple : le chien affamé se jette sur la grosse chatte.",
            "« Affamé » et « grosse » sont des adjectifs qualificatifs."],
    demo:[
      {texte:'L’adjectif qualificatif dit comment est une personne, un animal ou une chose.', grand:{fort:'comment ?'}},
      {texte:'Le chien affamé se jette sur la grosse chatte.', grand:{avant:'le chien ',fort:'affamé'}, humeur:'explique'},
      {texte:'« Affamé » dit comment est le chien : c’est un adjectif qualificatif.', grand:{fort:'affamé'}, humeur:'montre'},
      {texte:'« Grosse » dit comment est la chatte : c’est aussi un adjectif qualificatif.', grand:{fort:'grosse'}, humeur:'bravo'}
    ],
    visuel:T('le chien affamé')},
  technique:'Pose la question « comment ? » juste après le nom. Le mot qui répond est l’adjectif qualificatif.',
  gen: fabrique([
    {q:'Que dit l’adjectif qualificatif ?', r:'comment est une personne, un animal ou une chose',
     f:['ce que fait une personne','où se trouve une chose'],
     ind:'Il répond à la question « comment ? ».', exp:'L’adjectif qualificatif dit comment est une personne, un animal ou une chose.'},
    {q:'Trouve l’adjectif : « Le chien affamé se jette sur la viande. »', r:'affamé', f:['chien','jette'],
     ind:'Comment est le chien ?', exp:'« Affamé » dit comment est le chien : c’est l’adjectif qualificatif.',
     vis:P('Le chien affamé se jette sur la viande.')},
    {q:'Trouve l’adjectif : « La grosse chatte dort. »', r:'grosse', f:['chatte','dort'],
     ind:'Comment est la chatte ?', exp:'« Grosse » est l’adjectif qualificatif.', vis:P('La grosse chatte dort.')},
    {q:'Trouve l’adjectif : « L’école bruyante s’anime. »', r:'bruyante', f:['école','anime'],
     ind:'Comment est l’école ?', exp:'« Bruyante » dit comment est l’école.', vis:P('L’école bruyante s’anime.')},
    {q:'Dans « un long parcours », quel est l’adjectif ?', r:'long', f:['parcours','un'],
     ind:'Comment est le parcours ?', exp:'« Long » est l’adjectif qualificatif.', vis:T('un long parcours')},
    {q:'« Belle » dans « une belle journée » est…', r:'un adjectif qualificatif', f:['un nom','un verbe'],
     ind:'Il dit comment est la journée.', exp:'« Belle » est un adjectif qualificatif.'}
  ])},

'verbe-sujet':{dom:'grammaire', nom:'Le verbe et son sujet',
  lecon:{titre:'Que fait… ? et qui est-ce qui… ?',
    lignes:["Le verbe est un mot qui exprime l'action faite par une personne, un animal ou une chose.",
            "On trouve le verbe en posant la question « que fait ? » ou « que font ? ».",
            "Le sujet du verbe, c'est la personne, l'animal ou la chose qui fait l'action."],
    demo:[
      {texte:'Le verbe exprime l’action faite par une personne, un animal ou une chose.', grand:{fort:'le verbe'}},
      {texte:'On le trouve en posant la question : que fait ? ou que font ?', grand:{fort:'que fait ?'}, humeur:'explique'},
      {texte:'Fatou apprend ses leçons. Que fait Fatou ? Elle apprend. Le verbe est « apprend ».', grand:{avant:'Fatou ',fort:'apprend'}, humeur:'montre'},
      {texte:'Le sujet, c’est celui qui fait l’action. Qui est-ce qui apprend ? Fatou. Le sujet est « Fatou ».', grand:{fort:'Fatou'}, humeur:'bravo'}
    ],
    visuel:T('Fatou apprend ses leçons.')},
  technique:'Pose « que fait ? » pour trouver le verbe. Puis « qui est-ce qui ? » devant le verbe pour trouver le sujet.',
  gen: fabrique([
    {q:'Qu’exprime le verbe ?', r:'l’action faite par une personne, un animal ou une chose',
     f:['comment est une chose','le nom d’une personne'],
     ind:'Il dit ce qu’on fait.', exp:'Le verbe est un mot qui exprime l’action faite par une personne, un animal ou une chose.'},
    {q:'Quelle question pose-t-on pour trouver le verbe ?', r:'que fait ? ou que font ?', f:['qui est-ce qui ?','comment ?'],
     ind:'On cherche l’action.', exp:'On trouve le verbe en posant la question « que fait ? » ou « que font ? ».'},
    {q:'Quelle question pose-t-on pour trouver le sujet ?', r:'qui est-ce qui ?', f:['que fait ?','comment ?'],
     ind:'On cherche celui qui agit.', exp:'On trouve le sujet en posant « qui est-ce qui ? » devant le verbe.'},
    {q:'Trouve le verbe : « Fatou apprend ses leçons. »', r:'apprend', f:['Fatou','leçons'],
     ind:'Que fait Fatou ?', exp:'Que fait Fatou ? Elle apprend. Le verbe est « apprend ».',
     vis:P('Fatou apprend ses leçons.'),
     suite:{q:'Bien. Et quel est le sujet de ce verbe ?', r:'Fatou', f:['leçons','apprend'],
            ind:'Qui est-ce qui apprend ?', exp:'Qui est-ce qui apprend ? Fatou. Le sujet est « Fatou ».'}},
    {q:'Trouve le verbe : « Les enfants portent de l’eau. »', r:'portent', f:['enfants','eau'],
     ind:'Que font les enfants ?', exp:'Le verbe est « portent ».', vis:P('Les enfants portent de l’eau.'),
     suite:{q:'Bien. Et quel est le sujet ?', r:'les enfants', f:['l’eau','portent'],
            ind:'Qui est-ce qui porte ?', exp:'Le sujet est « les enfants ».'}},
    {q:'Trouve le sujet : « La foule applaudit. »', r:'la foule', f:['applaudit','foule les mains'],
     ind:'Qui est-ce qui applaudit ?', exp:'Le sujet du verbe « applaudit » est « la foule ».', vis:P('La foule applaudit.')}
  ])},

'etat-action':{dom:'grammaire', nom:'Verbe d’état, verbe d’action',
  lecon:{titre:'Être quelque chose, ou faire quelque chose',
    lignes:["Quand un verbe exprime un état, c'est un verbe d'état. Exemple : la case paraît imposante.",
            "Les verbes d'état sont : sembler, devenir, paraître, demeurer, rester, avoir l'air, être.",
            "Quand un verbe exprime une action, c'est un verbe d'action. Exemple : la foule applaudit."],
    demo:[
      {texte:'Quand un verbe exprime un état, c’est un verbe d’état.', grand:{fort:'état'}},
      {texte:'Exemple : la case paraît imposante. Elle ne fait rien, elle est comme ça.', grand:{avant:'la case ',fort:'paraît'}, humeur:'explique'},
      {texte:'Les verbes d’état : sembler, devenir, paraître, demeurer, rester, avoir l’air, être.', grand:{fort:'7 verbes'}, humeur:'montre'},
      {texte:'Quand un verbe exprime une action, c’est un verbe d’action. La foule applaudit.', grand:{avant:'la foule ',fort:'applaudit'}, humeur:'bravo'}
    ],
    visuel:T('état · action')},
  technique:'Demande-toi si on peut remplacer le verbe par « est ». Si oui, c’est un verbe d’état. Sinon, c’est un verbe d’action.',
  gen: fabrique([
    {q:'Quand un verbe exprime un état, c’est un verbe…', r:'d’état', f:['d’action','de mouvement'],
     ind:'Il dit comment la chose EST.', exp:'Quand un verbe exprime un état, c’est un verbe d’état.'},
    {q:'Cite trois verbes d’état.', r:'sembler, paraître, devenir', f:['courir, sauter, crier','manger, boire, dormir'],
     ind:'Ils se remplacent tous par « être ».', exp:'Les verbes d’état : sembler, devenir, paraître, demeurer, rester, avoir l’air, être.'},
    {q:'« La case paraît imposante. » Le verbe est…', r:'un verbe d’état', f:['un verbe d’action'],
     ind:'La case ne fait rien, elle est comme ça.', exp:'« Paraît » exprime un état : c’est un verbe d’état.', vis:P('La case paraît imposante.')},
    {q:'« La foule applaudit. » Le verbe est…', r:'un verbe d’action', f:['un verbe d’état'],
     ind:'La foule fait quelque chose.', exp:'« Applaudit » exprime une action : c’est un verbe d’action.', vis:P('La foule applaudit.')},
    {q:'« Moussa devient grand. » Le verbe est…', r:'un verbe d’état', f:['un verbe d’action'],
     ind:'Remplace par « est » : Moussa est grand. Ça marche.', exp:'« Devient » est un verbe d’état.', vis:P('Moussa devient grand.')},
    {q:'« Les enfants courent dans la cour. » Le verbe est…', r:'un verbe d’action', f:['un verbe d’état'],
     ind:'Ils font quelque chose.', exp:'« Courent » est un verbe d’action.', vis:P('Les enfants courent dans la cour.')}
  ])},

/* ======================= CONJUGAISON ======================= */
'modes':{dom:'conjugaison', nom:'Les modes de conjugaison',
  lecon:{titre:'Quatre manières de dire un verbe',
    lignes:["Il y a 4 modes de conjugaison d'un verbe.",
            "L'indicatif énonce des faits réels ; l'impératif donne un ordre ou un conseil.",
            "Le subjonctif énonce des actions souhaitées ; le conditionnel dépend d'une condition."],
    demo:[
      {texte:'Il y a quatre modes de conjugaison d’un verbe.', grand:{fort:'4'}},
      {texte:'L’indicatif énonce des faits réels. Le maître écrit au tableau.', grand:{avant:'indicatif → ',fort:'écrit'}, humeur:'explique'},
      {texte:'L’impératif sert à donner un ordre ou un conseil. Lève-toi ! Va te coucher !', grand:{avant:'impératif → ',fort:'Lève-toi !'}, humeur:'montre'},
      {texte:'Le subjonctif énonce des actions souhaitées. Il utilise toujours « que ». Il faut que tu viennes.', grand:{avant:'subjonctif → ',fort:'que tu viennes'}, humeur:'explique'},
      {texte:'Le conditionnel dépend d’une condition. Si j’avais l’argent, j’achèterais une voiture.', grand:{avant:'conditionnel → ',fort:'j’achèterais'}, humeur:'bravo'}
    ],
    visuel:T('indicatif · impératif · subjonctif · conditionnel')},
  technique:'Cherche le petit signe : un ordre avec un point d’exclamation, c’est l’impératif. Un « que » devant, c’est le subjonctif. Un « si » dans la phrase, c’est le conditionnel.',
  gen: fabrique([
    {q:'Combien y a-t-il de modes de conjugaison ?', r:'4 modes', f:['3 modes','5 modes'],
     ind:'Indicatif, impératif, subjonctif… et un quatrième.', exp:'Il y a 4 modes : indicatif, impératif, subjonctif, conditionnel.'},
    {q:'Quel mode énonce des faits réels ?', r:'l’indicatif', f:['l’impératif','le subjonctif'],
     ind:'C’est le mode de ce qui arrive vraiment.', exp:'L’indicatif énonce des faits réels. Exemple : le maître écrit au tableau.'},
    {q:'Quel mode sert à donner un ordre ou un conseil ?', r:'l’impératif', f:['l’indicatif','le conditionnel'],
     ind:'« Lève-toi ! »', exp:'L’impératif sert à donner des ordres ou des conseils.'},
    {q:'Quel mode utilise toujours « que » ?', r:'le subjonctif', f:['l’indicatif','l’impératif'],
     ind:'Il faut QUE tu viennes.', exp:'Le subjonctif énonce des actions souhaitées et utilise toujours « que ».'},
    {q:'Quel mode dépend d’une condition ?', r:'le conditionnel', f:['le subjonctif','l’indicatif'],
     ind:'Il y a un « si » dans la phrase.', exp:'Le conditionnel : l’action dépend d’une condition.'},
    {q:'« Va te coucher ! » : quel mode ?', r:'l’impératif', f:['l’indicatif','le subjonctif'],
     ind:'C’est un ordre.', exp:'« Va te coucher ! » est à l’impératif.', vis:P('Va te coucher !')},
    {q:'« Si j’avais l’argent, j’achèterais une voiture. » : quel mode ?', r:'le conditionnel', f:['le subjonctif','l’impératif'],
     ind:'Il y a une condition avec « si ».', exp:'C’est le conditionnel : l’action dépend d’une condition.',
     vis:P('Si j’avais l’argent, j’achèterais une voiture.')},
    {q:'« Il faut que tu viennes. » : quel mode ?', r:'le subjonctif', f:['l’indicatif','le conditionnel'],
     ind:'Il y a « que » devant.', exp:'C’est le subjonctif : une action souhaitée.', vis:P('Il faut que tu viennes.')},
    {q:'« Le maître écrit au tableau. » : quel mode ?', r:'l’indicatif', f:['l’impératif','le subjonctif'],
     ind:'C’est un fait réel.', exp:'C’est l’indicatif.', vis:P('Le maître écrit au tableau.')}
  ])},

'etre-avoir':{dom:'conjugaison', nom:'Être et avoir',
  lecon:{titre:'Les deux verbes qu’on emploie partout',
    lignes:["Être à l'imparfait : j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.",
            "Être au passé simple : je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent.",
            "Avoir au passé simple : j'eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent."],
    demo:[
      {texte:'Être à l’imparfait : j’étais, tu étais, il était.', grand:{fort:'j’étais'}},
      {texte:'Nous étions, vous étiez, ils étaient.', grand:{fort:'ils étaient'}, humeur:'explique'},
      {texte:'Être au passé simple : je fus, tu fus, il fut.', grand:{fort:'je fus'}, humeur:'montre'},
      {texte:'Nous fûmes, vous fûtes, ils furent.', grand:{fort:'ils furent'}, humeur:'explique'},
      {texte:'Avoir au passé simple : j’eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent.', grand:{fort:'j’eus'}, humeur:'montre'},
      {texte:'Avoir à l’imparfait : j’avais, tu avais, il avait, nous avions, vous aviez, ils avaient.', grand:{fort:'j’avais'}, humeur:'bravo'}
    ],
    visuel:T('être · avoir')},
  technique:'Pour l’imparfait, la terminaison sonne en « -ais, -ait, -ions, -iez, -aient ». Pour le passé simple, elle est courte et sèche : fus, fut, eus, eut.',
  gen: fabrique([
    {q:'Être à l’imparfait, 1ʳᵉ personne du singulier : hier, je…', r:'j’étais', f:['je fus','je serai'],
     ind:'La terminaison de l’imparfait sonne en « -ais ».', exp:'Être à l’imparfait : j’étais.'},
    {q:'Être au passé simple, 1ʳᵉ personne du singulier : hier, je…', r:'je fus', f:['j’étais','je serais'],
     ind:'Le passé simple est court et sec.', exp:'Être au passé simple : je fus malade.'},
    {q:'Être au passé simple, 3ᵉ personne du pluriel : ils…', r:'ils furent', f:['ils étaient','ils seront'],
     ind:'Fus, fut, fûmes, fûtes…', exp:'Ils furent malades.'},
    {q:'Être à l’imparfait, 1ʳᵉ personne du pluriel : nous…', r:'nous étions', f:['nous fûmes','nous serons'],
     ind:'-ions à l’imparfait.', exp:'Nous étions au CE2.'},
    {q:'Avoir au passé simple, 1ʳᵉ personne du singulier : hier, j’…', r:'j’eus', f:['j’avais','j’aurai'],
     ind:'Court et sec.', exp:'Hier, j’eus un bic.'},
    {q:'Avoir à l’imparfait, 3ᵉ personne du singulier : hier, il…', r:'il avait', f:['il eut','il aura'],
     ind:'-ait à l’imparfait.', exp:'Hier, il avait froid.'},
    {q:'Avoir au passé simple, 1ʳᵉ personne du pluriel : nous…', r:'nous eûmes', f:['nous avions','nous aurons'],
     ind:'Eus, eut, eûmes…', exp:'Hier, nous eûmes des bics.'},
    {q:'Être au passé composé : j’…', r:'j’ai été', f:['j’étais','je fus'],
     ind:'Le passé composé se fait avec avoir + été.', exp:'J’ai été malade.'},
    {q:'Être au futur simple : je…', r:'je serai', f:['j’étais','je fus'],
     ind:'Demain…', exp:'Je serai poli.'}
  ])},

'premier-groupe':{dom:'conjugaison', nom:'Les verbes du 1ᵉʳ groupe',
  lecon:{titre:'Présent et futur simple',
    lignes:["Au présent, on écrit l'infinitif, on supprime le « -er » et on ajoute : e, es, e, ons, ez, ent.",
            "Exemple : je gratte, tu grattes, il gratte, nous grattons, vous grattez, ils grattent.",
            "Au futur simple, on garde l'infinitif entier et on ajoute : ai, as, a, ons, ez, ont."],
    demo:[
      {texte:'Au présent, on écrit l’infinitif, on supprime le « -er », et on ajoute la terminaison.', assemble:{a:'gratt',b:'er',mot:'gratt…'}},
      {texte:'Les terminaisons du présent : e, es, e, ons, ez, ent.', grand:{fort:'e · es · e · ons · ez · ent'}, humeur:'explique'},
      {texte:'Je gratte, tu grattes, il gratte, nous grattons, vous grattez, ils grattent.', grand:{avant:'nous gratt',fort:'ons'}, humeur:'montre'},
      {texte:'Au futur simple, on garde l’infinitif ENTIER, et on ajoute : ai, as, a, ons, ez, ont.', assemble:{a:'gratter',b:'ai',mot:'gratterai'}, humeur:'explique'},
      {texte:'Je gratterai, tu gratteras, il grattera, nous gratterons, vous gratterez, ils gratteront.', grand:{avant:'ils gratter',fort:'ont'}, humeur:'bravo'}
    ],
    visuel:T('gratter')},
  technique:'Au futur, le « -er » de l’infinitif reste toujours là. Si tu l’as enlevé, c’est que tu es au présent.',
  gen: fabrique([
    {q:'Au présent, quelles sont les terminaisons du 1ᵉʳ groupe ?', r:'e, es, e, ons, ez, ent',
     f:['ai, as, a, ons, ez, ont','is, is, it, issons, issez, issent'],
     ind:'Ça commence par « e ».', exp:'Au présent : e, es, e, ons, ez, ent.'},
    {q:'Au futur simple, quelles sont les terminaisons ?', r:'ai, as, a, ons, ez, ont',
     f:['e, es, e, ons, ez, ent','ais, ais, ait, ions, iez, aient'],
     ind:'Ça commence par « ai ».', exp:'Au futur simple : ai, as, a, ons, ez, ont, ajoutées à l’infinitif entier.'},
    {q:'« Gratter » au présent, nous…', r:'nous grattons', f:['nous gratterons','nous grattions'],
     ind:'On enlève le -er et on ajoute -ons.', exp:'Présent : nous grattons.'},
    {q:'« Gratter » au futur simple, nous…', r:'nous gratterons', f:['nous grattons','nous grattions'],
     ind:'On garde « gratter » en entier.', exp:'Futur simple : nous gratterons.'},
    {q:'« Gratter » au présent, ils…', r:'ils grattent', f:['ils gratteront','ils grattaient'],
     ind:'-ent au présent.', exp:'Présent : ils grattent.'},
    {q:'« Gratter » au futur simple, ils…', r:'ils gratteront', f:['ils grattent','ils grattaient'],
     ind:'L’infinitif entier, puis -ont.', exp:'Futur simple : ils gratteront.'},
    {q:'« Chanter » au futur simple, je…', r:'je chanterai', f:['je chante','je chantais'],
     ind:'chanter + ai.', exp:'Futur simple : je chanterai.'},
    {q:'« Jouer » au présent, tu…', r:'tu joues', f:['tu joueras','tu jouais'],
     ind:'jou + es.', exp:'Présent : tu joues.'},
    {q:'Dans « nous gratterons », à quel temps est le verbe ?', r:'au futur simple', f:['au présent','à l’imparfait'],
     ind:'L’infinitif entier est resté.', exp:'« Gratter » est entier : c’est le futur simple.'}
  ])},

/* ======================= ORTHOGRAPHE ======================= */
'accord-verbe':{dom:'orthographe', nom:'L’accord du verbe avec son sujet',
  lecon:{titre:'Le verbe suit toujours son sujet',
    lignes:["Le verbe s'accorde toujours avec son sujet.",
            "Exemple : Wendi repasse son linge. — Moussa, Karim et Alissa vont à l'école.",
            "Quand le verbe a plusieurs sujets, il se met au pluriel."],
    demo:[
      {texte:'Le verbe s’accorde toujours avec son sujet.', grand:{fort:'sujet → verbe'}},
      {texte:'Wendi repasse son linge. Un seul sujet : le verbe est au singulier.', grand:{avant:'Wendi ',fort:'repasse'}, humeur:'explique'},
      {texte:'Moussa, Karim et Alissa vont à l’école. Trois sujets : le verbe passe au pluriel.', grand:{avant:'ils ',fort:'vont'}, humeur:'montre'},
      {texte:'Le jour de la fête, hommes, femmes et enfants portent de beaux habits.', grand:{fort:'portent'}, humeur:'bravo'}
    ],
    visuel:T('sujet → verbe')},
  technique:'Trouve d’abord le sujet avec « qui est-ce qui ? ». Compte-le : un seul, le verbe est au singulier ; plusieurs, au pluriel.',
  gen: fabrique([
    {q:'Avec quoi le verbe s’accorde-t-il ?', r:'avec son sujet', f:['avec l’adjectif','avec le nom le plus proche'],
     ind:'Celui qui fait l’action commande.', exp:'Le verbe s’accorde toujours avec son sujet.'},
    {q:'Quand le verbe a plusieurs sujets, il se met…', r:'au pluriel', f:['au singulier','à l’infinitif'],
     ind:'Plusieurs, donc plus d’un.', exp:'Quand le verbe a plusieurs sujets, il se met au pluriel.'},
    {q:'« Les enfants ■ de l’eau. » : porte ou portent ?', r:'portent', f:['porte','portes'],
     ind:'Qui est-ce qui porte ? Les enfants : c’est pluriel.', exp:'« Les enfants portent de l’eau. » Sujet pluriel, verbe pluriel.',
     vis:P('Les enfants ■ de l’eau.')},
    {q:'« Wendi ■ son linge. » : repasse ou repassent ?', r:'repasse', f:['repassent','repasses'],
     ind:'Un seul sujet.', exp:'« Wendi repasse son linge. » Sujet singulier, verbe singulier.', vis:P('Wendi ■ son linge.')},
    {q:'« Moussa, Karim et Alissa ■ à l’école. » : va ou vont ?', r:'vont', f:['va','vas'],
     ind:'Trois sujets, donc pluriel.', exp:'« Moussa, Karim et Alissa vont à l’école. »', vis:P('Moussa, Karim et Alissa ■ à l’école.')},
    {q:'« La foule ■ . » : applaudit ou applaudissent ?', r:'applaudit', f:['applaudissent','applaudis'],
     ind:'« La foule » est un seul mot, au singulier.', exp:'« La foule applaudit. » Le sujet est singulier.', vis:P('La foule ■ .')}
  ])},

'ou-ou':{dom:'orthographe', nom:'ou / où',
  lecon:{titre:'L’accent change tout',
    lignes:["« Où » s'écrit avec un accent quand il indique le lieu, l'endroit.",
            "« Ou » s'écrit sans accent quand il peut être remplacé par « ou bien ».",
            "Exemple : L'antilope retrouve l'escargot où elle l'avait créé."],
    demo:[
      {texte:'« Où » avec un accent indique le lieu, l’endroit.', grand:{fort:'où'}},
      {texte:'Exemple : l’antilope retrouve l’escargot où elle l’avait laissé. C’est l’endroit.', grand:{avant:'l’endroit → ',fort:'où'}, humeur:'explique'},
      {texte:'« Ou » sans accent peut se remplacer par « ou bien ».', grand:{fort:'ou'}, humeur:'montre'},
      {texte:'Exemple : les filles sautent à la corde ou elles jouent aux billes. Ou bien !', grand:{avant:'ou bien → ',fort:'ou'}, humeur:'bravo'}
    ],
    visuel:T('ou · où')},
  technique:'Essaie de remplacer par « ou bien ». Si la phrase tient, c’est « ou » sans accent. Sinon, c’est « où » avec accent.',
  gen: fabrique([
    {q:'Quand écrit-on « où » avec un accent ?', r:'quand il indique le lieu', f:['quand on peut dire « ou bien »','toujours'],
     ind:'L’accent montre l’endroit.', exp:'« Où » s’écrit avec un accent quand il indique le lieu, l’endroit.'},
    {q:'Quand écrit-on « ou » sans accent ?', r:'quand on peut le remplacer par « ou bien »', f:['quand il indique le lieu','au début de la phrase'],
     ind:'Fais le test du remplacement.', exp:'« Ou » sans accent peut être remplacé par « ou bien ».'},
    {q:'« Je ne sais pas ■ il habite. » : ou ou où ?', r:'où', f:['ou'],
     ind:'C’est un lieu.', exp:'« Je ne sais pas où il habite. » : lieu, donc accent.', vis:P('Je ne sais pas ■ il habite.')},
    {q:'« Tu veux du riz ■ du tô ? » : ou ou où ?', r:'ou', f:['où'],
     ind:'Remplace par « ou bien » : ça marche.', exp:'« Tu veux du riz ou du tô ? » : « ou bien », donc sans accent.',
     vis:P('Tu veux du riz ■ du tô ?')},
    {q:'« La case ■ je suis né est grande. » : ou ou où ?', r:'où', f:['ou'],
     ind:'C’est l’endroit de la naissance.', exp:'« La case où je suis né » : lieu, donc accent.', vis:P('La case ■ je suis né est grande.')},
    {q:'« Viens lundi ■ mardi. » : ou ou où ?', r:'ou', f:['où'],
     ind:'Lundi ou bien mardi.', exp:'« Viens lundi ou mardi. » : sans accent.', vis:P('Viens lundi ■ mardi.')}
  ])},

'aff-eff-off':{dom:'orthographe', nom:'Les mots en aff-, eff-, off-',
  lecon:{titre:'Deux f, sauf trois exceptions',
    lignes:["Les mots commençant par aff-, eff-, off- s'écrivent avec deux f.",
            "Exemples : affamé, effort, officiel.",
            "Trois exceptions à retenir : afin, Afrique, africain."],
    demo:[
      {texte:'Les mots commençant par aff, eff, off s’écrivent avec deux f.', grand:{fort:'ff'}},
      {texte:'Exemple : le chien affamé. Deux f.', grand:{avant:'a',fort:'ff',apres:'amé'}, humeur:'explique'},
      {texte:'Exemple : faire un effort. Deux f.', grand:{avant:'e',fort:'ff',apres:'ort'}, humeur:'montre'},
      {texte:'Mais attention : afin, Afrique, africain ne prennent qu’un seul f.', grand:{fort:'Afrique'}, humeur:'bravo'}
    ],
    visuel:T('aff- eff- off-')},
  technique:'Écris deux f par défaut. Puis vérifie si le mot est dans la petite liste des exceptions : afin, Afrique, africain.',
  gen: fabrique([
    {q:'Comment s’écrivent les mots commençant par aff-, eff-, off- ?', r:'avec deux f', f:['avec un seul f','avec ph'],
     ind:'Double consonne.', exp:'Les mots commençant par aff-, eff-, off- s’écrivent avec deux f.'},
    {q:'Comment s’écrit le mot qui veut dire « qui a très faim » ?', r:'affamé', f:['afamé','aphamé'],
     ind:'aff- prend deux f.', exp:'On écrit « affamé », avec deux f.'},
    {q:'Comment s’écrit « faire un ■ » ?', r:'effort', f:['efort','effors'],
     ind:'eff- prend deux f.', exp:'On écrit « effort », avec deux f.'},
    {q:'Comment s’écrit le nom du continent ?', r:'Afrique', f:['Affrique','Aphrique'],
     ind:'C’est une exception.', exp:'Afrique s’écrit avec un seul f : c’est une exception.'},
    {q:'Comment s’écrit « ■ de réussir » ?', r:'afin', f:['affin','aphin'],
     ind:'C’est une exception.', exp:'« Afin » s’écrit avec un seul f : c’est une exception.'},
    {q:'Quelles sont les trois exceptions ?', r:'afin, Afrique, africain', f:['affamé, effort, officiel','afin, affaire, effet'],
     ind:'Deux concernent le continent.', exp:'Les exceptions sont : afin, Afrique, africain.'}
  ])},

/* ======================= RÉDACTION ======================= */
'redaction':{dom:'redaction', nom:'La rédaction',
  lecon:{titre:'Trois parties, dans l’ordre',
    lignes:["La rédaction est un exercice de français où l'élève rédige un texte sur un sujet donné.",
            "Elle a trois parties qu'il faut respecter : l'introduction, le développement et la conclusion.",
            "L'introduction présente le sujet ; le développement raconte ; la conclusion dit ce qu'on en pense."],
    demo:[
      {texte:'La rédaction ne se rédige pas au hasard. Elle a trois parties.', grand:{fort:'3'}},
      {texte:'L’introduction présente le sujet : le cadre, le lieu, le moment, les personnes.', grand:{avant:'1. ',fort:'introduction'}, humeur:'explique'},
      {texte:'Le développement est le corps du devoir. Il raconte les faits dans un ordre logique.', grand:{avant:'2. ',fort:'développement'}, humeur:'montre'},
      {texte:'La conclusion met fin au devoir : on dit ce qu’on pense, ses sentiments.', grand:{avant:'3. ',fort:'conclusion'}, humeur:'explique'},
      {texte:'Et attention : l’introduction doit transformer les pronoms du sujet. « Dis ce que tu vois » devient « je dis ce que je vois ».', assemble:{a:'tu vois',b:'→',mot:'je vois'}, humeur:'bravo'}
    ],
    visuel:T('introduction · développement · conclusion')},
  technique:'Avant d’écrire, pose-toi trois questions : de quoi je parle, ce qui s’est passé, ce que j’en pense. Une question par partie.',
  gen: fabrique([
    {q:'Combien de parties a une rédaction ?', r:'3 parties', f:['2 parties','4 parties'],
     ind:'Un début, un milieu, une fin.', exp:'La rédaction a trois parties : introduction, développement, conclusion.'},
    {q:'Quelles sont les trois parties, dans l’ordre ?', r:'introduction, développement, conclusion',
     f:['conclusion, développement, introduction','sujet, exemple, réponse'],
     ind:'On présente, on raconte, on conclut.', exp:'L’introduction, le développement, puis la conclusion.'},
    {q:'Que fait l’introduction ?', r:'elle présente le sujet', f:['elle raconte les faits','elle donne son avis'],
     ind:'C’est le début du devoir.', exp:'L’introduction présente l’idée contenue dans le sujet : le cadre, le lieu, le moment.'},
    {q:'Que fait le développement ?', r:'il raconte les faits dans un ordre logique', f:['il présente le sujet','il donne les sentiments'],
     ind:'C’est le corps du devoir.', exp:'Le développement est le corps du devoir : il raconte les faits dans un ordre logique.'},
    {q:'Que fait la conclusion ?', r:'elle dit ce qu’on pense et ses sentiments', f:['elle présente le sujet','elle raconte l’histoire'],
     ind:'C’est la fin.', exp:'La conclusion met fin au devoir : on dit ce qu’on pense, on tire une leçon, on donne ses sentiments.'},
    {q:'Le sujet dit : « Dis ce que tu vois dans la cour. » Comment commences-tu ?',
     r:'Je dis ce que je vois dans la cour', f:['Tu dis ce que tu vois dans la cour','Il dit ce qu’il voit dans la cour'],
     ind:'L’introduction transforme les pronoms.', exp:'L’introduction doit subir la transformation des pronoms personnels : « tu vois » devient « je vois ».'},
    {q:'Dans quelle partie écrit-on : « Cette journée restera gravée dans ma mémoire » ?',
     r:'la conclusion', f:['l’introduction','le développement'],
     ind:'C’est un sentiment, à la fin.', exp:'C’est la conclusion : on y donne ses sentiments.'}
  ])}

};

const PROG={ cm1:{ francais:['tolerance','modestie','sens-mots','racine-suffixe','prefixe','propre-figure',
                             'phrase','ponctuation','nom','adjectif','verbe-sujet','etat-action',
                             'modes','etre-avoir','premier-groupe','accord-verbe','ou-ou','aff-eff-off','redaction'] } };
return {SAVOIRS:SAVOIRS, PROG:PROG};
}

/* On se greffe sur le contenu déjà chargé au lieu de le remplacer. */
window.CONTENU = function(O){
  const base = precedent ? precedent(O) : {SAVOIRS:{}, PROG:{}};
  const ajout = construire(O);
  Object.keys(ajout.SAVOIRS).forEach(function(k){ base.SAVOIRS[k] = ajout.SAVOIRS[k]; });
  base.PROG = base.PROG || {};
  base.PROG.cm1 = Object.assign(base.PROG.cm1 || {}, ajout.PROG.cm1);
  return base;
};
})();
