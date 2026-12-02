/* ============================================================
   Le contenu : ce que Rex enseigne.

   Séparé du moteur exprès. Ici vivent les mots, les sons, les nombres et les
   vingt savoirs — chacun avec sa leçon, sa technique, et sa fabrique de questions.
   On peut tout refaire d'après le programme officiel sans toucher à rex.js.

   Le moteur appelle CONTENU(outils) et reçoit { SAVOIRS, PROG }.
   ============================================================ */
window.CONTENU = function(O){
"use strict";
const rnd=O.rnd, pick=O.pick, mel=O.mel, norm=O.norm, nf=O.nf,
      MICRO_OK=O.MICRO_OK, ALIAS_LETTRE=O.ALIAS_LETTRE, U=O.U;

const MOTS=[
  {m:'poisson',e:'🐟'},{m:'maison',e:'🏠'},{m:'ballon',e:'⚽'},{m:'banane',e:'🍌'},
  {m:'éléphant',e:'🐘'},{m:'voiture',e:'🚗'},{m:'mangue',e:'🥭'},{m:'arbre',e:'🌳'},
  {m:'soleil',e:'☀️'},{m:'serpent',e:'🐍'},{m:'chèvre',e:'🐐'},{m:'vélo',e:'🚲'},
  {m:'lune',e:'🌙'},{m:'main',e:'✋'},{m:'mouton',e:'🐑'},{m:'poule',e:'🐓'},
  {m:'fleur',e:'🌼'},{m:'cahier',e:'📒'},{m:'tomate',e:'🍅'},{m:'tambour',e:'🥁'}
];
const SONS=[
  {l:'a',mot:'ananas',son:'aaaa'},{l:'i',mot:'image',son:'iiii'},{l:'o',mot:'orange',son:'oooo'},
  {l:'u',mot:'usine',son:'uuuu'},{l:'m',mot:'maman',son:'mmmm'},{l:'p',mot:'papa',son:'pe pe pe'},
  {l:'l',mot:'lune',son:'llll'},{l:'t',mot:'tomate',son:'te te te'},{l:'r',mot:'riz',son:'rrrr'},
  {l:'s',mot:'soleil',son:'ssss'},{l:'n',mot:'nuage',son:'nnnn'},{l:'f',mot:'fleur',son:'ffff'},
  {l:'v',mot:'vélo',son:'vvvv'},{l:'b',mot:'ballon',son:'be be be'},{l:'d',mot:'dodo',son:'de de de'},
  {l:'ch',mot:'cheval',son:'chhhh'}
];
const CONS=['m','p','l','t','r','s','n','f','v','b','d'];
const VOY=['a','e','i','o','u'];
const SYLLABES=(()=>{ const o=[]; CONS.forEach(c=>VOY.forEach(v=>o.push(c+v))); return o; })();
const SYL_MOTS=[
  {m:'chat',n:1},{m:'riz',n:1},{m:'pain',n:1},{m:'mouton',n:2},{m:'ballon',n:2},
  {m:'crayon',n:2},{m:'cheval',n:2},{m:'maman',n:2},{m:'mangue',n:2},{m:'chapeau',n:2},
  {m:'banane',n:3},{m:'tomate',n:3},{m:'cartable',n:3},{m:'éléphant',n:3},
  {m:'arachide',n:4},{m:'bicyclette',n:4}
];
const SONS2=[
  {s:'ou',mots:['poule','mouton','bouche','tambour']},
  {s:'oi',mots:['voiture','poisson','étoile','armoire']},
  {s:'on',mots:['ballon','mouton','bonbon','pont']},
  {s:'an',mots:['éléphant','banane','maman','tambour']},
  {s:'in',mots:['lapin','moulin','matin','jardin']},
  {s:'ch',mots:['cheval','chèvre','chapeau','niche']},
  {s:'eu',mots:['fleur','feu','beurre','jeudi']},
  {s:'é',mots:['vélo','école','été','café']}
];
const TROUS=[
  {m:'banane',trou:3,l:'a'},{m:'cheval',trou:2,l:'e'},{m:'maison',trou:4,l:'s'},
  {m:'poule',trou:3,l:'l'},{m:'école',trou:2,l:'c'},{m:'voiture',trou:2,l:'i'},
  {m:'mouton',trou:1,l:'o'},{m:'tomate',trou:3,l:'a'}
];
const PHRASES=[
  {p:"Awa va à l'école avec son sac.", q:"Où va Awa ?", r:"à l'école", f:["au marché","à la maison"]},
  {p:"Le chat dort sous l'arbre.", q:"Où dort le chat ?", r:"sous l'arbre", f:["sur le toit","dans l'eau"]},
  {p:"Moussa mange une mangue mûre.", q:"Que mange Moussa ?", r:"une mangue", f:["une banane","du riz"]},
  {p:"La poule a trois petits poussins.", q:"Combien de poussins ?", r:"trois", f:["deux","cinq"]},
  {p:"Fatou porte un seau d'eau sur la tête.", q:"Que porte Fatou ?", r:"un seau d'eau", f:["un sac de riz","un panier"]}
];
const PRENOMS=['Awa','Fatou','Issouf','Moussa','Ketsia','Salif','Aminata','Boukary'];
const OBJETS=[{n:'mangues',e:'🥭'},{n:'bananes',e:'🍌'},{n:'arachides',e:'🥜'},{n:'cahiers',e:'📒'},{n:'œufs',e:'🥚'},{n:'ballons',e:'⚽'},{n:'poussins',e:'🐥'},{n:'fleurs',e:'🌼'}];

function deMot(m){ return /^[aeiouéèêœyh]/i.test(m) ? 'd’'+m : 'de '+m; }
function choixNb(ans, lo, hi, n, exclus){
  n=n||3; const s=new Set([ans]); const ex=new Set(exclus||[]);
  let garde=0;
  while(s.size<n && garde++<300){
    let v=ans+pick([-3,-2,-1,1,2,3,10,-10]);
    if(v>=lo && v<=hi && !ex.has(v)) s.add(v);
  }
  return mel([...s]).map(v=>({t:String(v),v:v}));
}
function choixMots(bon, bassin, n){
  n=n||3; const s=new Set([bon]); let garde=0;
  while(s.size<n && garde++<200) s.add(pick(bassin));
  return mel([...s]).map(v=>({t:v,v:v}));
}
function choixLettres(bonne, n){
  n=n||3; const s=new Set([bonne]); let garde=0;
  while(s.size<n && garde++<200) s.add(pick(SONS).l);
  return mel([...s]).map(l=>({t:l.toUpperCase()+'  '+l, v:l}));
}
const vEmo=(e,n)=>({t:'emojis',e:e,n:n});

/* --- les savoirs --- */
const SAVOIRS={

/* ---------- LECTURE CP1 ---------- */
'son-lettre':{dom:'lecture',nom:'Les sons et les lettres',
  lecon:{titre:'Chaque lettre chante un son',
    lignes:["Écoute bien. La lettre M chante mmmm, comme dans maman.",
            "La lettre A chante aaaa, comme dans ananas.",
            "Je vais te faire écouter un son, et tu me montres la lettre qui chante comme ça."],
    demo:[
    {texte:'Chaque lettre chante un son. La lettre M chante mmmm.', grand:{fort:'M'}},
    {texte:'Comme au début de maman : mmmaman.', grand:{fort:'m',apres:'aman'}, humeur:'montre'},
    {texte:'La lettre A chante aaaa, comme dans ananas.', grand:{fort:'a',apres:'nanas'}, humeur:'montre'},
    {texte:'Je te fais écouter un son, et tu me montres la lettre qui chante comme ça.', grand:{avant:'👂  ',fort:'?'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'M  A'}},
  technique:'Dis le mot tout doucement en traînant sur le tout début, et écoute seulement ce premier son. C’est lui qui te donne la lettre.',
  gen(o){
    const s=pick(SONS);
    return {
      consigne:'Quelle lettre entends-tu au début de « '+s.mot+' » ?',
      voix:'Écoute : '+s.son+'. Comme dans '+s.mot+'. Quelle lettre fait ce son ?',
      visuel:{t:'mot',v:'👂  '+s.mot},
      type:'lettre', reponse:s.l, alias:ALIAS_LETTRE[s.l]||[s.l],
      choix:choixLettres(s.l, o&&o.facile?2:3),
      indice:'Pense au mot '+s.mot+'. '+s.mot+' commence par ce son.',
      explication:'C’est la lettre '+s.l.toUpperCase()+'. '+s.mot[0].toUpperCase()+s.mot.slice(1)+' commence par '+s.l.toUpperCase()+'.'
    };
  }},

'syllabe':{dom:'lecture',nom:'Lire des syllabes',
  lecon:{titre:'Deux lettres, une syllabe',
    lignes:["Quand M rencontre A, ça fait MA. Mmm… aaa… MA !",
            "Quand L rencontre I, ça fait LI. Lll… iii… LI !",
            "À toi maintenant. On lit doucement, puis on dit la syllabe."],
    demo:[
    {texte:'Quand M rencontre A, ça fait MA.', assemble:{a:'M',b:'A',mot:'MA'}},
    {texte:'Quand L rencontre I, ça fait LI.', assemble:{a:'L',b:'I',mot:'LI'}, humeur:'montre'},
    {texte:'On lit doucement, puis on dit la syllabe d’un seul coup.', assemble:{a:'P',b:'O',mot:'PO'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'MA  LI'}},
  technique:'Je lis la première lettre, je lis la deuxième, et je colle les deux sans m’arrêter : mmm… aaa… ma.',
  gen(o){
    const sy=pick(SYLLABES);
    if(MICRO_OK && Math.random()<.5){
      return {
        consigne:'Lis cette syllabe à voix haute.',
        voix:'Regarde bien. Lis cette syllabe à voix haute, puis appuie sur le micro.',
        visuel:{t:'texte',v:sy.toUpperCase()+'  '+sy},
        type:'mot', reponse:sy, choix:[],
        indice:'Dis le son de la première lettre, puis celui de la deuxième, et colle-les.',
        explication:'On lit '+sy+'.'
      };
    }
    const sy2=pick(SYLLABES);
    return {
      consigne:'Touche la syllabe « '+sy+' ».',
      voix:'Trouve la syllabe '+sy+'. Touche-la.',
      visuel:{t:'emoji-geant',v:'👆'},
      type:'mot', reponse:sy,
      choix:(()=>{const st=new Set([sy,sy2]); let g=0; while(st.size<3&&g++<200) st.add(pick(SYLLABES)); return mel([...st]).map(v=>({t:v,v:v}));})(),
      indice:'Cherche la syllabe qui commence par le son '+sy[0]+'.',
      explication:'C’est '+sy+'.'
    };
  }},

'mot-image':{dom:'lecture',nom:'Reconnaître des mots',
  lecon:{titre:'Le mot et son image',
    lignes:["Je te montre une image, et tu me dis le mot.",
            "Regarde, écoute, puis réponds avec le micro ou avec les boutons."],
    demo:[
    {texte:'Je te montre une image, et tu me dis le mot.', grand:{fort:'🏠'}},
    {texte:'Celle-ci, c’est une maison.', grand:{avant:'🏠  ',fort:'maison'}, humeur:'montre'},
    {texte:'Et celle-là, c’est une mangue.', grand:{avant:'🥭  ',fort:'mangue'}, humeur:'montre'},
    {texte:'Regarde l’image, dis ce que tu vois, puis cherche le mot qui lui ressemble.', grand:{fort:'🐟 ?'}, humeur:'bravo'}
  ],
    visuel:{t:'emoji-geant',v:'🏠'}},
  technique:'Regarde bien l’image et dis tout haut ce que tu vois. Puis cherche le mot qui commence par le même son.',
  gen(o){
    const m=pick(MOTS);
    return {
      consigne:'Quel est ce mot ?',
      voix:'Regarde cette image. Quel est ce mot ?',
      visuel:{t:'emoji-geant',v:m.e},
      type:'mot', reponse:m.m,
      choix:choixMots(m.m, MOTS.map(x=>x.m), o&&o.facile?2:3),
      indice:'Regarde bien l’image et dis ce que tu vois.',
      explication:'C’est le mot '+m.m+'.'
    };
  }},

'premiere-lettre':{dom:'lecture',nom:'La première lettre',
  lecon:{titre:'Par quelle lettre ça commence ?',
    lignes:["Maison commence par mmm, donc par la lettre M.",
            "Banane commence par be, donc par la lettre B.",
            "Je dis un mot, tu me donnes sa première lettre."],
    demo:[
    {texte:'Maison commence par mmm, donc par la lettre M.', grand:{fort:'M',apres:'aison'}},
    {texte:'Banane commence par be, donc par la lettre B.', grand:{fort:'B',apres:'anane'}, humeur:'montre'},
    {texte:'On répète le mot en traînant sur le début, et on entend sa première lettre.', grand:{fort:'?',apres:'...'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'Maison'}},
  technique:'Répète le mot en traînant bien sur son début, comme si tu chantais. Ce son que tu traînes, c’est la première lettre.',
  gen(o){
    const m=pick(MOTS.filter(x=>/^[a-zA-Zàéèêç]/.test(x.m)));
    const l=norm(m.m)[0];
    return {
      consigne:'Par quelle lettre commence « '+m.m+' » ?',
      voix:'Le mot est '+m.m+'. '+m.m+'. Par quelle lettre commence ce mot ?',
      visuel:{t:'emoji-geant',v:m.e},
      type:'lettre', reponse:l, alias:ALIAS_LETTRE[l]||[l],
      choix:choixLettres(l, o&&o.facile?2:3),
      indice:'Répète le mot tout doucement : '+m.m+'. Quel son entends-tu au début ?',
      explication:m.m+' commence par la lettre '+l.toUpperCase()+'.'
    };
  }},

/* ---------- LECTURE CP2 ---------- */
'son-complexe':{dom:'lecture',nom:'Les sons de deux lettres',
  lecon:{titre:'Deux lettres, un seul son',
    lignes:["O et U ensemble font ou, comme dans poule.",
            "O et I ensemble font oi, comme dans voiture.",
            "C et H ensemble font ch, comme dans cheval.",
            "Je te donne un son, et tu trouves le mot qui le contient."],
    demo:[
    {texte:'Deux lettres peuvent faire un seul son. O et U font ou.', assemble:{a:'o',b:'u',mot:'ou'}},
    {texte:'Comme dans poule : p-ou-le.', grand:{avant:'p',fort:'ou',apres:'le'}, humeur:'montre'},
    {texte:'O et I font oi, comme dans voiture.', grand:{avant:'v',fort:'oi',apres:'ture'}, humeur:'montre'},
    {texte:'C et H font ch, comme dans cheval.', grand:{fort:'ch',apres:'eval'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'OU  OI  CH'}},
  technique:'Lis chaque mot tout bas et écoute avec tes oreilles. Quand tu entends le son, tape une fois sur la table.',
  gen(o){
    const g=pick(SONS2);
    const bon=pick(g.mots);
    const autres=SONS2.filter(x=>x.s!==g.s).flatMap(x=>x.mots).filter(m=>!g.mots.includes(m));
    return {
      consigne:'Dans quel mot entends-tu le son « '+g.s+' » ?',
      voix:'Écoute le son '+g.s+'. Dans quel mot entends-tu ce son ?',
      visuel:{t:'emoji-geant',v:'👂'},
      type:'mot', reponse:bon,
      choix:choixMots(bon, autres, o&&o.facile?2:3),
      indice:'Lis chaque mot à voix basse et écoute si le son '+g.s+' est dedans.',
      explication:'Dans '+bon+', on entend bien '+g.s+'.'
    };
  }},

'syllabes-compter':{dom:'lecture',nom:'Compter les syllabes',
  lecon:{titre:'On frappe les syllabes',
    lignes:["Ba-na-ne : on frappe trois fois dans les mains. Banane a trois syllabes.",
            "Mou-ton : deux fois. Mouton a deux syllabes.",
            "À toi : frappe dans tes mains et compte."],
    demo:[
    {texte:'Pour compter les syllabes, on frappe dans ses mains à chaque morceau.', grand:{avant:'ba - na - ne'}},
    {texte:'Ba… na… ne. Trois frappes, trois syllabes.', objets:{e:'👏',n:3,compte:true}, humeur:'montre'},
    {texte:'Mou… ton. Deux frappes, deux syllabes.', objets:{e:'👏',n:2,compte:true}, humeur:'montre'},
    {texte:'Chat. Une seule frappe, une seule syllabe.', objets:{e:'👏',n:1,compte:true}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'ba-na-ne'}},
  technique:'Pose ta main sous ton menton et dis le mot. Chaque fois que ton menton pousse ta main, c’est une syllabe.',
  gen(o){
    const w=pick(SYL_MOTS);
    return {
      consigne:'Combien de syllabes dans « '+w.m+' » ?',
      voix:'Le mot est '+w.m+'. Frappe dans tes mains et dis combien de syllabes.',
      visuel:{t:'mot',v:w.m},
      type:'nombre', reponse:w.n,
      choix:choixNb(w.n,1,4,3),
      indice:'Dis le mot lentement, en frappant une fois par morceau.',
      explication:w.m+' a '+nf(w.n)+' syllabe'+(w.n>1?'s':'')+'.'
    };
  }},

'lire-mot':{dom:'lecture',nom:'Lire un mot',
  lecon:{titre:'Je lis tout seul',
    lignes:["On lit syllabe par syllabe, puis on dit le mot en entier.",
            "Che… val… CHEVAL !",
            "À toi. Lis à voix haute, puis appuie sur le micro."],
    demo:[
    {texte:'Pour lire un mot, on le coupe en morceaux.', grand:{avant:'che - val'}},
    {texte:'Che… val… CHEVAL !', assemble:{a:'che',b:'val',mot:'cheval'}, humeur:'bravo'},
    {texte:'Puis on le redit en entier, plus vite, sans s’arrêter.', grand:{fort:'cheval'}, humeur:'montre'}
  ],
    visuel:{t:'mot',v:'che-val'}},
  technique:'Coupe le mot en morceaux avec ton doigt. Lis chaque morceau, puis redis le mot en entier, plus vite.',
  gen(o){
    const m=pick(MOTS);
    if(MICRO_OK){
      return {
        consigne:'Lis ce mot à voix haute.',
        voix:'Lis ce mot à voix haute, puis appuie sur le micro.',
        visuel:{t:'mot',v:m.m},
        type:'mot', reponse:m.m, choix:[],
        indice:'Coupe le mot en syllabes et lis-les l’une après l’autre.',
        explication:'Ce mot est '+m.m+'.'
      };
    }
    return {
      consigne:'Touche le mot « '+m.m+' ».',
      voix:'Trouve le mot '+m.m+'.',
      visuel:{t:'emoji-geant',v:'👆'},
      type:'mot', reponse:m.m, choix:choixMots(m.m, MOTS.map(x=>x.m),3),
      indice:'Regarde la première lettre du mot que tu cherches.',
      explication:'C’est '+m.m+'.'
    };
  }},

'lettre-manquante':{dom:'lecture',nom:'La lettre qui manque',
  lecon:{titre:'Il manque une lettre',
    lignes:["Regarde : ba-na-ne. Si j’enlève une lettre, il reste ba_ane.",
            "La lettre qui manque est le N.",
            "À toi de trouver la lettre qui manque."],
    demo:[
    {texte:'Regarde ce mot : il manque une lettre.', grand:{avant:'ba',fort:'_',apres:'ane'}},
    {texte:'Je dis le mot lentement : ba… na… ne.', grand:{avant:'ba - na - ne'}, humeur:'montre'},
    {texte:'J’entends un nnn au milieu. C’est la lettre N.', grand:{avant:'ba',fort:'n',apres:'ane'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'ba_ane'}},
  technique:'Dis le mot lentement en touchant chaque lettre. Là où ta bouche fait un son que tu ne vois pas écrit, c’est la lettre qui manque.',
  gen(o){
    const t=pick(TROUS);
    const tr=t.m.split(''); tr[t.trou]='_';
    return {
      consigne:'Quelle lettre manque ?',
      voix:'Le mot est '+t.m+'. Quelle lettre manque dans ce mot ?',
      visuel:{t:'mot',v:tr.join('')},
      type:'lettre', reponse:t.l, alias:ALIAS_LETTRE[t.l]||[t.l],
      choix:choixLettres(t.l, o&&o.facile?2:3),
      indice:'Dis le mot '+t.m+' lentement et écoute le son qui manque.',
      explication:'Le mot s’écrit '+t.m+'. La lettre qui manque est le '+t.l.toUpperCase()+'.'
    };
  }},

'phrase':{dom:'lecture',nom:'Comprendre une phrase',
  lecon:{titre:'Lire et comprendre',
    lignes:["Je te lis une phrase. Écoute bien, parce qu’après je pose une question.",
            "Lire, ce n’est pas seulement dire les mots : c’est comprendre."],
    demo:[
    {texte:'Lire, ce n’est pas seulement dire les mots : c’est comprendre.', grand:{fort:'📖'}},
    {texte:'Awa va à l’école avec son sac.', grand:{avant:'Awa va à l’école'}, humeur:'montre'},
    {texte:'Si je demande : où va Awa ? La réponse est dans la phrase.', grand:{avant:'Awa va à ',fort:'l’école'}, humeur:'bravo'}
  ],
    visuel:{t:'phrase',v:'Awa va à l’école.'}},
  technique:'Relis la phrase et cherche le petit mot de la question : où, qui, quoi. La réponse est juste à côté.',
  gen(o){
    const p=pick(PHRASES);
    return {
      consigne:p.q,
      voix:p.p+' '+p.q,
      visuel:{t:'phrase',v:p.p},
      type:'mot', reponse:p.r,
      choix:mel([p.r].concat(p.f.slice(0, o&&o.facile?1:2))).map(v=>({t:v,v:v})),
      indice:'Relis la phrase : la réponse est cachée dedans.',
      explication:'La réponse est : '+p.r+'.'
    };
  }},

/* ---------- CALCUL CP1 ---------- */
'compter':{dom:'calcul',nom:'Compter',
  lecon:{titre:'Je compte un par un',
    lignes:["On touche chaque objet avec le doigt, et on compte : un, deux, trois.",
            "Le dernier nombre que tu dis, c’est la quantité.",
            "À toi de compter."],
    demo:[
    {texte:'Pour compter, on touche chaque chose une fois, et une seule fois.', objets:{e:'🥭',n:4}},
    {texte:'Un… deux… trois… quatre.', objets:{e:'🥭',n:4,compte:true}, humeur:'montre'},
    {texte:'Le dernier nombre que j’ai dit, c’est quatre. Alors il y a quatre mangues.', objets:{e:'🥭',n:4,compte:true}, humeur:'bravo'}
  ],
    visuel:vEmo('🥭',4)},
  technique:'Touche chaque image avec ton doigt, et dis un nombre à chaque fois que tu touches. Le dernier nombre que tu dis, c’est la réponse.',
  gen(o){
    const ob=pick(OBJETS), n=rnd(3, o&&o.facile?6:10);
    return {
      consigne:'Combien y a-t-il '+deMot(ob.n)+' ?',
      voix:'Compte les '+ob.n+'. Combien y en a-t-il ?',
      visuel:vEmo(ob.e,n),
      type:'nombre', reponse:n, choix:choixNb(n,1,12,3),
      indice:'Touche chaque image avec ton doigt et compte à voix haute.',
      explication:'Il y a '+nf(n)+' '+ob.n+'.'
    };
  }},

'lire-nombre':{dom:'calcul',nom:'Lire les nombres',
  lecon:{titre:'Lire un nombre écrit',
    lignes:["Quarante-sept s’écrit quatre, puis sept.",
            "Le premier chiffre dit les dizaines, le deuxième dit les unités.",
            "Je t’écris un nombre, et tu me le lis."],
    demo:[
    {texte:'Un nombre à deux chiffres se lit en deux morceaux.', grand:{fort:'47'}},
    {texte:'Le premier chiffre dit les paquets de dix : quatre paquets, quarante.', grand:{fort:'4',apres:'7'}, humeur:'montre'},
    {texte:'Le deuxième dit ce qui reste tout seul : sept.', grand:{avant:'4',fort:'7'}, humeur:'montre'},
    {texte:'Quarante… sept. Quarante-sept.', grand:{fort:'47'}, humeur:'bravo'}
  ],
    visuel:{t:'nombre',v:'47'}},
  technique:'Cache le deuxième chiffre avec ton doigt. Le premier dit les paquets de dix. Puis découvre le deuxième : il dit ce qui reste.',
  gen(o){
    const n=rnd(10, o&&o.facile?39:69);
    if(MICRO_OK && Math.random()<.5){
      return {
        consigne:'Lis ce nombre à voix haute.',
        voix:'Lis ce nombre à voix haute, puis appuie sur le micro.',
        visuel:{t:'nombre',v:String(n)},
        type:'nombre', reponse:n, choix:[],
        indice:'Regarde le premier chiffre : c’est le nombre de dizaines.',
        explication:'Ce nombre se lit '+nf(n)+'.'
      };
    }
    const faux=new Set([n]);
    while(faux.size<3){ const v=rnd(10,69); if(v!==n) faux.add(v); }
    return {
      consigne:'Touche le nombre « '+nf(n)+' ».',
      voix:'Trouve le nombre '+nf(n)+'.',
      visuel:{t:'emoji-geant',v:'👆'},
      type:'nombre', reponse:n,
      choix:mel([...faux]).map(v=>({t:String(v),v:v})),
      indice:nf(n)+' commence par '+String(n)[0]+' dizaines.',
      explication:nf(n)+' s’écrit '+n+'.'
    };
  }},

'comparer':{dom:'calcul',nom:'Comparer des nombres',
  lecon:{titre:'Plus grand, plus petit',
    lignes:["Pour comparer, on regarde d’abord les dizaines.",
            "Trente-deux a trois dizaines, vingt-trois n’en a que deux. Donc trente-deux est plus grand.",
            "À toi de comparer."],
    demo:[
    {texte:'Pour comparer, on regarde d’abord les dizaines : les paquets de dix.', grand:{avant:'32   et   23'}},
    {texte:'Trente-deux a trois dizaines. Vingt-trois n’en a que deux.', grand:{fort:'3',apres:'2   et   2 3'}, humeur:'montre'},
    {texte:'Trois paquets, c’est plus que deux paquets. Donc trente-deux est plus grand.', grand:{fort:'32',apres:' > 23'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'32  &gt;  23'}},
  technique:'Regarde d’abord le chiffre de gauche. Celui qui a le plus grand chiffre de gauche est le plus grand. S’ils sont pareils, regarde le chiffre de droite.',
  gen(o){
    let a=rnd(2,69), b=rnd(2,69); if(a===b) b=a+rnd(1,9);
    const grand=Math.random()<.6;
    const rep=grand?Math.max(a,b):Math.min(a,b);
    return {
      consigne:'Quel nombre est le plus '+(grand?'grand':'petit')+' ?',
      voix:'Regarde ces deux nombres. Quel nombre est le plus '+(grand?'grand':'petit')+' ?',
      visuel:{t:'calcul',v:a+'  ·  '+b},
      type:'nombre', reponse:rep,
      choix:mel([a,b]).map(v=>({t:String(v),v:v})),
      indice:'Compare d’abord le chiffre des dizaines.',
      explication:Math.max(a,b)+' est plus grand que '+Math.min(a,b)+'.'
    };
  }},

'addition':{dom:'calcul',nom:'Additionner jusqu’à 10',
  lecon:{titre:'Additionner, c’est mettre ensemble',
    lignes:["Trois jetons, et encore quatre jetons. Je compte tout : un, deux, trois, quatre, cinq, six, sept.",
            "Trois plus quatre font sept.",
            "À toi. Tu peux compter les jetons."],
    demo:[
    {texte:'Trois jetons ici.', objets:{e:'🔵',n:3}},
    {texte:'Et encore quatre jetons.', objets:{e:'🔵',n:7,nouveaux:4}, humeur:'montre'},
    {texte:'Je compte tout : un, deux, trois, quatre, cinq, six, sept.', objets:{e:'🔵',n:7,compte:true}},
    {texte:'Trois plus quatre font sept.', objets:{e:'🔵',n:7}, humeur:'bravo'}
  ],
    visuel:{t:'jetons',g:[{n:3},{n:4,b:true}]}},
  technique:'Garde le plus grand nombre dans ta tête, puis ajoute l’autre un par un sur tes doigts, sans repartir de zéro.',
  gen(o){
    const max=o&&o.facile?6:10;
    const a=rnd(1,max-1), b=rnd(1,max-a);
    return {
      consigne:'Combien font '+a+' + '+b+' ?',
      voix:'Combien font '+nf(a)+' plus '+nf(b)+' ?',
      visuel:{t:'jetons',g:[{n:a},{n:b,b:true}]},
      type:'nombre', reponse:a+b, choix:choixNb(a+b,0,12,3),
      indice:'Compte tous les jetons, les orange et les bleus ensemble.',
      explication:nf(a)+' plus '+nf(b)+' font '+nf(a+b)+'.'
    };
  }},

'suite':{dom:'calcul',nom:'Les nombres qui suivent',
  lecon:{titre:'La file des nombres',
    lignes:["Les nombres se suivent toujours dans le même ordre.",
            "Après sept vient huit, après huit vient neuf.",
            "Trouve le nombre qui manque."],
    demo:[
    {texte:'Les nombres se suivent toujours dans le même ordre.', grand:{avant:'7  8  9  ?'}},
    {texte:'Après sept vient huit. Après huit vient neuf.', grand:{avant:'7  8  ',fort:'9',apres:'  ?'}, humeur:'montre'},
    {texte:'Et après neuf vient dix.', grand:{avant:'7  8  9  ',fort:'10'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'7 · 8 · 9 · ?'}},
  technique:'Récite les nombres à voix haute en continuant, exactement comme quand tu comptes tes billes.',
  gen(o){
    const s=rnd(1,o&&o.facile?15:60);
    const env=Math.random()<.3;
    const serie=env?[s+3,s+2,s+1]:[s,s+1,s+2];
    const rep=env?s:s+3;
    return {
      consigne:'Quel nombre vient après ?',
      voix:'Regarde cette suite : '+serie.map(nf).join(', ')+'. Quel nombre vient après ?',
      visuel:{t:'calcul',v:serie.join(' · ')+' · ?'},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,80,3,serie),
      indice:'Récite les nombres à voix haute en continuant la suite.',
      explication:'Après '+nf(serie[2])+' vient '+nf(rep)+'.'
    };
  }},

/* ---------- CALCUL CP2 ---------- */
'addition2':{dom:'calcul',nom:'Additionner jusqu’à 100',
  lecon:{titre:'J’additionne les dizaines et les unités',
    lignes:["Pour trente-quatre plus vingt-cinq, j’additionne d’abord les dizaines : trente et vingt font cinquante.",
            "Ensuite les unités : quatre et cinq font neuf.",
            "Cinquante et neuf : cinquante-neuf.",
            "À toi d’essayer."],
    demo:[
    {texte:'Pour trente-quatre plus vingt-cinq, on coupe en deux morceaux.', grand:{avant:'34 + 25'}},
    {texte:'D’abord les dizaines : trente et vingt font cinquante.', grand:{fort:'30 + 20 = 50'}, humeur:'montre'},
    {texte:'Ensuite les unités : quatre et cinq font neuf.', grand:{fort:'4 + 5 = 9'}, humeur:'montre'},
    {texte:'On remet les deux morceaux ensemble : cinquante et neuf, cinquante-neuf.', grand:{fort:'59'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'34 + 25 = 59'}},
  technique:'Additionne d’abord les dizaines entre elles, puis les unités entre elles, et remets les deux morceaux ensemble.',
  gen(o){
    let a,b;
    if(o&&o.facile){ a=rnd(10,40); b=rnd(1,9); }
    else { a=rnd(11,60); b=rnd(10,100-a); }
    return {
      consigne:'Combien font '+a+' + '+b+' ?',
      voix:'Calcule '+nf(a)+' plus '+nf(b)+'.',
      visuel:{t:'calcul',v:a+' + '+b+' = ?'},
      type:'nombre', reponse:a+b, choix:choixNb(a+b,0,110,3),
      indice:'Additionne d’abord les dizaines, puis les unités.',
      explication:a+' plus '+b+' font '+(a+b)+'.'
    };
  }},

'soustraction':{dom:'calcul',nom:'Soustraire',
  lecon:{titre:'Soustraire, c’est enlever',
    lignes:["J’ai dix-sept mangues, j’en donne cinq. Il m’en reste douze.",
            "On enlève d’abord les unités, puis les dizaines.",
            "À toi."],
    demo:[
    {texte:'J’ai dix-sept mangues.', objets:{e:'🥭',n:9}},
    {texte:'J’en donne cinq. Regarde-les partir.', objets:{e:'🥭',n:9,barres:5}, humeur:'montre'},
    {texte:'Il en reste quatre ici. Soustraire, c’est enlever.', objets:{e:'🥭',n:4,compte:true}},
    {texte:'Avec les grands nombres, on enlève d’abord les unités, puis les dizaines.', grand:{avant:'17 − 5 = ',fort:'12'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'17 − 5 = 12'}},
  technique:'Pars du grand nombre et recule : d’abord les dizaines, ensuite les unités. Comme si tu descendais un escalier.',
  gen(o){
    const a=o&&o.facile?rnd(5,19):rnd(20,99);
    const b=o&&o.facile?rnd(1,5):rnd(2,Math.min(30,a-1));
    return {
      consigne:'Combien font '+a+' − '+b+' ?',
      voix:'Calcule '+nf(a)+' moins '+nf(b)+'.',
      visuel:{t:'calcul',v:a+' − '+b+' = ?'},
      type:'nombre', reponse:a-b, choix:choixNb(a-b,0,110,3),
      indice:'Part de '+a+' et recule de '+b+'.',
      explication:a+' moins '+b+' font '+(a-b)+'.'
    };
  }},

'dizaines':{dom:'calcul',nom:'Dizaines et unités',
  lecon:{titre:'Dizaines et unités',
    lignes:["Dans quarante-sept, il y a quatre dizaines et sept unités.",
            "Le premier chiffre compte les paquets de dix, le deuxième compte ce qui reste.",
            "À toi."],
    demo:[
    {texte:'Voici vingt-cinq jetons. On va les ranger en paquets de dix.', objets:{e:'🔵',n:10}},
    {texte:'Un paquet de dix. Deux paquets de dix.', piles:[{nom:'paquet 1',e:'🔵',n:10},{nom:'paquet 2',e:'🔵',n:10}], humeur:'montre'},
    {texte:'Et il reste cinq jetons tout seuls.', piles:[{nom:'2 dizaines',e:'🔵',n:10},{nom:'5 unités',e:'🟡',n:5,seuls:5}], humeur:'montre'},
    {texte:'Deux dizaines et cinq unités : ça s’écrit vingt-cinq.', grand:{fort:'25'}, humeur:'bravo'}
  ],
    visuel:{t:'nombre',v:'47'}},
  technique:'Le chiffre de gauche compte les paquets de dix. Le chiffre de droite compte ce qui reste tout seul, sans paquet.',
  gen(o){
    const n=rnd(21,99), diz=Math.random()<.6;
    const rep=diz?Math.floor(n/10):n%10;
    return {
      consigne:'Dans '+n+', combien y a-t-il '+(diz?'de dizaines':'d’unités')+' ?',
      voix:'Regarde le nombre '+nf(n)+'. Combien y a-t-il '+(diz?'de dizaines':'d’unités')+' ?',
      visuel:{t:'nombre',v:String(n)},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,9,3),
      indice:diz?'Regarde le chiffre de gauche.':'Regarde le chiffre de droite.',
      explication:'Dans '+n+' il y a '+Math.floor(n/10)+' dizaines et '+(n%10)+' unités.'
    };
  }},

'double':{dom:'calcul',nom:'Doubles et moitiés',
  lecon:{titre:'Le double et la moitié',
    lignes:["Le double de quatre, c’est quatre plus quatre : huit.",
            "La moitié de huit, c’est quatre : on partage en deux parts égales.",
            "À toi."],
    demo:[
    {texte:'Le double, c’est le même nombre deux fois. Voici quatre jetons.', objets:{e:'🟠',n:4}},
    {texte:'J’en remets quatre autres, exactement pareil.', objets:{e:'🟠',n:8,nouveaux:4}, humeur:'montre'},
    {texte:'Quatre et quatre font huit. Le double de quatre, c’est huit.', objets:{e:'🟠',n:8,compte:true}, humeur:'bravo'},
    {texte:'La moitié, c’est le contraire : on partage en deux parts égales.', piles:[{nom:'',e:'🟠',n:4},{nom:'',e:'🟠',n:4}], humeur:'montre'}
  ],
    visuel:{t:'calcul',v:'4 + 4 = 8'}},
  technique:'Le double, c’est le même nombre ajouté deux fois. La moitié, c’est partager en deux parts bien égales.',
  gen(o){
    const dbl=Math.random()<.6;
    if(dbl){ const n=rnd(2, o&&o.facile?6:20);
      return {consigne:'Quel est le double de '+n+' ?', voix:'Quel est le double de '+nf(n)+' ?',
        visuel:{t:'calcul',v:n+' + '+n+' = ?'}, type:'nombre', reponse:n*2, choix:choixNb(n*2,0,50,3),
        indice:'Le double, c’est '+n+' plus '+n+'.', explication:'Le double de '+n+' est '+(n*2)+'.'};
    }
    const m=rnd(2, o&&o.facile?6:15);
    return {consigne:'Quelle est la moitié de '+(m*2)+' ?', voix:'Quelle est la moitié de '+nf(m*2)+' ?',
      visuel:{t:'calcul',v:'½ de '+(m*2)+' = ?'}, type:'nombre', reponse:m, choix:choixNb(m,0,30,3),
      indice:'Partage '+(m*2)+' en deux parts égales.', explication:'La moitié de '+(m*2)+' est '+m+'.'};
  }},

'probleme':{dom:'calcul',nom:'Petits problèmes',
  lecon:{titre:'Lire un problème',
    lignes:["Dans un problème, on cherche ce qui se passe : est-ce qu’on ajoute, ou est-ce qu’on enlève ?",
            "Si on donne ou si on perd, on enlève. Si on reçoit ou si on met ensemble, on ajoute.",
            "Écoute bien l’histoire, puis réponds."],
    demo:[
    {texte:'Dans un problème, cherche le mot qui dit ce qui se passe.', grand:{fort:'🤔'}},
    {texte:'Donne, mange, perd, casse : il y en a moins. On enlève.', objets:{e:'🥭',n:6,barres:2}, humeur:'montre'},
    {texte:'Reçoit, achète, trouve, encore : il y en a plus. On ajoute.', objets:{e:'🥭',n:8,nouveaux:2}, humeur:'montre'},
    {texte:'C’est ce mot-là qui te dit quoi faire. Rien d’autre.', grand:{fort:'donne ? reçoit ?'}, humeur:'bravo'}
  ],
    visuel:{t:'emoji-geant',v:'🤔'}},
  technique:'Cherche le mot qui dit ce qui se passe. Donne, perd, mange : on enlève. Reçoit, achète, ensemble : on ajoute.',
  gen(o){
    const p=pick(PRENOMS), ob=pick(OBJETS);
    const elle=['Awa','Fatou','Ketsia','Aminata'].includes(p);
    const t=rnd(1,3);
    let texte, rep;
    if(t===1){ const a=rnd(8,o&&o.facile?15:40), b=rnd(2,Math.min(9,a-1));
      texte=p+' a '+a+' '+ob.n+'. '+(elle?'Elle':'Il')+' en donne '+b+' à son ami. Combien lui en reste-t-il ?'; rep=a-b;
    } else if(t===2){ const a=rnd(5,o&&o.facile?12:30), b=rnd(3,o&&o.facile?8:25);
      texte='Dans la classe il y a '+a+' filles et '+b+' garçons. Combien y a-t-il d’élèves en tout ?'; rep=a+b;
    } else { const a=rnd(4,o&&o.facile?10:25), b=rnd(2,9);
      texte=p+' avait '+a+' '+ob.n+'. Sa maman lui en donne '+b+' de plus. Combien en a-t-'+(elle?'elle':'il')+' maintenant ?'; rep=a+b;
    }
    return {
      consigne:'Trouve la réponse.',
      voix:texte,
      visuel:{t:'phrase',v:texte},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,80,3),
      indice:t===1?'On donne, donc on enlève.':'On met ensemble, donc on ajoute.',
      explication:'La réponse est '+rep+'.'
    };
  }},

'suite2':{dom:'calcul',nom:'Compter de 2 en 2, de 5 en 5, de 10 en 10',
  lecon:{titre:'Compter par bonds',
    lignes:["De dix en dix : dix, vingt, trente, quarante.",
            "De cinq en cinq : cinq, dix, quinze, vingt.",
            "Trouve le nombre qui vient après."],
    demo:[
    {texte:'On peut compter par bonds. De dix en dix : dix, vingt, trente.', grand:{avant:'10  20  30  ?'}},
    {texte:'À chaque bond, on ajoute dix. Après trente vient quarante.', grand:{avant:'10  20  30  ',fort:'40'}, humeur:'montre'},
    {texte:'De cinq en cinq : cinq, dix, quinze, vingt.', grand:{avant:'5  10  15  ',fort:'20'}, humeur:'montre'},
    {texte:'Regarde de combien on saute, puis fais le même saut.', grand:{fort:'+10  +5  +2'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'10 · 20 · 30 · ?'}},
  technique:'Regarde de combien on saute entre le premier et le deuxième nombre. Puis fais exactement le même saut.',
  gen(o){
    const pas=pick(o&&o.facile?[10,10,5]:[2,5,10]);
    const s=pas*rnd(1,Math.floor(70/pas));
    const serie=[s,s+pas,s+2*pas];
    const rep=s+3*pas;
    return {
      consigne:'Quel nombre vient après ?',
      voix:'On compte de '+nf(pas)+' en '+nf(pas)+'. '+serie.map(nf).join(', ')+'. Quel nombre vient après ?',
      visuel:{t:'calcul',v:serie.join(' · ')+' · ?'},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,120,3,serie),
      indice:'On ajoute '+pas+' à chaque fois.',
      explication:serie[2]+' plus '+pas+' font '+rep+'.'
    };
  }}
};


/* ============================================================
   Ce que le champion travaille en ce moment — niveau CP,
   relevé sur ses cahiers d'octobre 2026.
   ============================================================ */

const ACCENTS=[
  {m:'fenêtre',  trou:'fen_tre',  a:'ê'}, {m:'élève',    trou:'él_ve',    a:'è'},
  {m:'fête',     trou:'f_te',     a:'ê'}, {m:'père',     trou:'p_re',     a:'è'},
  {m:'étape',    trou:'_tape',    a:'é'}, {m:'éléphant', trou:'_léphant', a:'é'},
  {m:'téléphone',trou:'t_léphone',a:'é'}, {m:'vipère',   trou:'vip_re',   a:'è'},
  {m:'forêt',    trou:'for_t',    a:'ê'}, {m:'chèvre',   trou:'ch_vre',   a:'è'},
  {m:'école',    trou:'_cole',    a:'é'}, {m:'mère',     trou:'m_re',     a:'è'}
];
const AVEC_OU=[{m:'poule',e:'🐓'},{m:'tambour',e:'🥁'},{m:'kangourou',e:'🦘'},{m:'chou',e:'🥬'},
               {m:'bouche',e:'👄'},{m:'mouton',e:'🐑'},{m:'souris',e:'🐭'},{m:'genou',e:'🦵'}];
const SANS_OU=[{m:'chat',e:'🐈'},{m:'vélo',e:'🚲'},{m:'lune',e:'🌙'},{m:'banane',e:'🍌'},
               {m:'girafe',e:'🦒'},{m:'robot',e:'🤖'},{m:'tomate',e:'🍅'},{m:'sucette',e:'🍭'}];
const SYL_P=[{m:'poteau',s:'po',trou:'_teau'},{m:'parachute',s:'pa',trou:'_rachute'},
             {m:'pipe',s:'pi',trou:'_pe'},   {m:'puce',s:'pu',trou:'_ce'},
             {m:'pélican',s:'pé',trou:'_lican'},{m:'panier',s:'pa',trou:'_nier'},
             {m:'poche',s:'po',trou:'_che'}, {m:'pile',s:'pi',trou:'_le'}];
const SYL_L=[{m:'locomotive',s:'lo',trou:'_comotive'},{m:'lame',s:'la',trou:'_me'},
             {m:'lune',s:'lu',trou:'_ne'},  {m:'livre',s:'li',trou:'_vre'},
             {m:'luge',s:'lu',trou:'_ge'},  {m:'lapin',s:'la',trou:'_pin'},
             {m:'limace',s:'li',trou:'_mace'},{m:'loto',s:'lo',trou:'_to'}];
const VOYELLES_MOTS=[{m:'arbre',trou:'_rbre',v:'a',e:'🌳'},{m:'plume',trou:'pl_me',v:'u',e:'🪶'},
  {m:'girafe',trou:'g_rafe',v:'i',e:'🦒'},{m:'robot',trou:'rob_t',v:'o',e:'🤖'},
  {m:'tomate',trou:'t_mate',v:'o',e:'🍅'},{m:'lune',trou:'l_ne',v:'u',e:'🌙'},
  {m:'vélo',trou:'vél_',v:'o',e:'🚲'},{m:'banane',trou:'b_nane',v:'a',e:'🍌'}];
const COLLECTIONS=[
  {nom:'souris',e:'🐭'},{nom:'fromages',e:'🧀'},{nom:'poissons',e:'🐟'},{nom:'bananes',e:'🍌'},
  {nom:'sucettes',e:'🍭'},{nom:'ananas',e:'🍍'},{nom:'jouets',e:'🧸'},{nom:'tomates',e:'🍅'},
  {nom:'cailloux',e:'🪨'},{nom:'capsules',e:'🔘'},{nom:'étoiles',e:'⭐'},{nom:'crayons',e:'✏️'}
];
const FORMES=[{n:'carré',e:'🟥'},{n:'rond',e:'🔴'},{n:'triangle',e:'🔺'},{n:'rectangle',e:'🟫'}];

function deuxCollections(){
  const m=mel(COLLECTIONS.slice());
  return [m[0], m[1]];
}

/* ---------- LECTURE : ce qui a fait 0 sur 10 ---------- */

SAVOIRS['accents']={dom:'lecture',nom:'Les accents é, è, ê',
  lecon:{titre:'Trois accents, trois bouches',
    lignes:["Regarde ma bouche. Pour é, elle sourit : é, é, école.",
            "Pour è, elle s’ouvre grand : è, è, mère.",
            "Le ê porte un petit chapeau : ê, comme dans fête. On l’appelle le chapeau.",
            "Le é s’appelle l’accent aigu : il monte. Le è s’appelle l’accent grave : il descend."],
    demo:[
    {texte:'Voici la lettre e, toute seule, sans rien dessus.', grand:{fort:'e'}},
    {texte:'Je pose l’accent aigu dessus : é. Regarde, le trait monte vers la droite.', grand:{fort:'é'}, humeur:'montre'},
    {texte:'Maintenant l’accent grave : è. Le trait descend vers la droite.', grand:{fort:'è'}, humeur:'montre'},
    {texte:'Et le chapeau, sur le ê. On dirait un petit toit.', grand:{fort:'ê'}, humeur:'montre'},
    {texte:'Dans école, c’est un é. Dis-le : é… ta bouche sourit.', grand:{fort:'é',apres:'cole'}},
    {texte:'Dans mère, c’est un è. Dis-le : è… ta bouche s’ouvre grand.', grand:{avant:'m',fort:'è',apres:'re'}},
    {texte:'Et dans fête, c’est le chapeau.', grand:{avant:'f',fort:'ê',apres:'te'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'é  è  ê'}},
  technique:"Dis le mot tout haut. Si ta bouche sourit, c’est é. Si elle s’ouvre grand, c’est è ou ê. Et le chapeau du ê, on le voit, il est rond comme un toit.",
  gen(o){
    const w=pick(ACCENTS);
    /* La valeur porte le NOM de l'accent : é, è et ê se ressemblent trop une fois
       les accents enlevés, et les trois réponses passeraient pour justes. */
    const NOMS={'é':'aigu','è':'grave','ê':'chapeau'};
    const tous=[{t:'é',v:'aigu'},{t:'è',v:'grave'},{t:'ê',v:'chapeau'}];
    const bon=NOMS[w.a];
    const choix = o&&o.facile
      ? mel([tous.find(x=>x.v===bon), pick(tous.filter(x=>x.v!==bon))])
      : mel(tous.slice());
    return {
      consigne:'Quel accent manque dans ce mot ?',
      voix:'Le mot est '+w.m+'. '+w.m+'. Quel accent manque ?',
      visuel:{t:'mot',v:w.trou},
      type:'mot', reponse:bon,
      choix:choix,
      indice:'Écoute ta bouche quand tu dis '+w.m+'.',
      explication:'On écrit '+w.m+', avec un '+w.a+' : l’accent '+(bon==='chapeau'?'chapeau, le circonflexe':bon)+'.'
    };
  }};

SAVOIRS['son-ou']={dom:'lecture',nom:'Le son « ou »',
  lecon:{titre:'Le son ou',
    lignes:["O et U collés font ou. Ou, comme dans poule.",
            "Écoute : pou-le. Tam-bour. Kan-gou-rou. On entend ou dans chacun.",
            "Mais dans chat, dans vélo, dans lune, il n’y a pas de ou.",
            "Je vais te dire des mots, et tu me dis si tu entends ou."],
    demo:[
    {texte:'Voici deux lettres : o, et u.', assemble:{a:'o',b:'u'}},
    {texte:'Quand elles se touchent, elles ne font plus qu’un seul son : ou.', assemble:{a:'o',b:'u',mot:'ou'}, humeur:'bravo'},
    {texte:'Écoute dans poule : p… ou… le.', grand:{avant:'p',fort:'ou',apres:'le'}, humeur:'montre'},
    {texte:'Et dans tambour : tamb… ou… r.', grand:{avant:'tamb',fort:'ou',apres:'r'}, humeur:'montre'},
    {texte:'Mais dans chat, il n’y a pas de ou. Écoute : chat.', grand:{avant:'chat'}}
  ],
    visuel:{t:'texte',v:'OU'}},
  technique:"Dis le mot très lentement, en traînant : pouuule. Si ta bouche fait un rond et que ça chante ou, c’est qu’il y en a un.",
  gen(o){
    if(Math.random()<.5){
      const bon=pick(AVEC_OU);
      const faux=mel(SANS_OU.slice()).slice(0, o&&o.facile?1:2);
      return {
        consigne:'Dans quel mot entends-tu « ou » ?',
        voix:'Écoute bien. Dans quel mot entends-tu le son ou ?',
        visuel:{t:'emoji-geant',v:'👂'},
        type:'mot', reponse:bon.m,
        choix:mel([bon].concat(faux)).map(x=>({t:x.e+' '+x.m,v:x.m})),
        indice:'Dis chaque mot tout bas, et écoute si ça chante ou.',
        explication:'Dans '+bon.m+', on entend bien ou.'
      };
    }
    const oui=Math.random()<.5;
    const m=oui?pick(AVEC_OU):pick(SANS_OU);
    return {
      consigne:'Entends-tu « ou » dans ce mot ?',
      voix:'Le mot est '+m.m+'. '+m.m+'. Est-ce que tu entends ou ?',
      visuel:{t:'mot',v:m.e+'  '+m.m},
      type:'mot', reponse: oui?'oui':'non',
      choix:[{t:'✅ Oui',v:'oui'},{t:'❌ Non',v:'non'}],
      indice:'Redis le mot lentement : '+m.m.split('').join('-')+'.',
      explication: oui ? 'Oui ! Dans '+m.m+' on entend ou.' : 'Non. Dans '+m.m+', il n’y a pas de ou.'
    };
  }};

SAVOIRS['syllabe-p']={dom:'lecture',nom:'Les syllabes pa, pe, pi, po, pu',
  lecon:{titre:'P rencontre les voyelles',
    lignes:["P et A font pa. P et I font pi. P et O font po. P et U font pu.",
            "Écoute : po… teau. Poteau ! La première syllabe, c’est po.",
            "À toi : je te montre un mot à trou, tu trouves la syllabe qui manque."],
    demo:[
    {texte:'Je prends deux morceaux : po, et teau.', assemble:{a:'po',b:'teau'}},
    {texte:'Je les colle : po… teau… POTEAU !', assemble:{a:'po',b:'teau',mot:'poteau'}, humeur:'bravo'},
    {texte:'C’est la voyelle qui commande. P et a font pa.', assemble:{a:'p',b:'a',mot:'pa'}},
    {texte:'P et i font pi. P et o font po. P et u font pu.', assemble:{a:'p',b:'i',mot:'pi'}, humeur:'montre'}
  ],
    visuel:{t:'texte',v:'pa pe pi po pu'}},
  technique:"Dis le mot entier, puis coupe-le juste après le premier morceau : po-teau. Ce premier morceau, c’est la syllabe qui manque.",
  gen(o){
    const w=pick(SYL_P);
    const bassin=['pa','pi','po','pu','pé'].filter(x=>x!==w.s);   // pas de « pe » : il se confond avec « pé »
    const n=o&&o.facile?1:2;
    return {
      consigne:'Quelle syllabe manque ?',
      voix:'Le mot est '+w.m+'. '+w.m+'. Quelle syllabe manque au début ?',
      visuel:{t:'mot',v:w.trou},
      type:'mot', reponse:w.s,
      choix:mel([w.s].concat(mel(bassin).slice(0,n))).map(c=>({t:c,v:c})),
      indice:'Dis '+w.m+' en coupant après le premier morceau.',
      explication:'C’est '+w.s+'. Le mot s’écrit '+w.m+'.'
    };
  }};

SAVOIRS['syllabe-l']={dom:'lecture',nom:'Les syllabes la, li, lo, lu',
  lecon:{titre:'L rencontre les voyelles',
    lignes:["L et A font la. L et I font li. L et O font lo. L et U font lu.",
            "Lu… ne. Lune ! La première syllabe, c’est lu.",
            "À toi de trouver la syllabe du début."],
    demo:[
    {texte:'Je prends deux morceaux : lu, et ne.', assemble:{a:'lu',b:'ne'}},
    {texte:'Je les colle, sans m’arrêter entre les deux : lu… ne… LUNE !', assemble:{a:'lu',b:'ne',mot:'lune'}, humeur:'bravo'},
    {texte:'C’est la voyelle qui commande. Avec un a, ça fait la.', assemble:{a:'l',b:'a',mot:'la'}},
    {texte:'Avec un o, ça fait lo. Avec un i, li. Avec un u, lu.', assemble:{a:'l',b:'o',mot:'lo'}, humeur:'montre'}
  ],
    visuel:{t:'texte',v:'la li lo lu'}},
  technique:"Regarde la voyelle qui suit le L : avec un A ça fait la, avec un U ça fait lu. C’est la voyelle qui commande.",
  gen(o){
    const w=pick(SYL_L);
    const bassin=['la','le','li','lo','lu'].filter(x=>x!==w.s);
    const n=o&&o.facile?1:2;
    return {
      consigne:'Quelle syllabe manque ?',
      voix:'Le mot est '+w.m+'. '+w.m+'. Quelle syllabe manque au début ?',
      visuel:{t:'mot',v:w.trou},
      type:'mot', reponse:w.s,
      choix:mel([w.s].concat(mel(bassin).slice(0,n))).map(c=>({t:c,v:c})),
      indice:'Dis '+w.m+' doucement : '+w.s+'… puis la suite.',
      explication:'C’est '+w.s+'. Le mot s’écrit '+w.m+'.'
    };
  }};

SAVOIRS['voyelle-manquante']={dom:'lecture',nom:'La voyelle qui manque',
  lecon:{titre:'a, i, o, u',
    lignes:["Dans chaque mot il manque une voyelle : a, i, o ou u.",
            "Pl… me. Pour que ça fasse plume, il faut un U.",
            "Écoute bien le son au milieu du mot."],
    demo:[
    {texte:'Regarde ce mot : il manque une lettre au milieu.', grand:{avant:'pl',fort:'_',apres:'me'}},
    {texte:'J’essaie avec a : pla-me. Non, ça ne va pas.', grand:{avant:'pl',fort:'a',apres:'me'}},
    {texte:'J’essaie avec u : plu-me. PLUME ! C’est ça.', grand:{avant:'pl',fort:'u',apres:'me'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'pl_me'}},
  technique:"Essaie les quatre voyelles l’une après l’autre, à voix haute : pla-me, pli-me, plo-me, plu-me. Celle qui sonne juste, c’est la bonne.",
  gen(o){
    const w=pick(VOYELLES_MOTS);
    const bassin=['a','i','o','u'].filter(x=>x!==w.v);
    const n=o&&o.facile?1:2;
    return {
      consigne:'Quelle voyelle manque ?',
      voix:'Regarde l’image. Le mot est '+w.m+'. Quelle voyelle manque ?',
      visuel:{t:'mot',v:w.e+'  '+w.trou},
      type:'mot', reponse:w.v,
      choix:mel([w.v].concat(mel(bassin).slice(0,n))).map(c=>({t:c,v:c})),
      indice:'Dis le mot en traînant sur le trou.',
      explication:'Le mot s’écrit '+w.m+', avec un '+w.v+'.'
    };
  }};

/* ---------- CALCUL : la comparaison, là où il a eu 2,5 sur 10 ---------- */

SAVOIRS['plus-moins-autant']={dom:'calcul',nom:'Plus, moins, autant',
  lecon:{titre:'Plus, moins, autant',
    lignes:["Pour comparer deux rangées, on ne compte pas tout de suite. On fait des paires.",
            "Une souris avec un fromage. Une autre souris avec un autre fromage. Et ainsi de suite.",
            "S’il reste des souris toutes seules, il y a PLUS de souris.",
            "S’il reste des fromages tout seuls, il y a MOINS de souris.",
            "Si personne ne reste tout seul, il y a AUTANT de souris que de fromages."],
    demo:[
    {texte:'Voici des souris, et voici des fromages.', piles:[{nom:'souris',e:'🐭',n:5},{nom:'fromages',e:'🧀',n:3}]},
    {texte:'Je donne un fromage à chaque souris. Une souris, un fromage.', piles:[{nom:'souris',e:'🐭',n:5},{nom:'fromages',e:'🧀',n:3}], humeur:'montre'},
    {texte:'Regarde : deux souris restent toutes seules.', piles:[{nom:'souris',e:'🐭',n:5,seuls:2},{nom:'fromages',e:'🧀',n:3}], humeur:'montre'},
    {texte:'Il y a donc PLUS de souris que de fromages.', piles:[{nom:'souris',e:'🐭',n:5,seuls:2},{nom:'fromages',e:'🧀',n:3}]},
    {texte:'Et là, personne ne reste tout seul : il y en a AUTANT des deux côtés.', piles:[{nom:'souris',e:'🐭',n:4},{nom:'fromages',e:'🧀',n:4}], humeur:'bravo'}
  ],
    visuel:{t:'rangees',lignes:[{nom:'souris',e:'🐭',n:4},{nom:'fromages',e:'🧀',n:4}]}},
  technique:"Avec ton doigt, relie un objet de la première rangée à un objet de la deuxième. Puis recommence. Celui qui reste tout seul à la fin, c’est lui qui est en plus. Si personne ne reste, c’est autant.",
  gen(o){
    const [A,B]=deuxCollections();
    const n1=rnd(3, o&&o.facile?5:7);
    const cas=pick(['plus','moins','autant']);
    const n2 = cas==='autant' ? n1 : (cas==='plus' ? n1-rnd(1,2) : n1+rnd(1,2));
    const n2b=Math.max(1,n2);
    const vrai = n1>n2b ? 'plus' : (n1<n2b ? 'moins' : 'autant');
    return {
      consigne:'Il y a … '+deMot(A.nom)+' que '+deMot(B.nom)+' ?',
      voix:'Regarde les deux rangées. Est-ce qu’il y a plus, moins, ou autant '+deMot(A.nom)+' que '+deMot(B.nom)+' ?',
      visuel:{t:'rangees',lignes:[{nom:A.nom,e:A.e,n:n1},{nom:B.nom,e:B.e,n:n2b}]},
      type:'mot', reponse:vrai,
      choix:mel([{t:'PLUS',v:'plus'},{t:'MOINS',v:'moins'},{t:'AUTANT',v:'autant'}]),
      indice:'Fais des paires avec ton doigt : un '+A.nom.replace(/s$/,'')+' avec un '+B.nom.replace(/s$/,'')+'.',
      explication: vrai==='autant'
        ? 'Il y en a '+n1+' des deux côtés : autant '+deMot(A.nom)+' que '+deMot(B.nom)+'.'
        : 'Il y a '+n1+' '+A.nom+' et '+n2b+' '+B.nom+', donc '+vrai+' '+deMot(A.nom)+'.'
    };
  }};

SAVOIRS['beaucoup-un-peu']={dom:'calcul',nom:'Beaucoup, un peu',
  lecon:{titre:'Beaucoup ou un peu',
    lignes:["Quand il y en a plein, on dit beaucoup.",
            "Quand il y en a juste deux ou trois, on dit un peu.",
            "Regarde les deux cases, et dis-moi laquelle en a beaucoup."],
    demo:[
    {texte:'Regarde cette case : elle est pleine de tomates. On dit qu’il y en a BEAUCOUP.', piles:[{nom:'beaucoup',e:'🍅',n:10}]},
    {texte:'Et celle-là n’en a que deux. On dit qu’il y en a UN PEU.', piles:[{nom:'beaucoup',e:'🍅',n:10},{nom:'un peu',e:'🍅',n:2}], humeur:'montre'},
    {texte:'Pas besoin de compter : d’un seul coup d’œil, on voit celle qui est bien remplie.', piles:[{nom:'beaucoup',e:'🍅',n:10,seuls:0},{nom:'un peu',e:'🍅',n:2}], humeur:'bravo'}
  ],
    visuel:{t:'cases',cases:[{e:'🍅',n:2},{e:'🍅',n:9}]}},
  technique:"Regarde sans compter, juste d’un coup d’œil : la case bien remplie, c’est beaucoup. La case presque vide, c’est un peu.",
  gen(o){
    const C=pick(COLLECTIONS);
    const peu=rnd(1,3), bcp=rnd(8,12);
    const cherche=pick(['beaucoup','un peu']);
    const gauche=Math.random()<.5;
    const cases = gauche ? [{e:C.e,n:bcp},{e:C.e,n:peu}] : [{e:C.e,n:peu},{e:C.e,n:bcp}];
    const bonne = (cherche==='beaucoup') === gauche ? 1 : 2;
    return {
      consigne:'Quelle case a '+cherche+' '+deMot(C.nom)+' ?',
      voix:'Regarde les deux cases. Laquelle a '+cherche+' '+deMot(C.nom)+' ?',
      visuel:{t:'cases',cases:cases},
      type:'nombre', reponse:bonne,
      choix:[{t:'La case 1',v:1},{t:'La case 2',v:2}],
      indice: cherche==='beaucoup' ? 'Cherche la case bien remplie.' : 'Cherche la case presque vide.',
      explication:'C’est la case '+bonne+'.'
    };
  }};

SAVOIRS['comparer-10']={dom:'calcul',nom:'Le plus grand, le plus petit',
  lecon:{titre:'Comparer deux nombres',
    lignes:["Quand on compte, les nombres grandissent : un, deux, trois, quatre…",
            "Plus un nombre vient tard quand on compte, plus il est grand.",
            "Huit vient après trois, donc huit est plus grand que trois."],
    demo:[
    {texte:'Voici deux tas. Trois d’un côté, sept de l’autre.', piles:[{nom:'trois',e:'🔴',n:3},{nom:'sept',e:'🔵',n:7}]},
    {texte:'Le tas le plus rempli, c’est celui de sept.', piles:[{nom:'trois',e:'🔴',n:3},{nom:'sept',e:'🔵',n:7,seuls:4}], humeur:'montre'},
    {texte:'Sept est plus grand que trois. Et trois est plus petit que sept.', piles:[{nom:'trois',e:'🔴',n:3},{nom:'sept',e:'🔵',n:7}], humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'8  ·  3'}},
  technique:"Compte dans ta tête à partir de un. Le nombre que tu dis en dernier, c’est le plus grand. Tu peux aussi lever les doigts : la main la plus pleine gagne.",
  gen(o){
    const haut=o&&o.facile?9:10;
    let a=rnd(0,haut), b=rnd(0,haut);
    while(a===b) b=rnd(0,haut);
    const grand=Math.random()<.6;
    return {
      consigne:'Quel est le nombre le plus '+(grand?'grand':'petit')+' ?',
      voix:'Regarde ces deux nombres. Quel est le plus '+(grand?'grand':'petit')+' ?',
      visuel:{t:'calcul',v:a+'   '+b},
      type:'nombre', reponse: grand?Math.max(a,b):Math.min(a,b),
      choix:mel([a,b]).map(v=>({t:String(v),v:v})),
      indice:'Compte sur tes doigts : '+a+' d’un côté, '+b+' de l’autre.',
      explication:Math.max(a,b)+' est plus grand que '+Math.min(a,b)+'.'
    };
  }};

SAVOIRS['signe']={dom:'calcul',nom:'Les signes plus petit et plus grand',
  lecon:{titre:'La bouche du crocodile',
    lignes:["Le signe est une bouche de crocodile. Elle s’ouvre toujours vers le plus grand nombre.",
            "Cinq est plus grand que trois : la bouche s’ouvre du côté du cinq.",
            "Et quand les deux nombres sont pareils, on met le signe égal : deux petits traits."],
    demo:[
    {texte:'Entre deux nombres, on met une bouche de crocodile. Elle a toujours faim.', grand:{avant:'5 ',fort:'?',apres:' 3'}},
    {texte:'Elle s’ouvre toujours du côté du plus gros tas. Cinq est plus gros que trois.', piles:[{nom:'5',e:'🔴',n:5},{nom:'3',e:'🔵',n:3}], humeur:'montre'},
    {texte:'Alors la bouche s’ouvre vers le cinq : cinq est plus grand que trois.', grand:{avant:'5 ',fort:'>',apres:' 3'}, humeur:'bravo'},
    {texte:'Ici c’est l’inverse : deux est plus petit que six, la bouche s’ouvre vers le six.', grand:{avant:'2 ',fort:'<',apres:' 6'}},
    {texte:'Et quand les deux tas sont pareils, on met le signe égal.', grand:{avant:'4 ',fort:'=',apres:' 4'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'5 > 3'}},
  technique:"Imagine un crocodile affamé entre les deux nombres. Il veut toujours manger le plus gros tas : sa bouche s’ouvre de ce côté-là.",
  gen(o){
    const haut=o&&o.facile?9:10;
    const a=rnd(0,haut);
    let b;
    if(Math.random()<.25) b=a;                       // le cas « égal »
    else { do { b=rnd(0,haut); } while(b===a); }
    const bon = a>b ? 'plus grand' : (a<b ? 'plus petit' : 'egal');
    /* La valeur est un mot, pas le symbole : « < » et « > » se videraient
       à la comparaison, et les trois réponses passeraient pour justes. */
    return {
      consigne:'Quel signe faut-il mettre ?',
      voix:'Entre '+nf(a)+' et '+nf(b)+', quel signe faut-il mettre ?',
      visuel:{t:'calcul',v:a+'  ?  '+b},
      type:'mot', reponse:bon,
      choix:mel([{t:'&lt;',v:'plus petit'},{t:'&gt;',v:'plus grand'},{t:'=',v:'egal'}]),
      indice:'Le crocodile ouvre la bouche vers le plus grand.',
      explication: bon==='egal' ? a+' est égal à '+b+'.'
                 : bon==='plus grand' ? a+' est plus grand que '+b+' : la bouche s’ouvre vers '+a+'.'
                 : a+' est plus petit que '+b+' : la bouche s’ouvre vers '+b+'.'
    };
  }};

SAVOIRS['suite-10']={dom:'calcul',nom:'La suite des nombres jusqu’à 10',
  lecon:{titre:'La file des nombres',
    lignes:["Les nombres se suivent toujours pareil : zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix.",
            "Et à l’envers aussi : dix, neuf, huit, sept, six…",
            "Trouve le nombre qui manque dans la file."],
    demo:[
    {texte:'Les nombres se suivent toujours dans le même ordre.', grand:{avant:'0 1 2 3 4 5'}},
    {texte:'Après cinq vient six. Après six vient sept.', grand:{avant:'4 5 ',fort:'6',apres:' 7'}, humeur:'montre'},
    {texte:'Et à l’envers aussi : dix, neuf, huit, sept.', grand:{avant:'10 9 8 7'}, humeur:'montre'}
  ],
    visuel:{t:'calcul',v:'4 · 5 · ? · 7'}},
  technique:"Récite la file depuis le début, à voix haute, en montrant chaque case du doigt. Quand tu arrives au trou, le nombre que tu dis est le bon.",
  gen(o){
    const envers=!(o&&o.facile) && Math.random()<.4;
    const d=rnd(0,6);
    const file = envers ? [d+3,d+2,d+1,d] : [d,d+1,d+2,d+3];
    const i=rnd(1,2);
    const rep=file[i];
    const vue=file.map((x,k)=>k===i?'?':x).join(' · ');
    return {
      consigne:'Quel nombre manque ?',
      voix:'Regarde la file des nombres. Lequel manque ?',
      visuel:{t:'calcul',v:vue},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,12,3,file.filter(x=>x!==rep)),
      indice: envers?'Ici on compte à l’envers.':'Récite la file depuis le début.',
      explication:'La file est : '+file.join(', ')+'. Il manquait '+rep+'.'
    };
  }};

SAVOIRS['calcul-10']={dom:'calcul',nom:'Additions et soustractions jusqu’à 10',
  lecon:{titre:'J’ajoute et j’enlève',
    lignes:["Quand on ajoute, le nombre grandit. Trois et deux, ça fait cinq.",
            "Quand on enlève, le nombre devient plus petit. Sept moins trois, ça fait quatre.",
            "Tes doigts sont là pour t’aider : garde le premier nombre dans la tête, et compte avec eux."],
    demo:[
    {texte:'Regarde bien. Voici trois sucettes.', objets:{e:'🍭',n:3}},
    {texte:'J’en ajoute deux. Regarde-les arriver.', objets:{e:'🍭',n:5,nouveaux:2}, humeur:'montre'},
    {texte:'Je compte tout : un, deux, trois, quatre, cinq.', objets:{e:'🍭',n:5,compte:true}},
    {texte:'Trois plus deux font cinq. Ajouter, c’est mettre ensemble.', objets:{e:'🍭',n:5}, humeur:'bravo'},
    {texte:'Maintenant le contraire. Voici six bonbons.', objets:{e:'🍬',n:6}},
    {texte:'J’en enlève deux. Regarde-les partir.', objets:{e:'🍬',n:6,barres:2}, humeur:'montre'},
    {texte:'Il n’en reste que quatre. Enlever, c’est en faire partir.', objets:{e:'🍬',n:4,compte:true}, humeur:'bravo'}
  ],
    visuel:{t:'jetons',g:[{n:3},{n:2,b:true}]}},
  technique:"Pour ajouter : garde le premier nombre dans ta tête et avance sur tes doigts. Pour enlever : pars du grand nombre et recule, un doigt à la fois.",
  gen(o){
    const plus=Math.random()<.55;
    if(plus){
      const max=o&&o.facile?6:10;
      const a=rnd(1,max-1), b=rnd(1,max-a);
      return {consigne:'Combien font '+a+' + '+b+' ?',
        voix:'Calcule '+nf(a)+' plus '+nf(b)+'.',
        visuel:{t:'jetons',g:[{n:a},{n:b,b:true}]},
        type:'nombre', reponse:a+b, choix:choixNb(a+b,0,12,3),
        indice:'Compte tous les jetons ensemble.',
        explication:nf(a)+' plus '+nf(b)+' font '+nf(a+b)+'.'};
    }
    const a=rnd(o&&o.facile?4:5,10), b=rnd(1,a);
    return {consigne:'Combien font '+a+' − '+b+' ?',
      voix:'Calcule '+nf(a)+' moins '+nf(b)+'.',
      visuel:{t:'calcul',v:a+' − '+b+' = ?'},
      type:'nombre', reponse:a-b, choix:choixNb(a-b,0,12,3),
      indice:'Lève '+a+' doigts, puis baisses-en '+b+'.',
      explication:nf(a)+' moins '+nf(b)+' font '+nf(a-b)+'.'};
  }};

SAVOIRS['calcul-trou']={dom:'calcul',nom:'Le nombre qui manque dans le calcul',
  lecon:{titre:'Il manque un nombre',
    lignes:["Regarde : seize plus quoi font seize ? Il ne s’est rien ajouté, donc c’est zéro.",
            "Et sept moins quoi font cinq ? On a enlevé deux.",
            "On cherche ce qui s’est passé entre les deux nombres."],
    demo:[
    {texte:'Regarde : j’ai quatre jetons. Je veux en avoir six.', objets:{e:'🔵',n:4}},
    {texte:'J’en ajoute un… et encore un.', objets:{e:'🔵',n:6,nouveaux:2}, humeur:'montre'},
    {texte:'J’en ai ajouté deux. Alors quatre plus deux font six.', objets:{e:'🔵',n:6,compte:true}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'16 + ? = 16'}},
  technique:"Pars du résultat et remonte : si 7 moins quelque chose donne 5, compte de 5 jusqu’à 7 — ça fait deux pas, donc c’est deux.",
  gen(o){
    const max=o&&o.facile?10:20;
    /* L'écart reste petit, comme dans son cahier (16 + 0, 15 + 5, 17 + 2) :
       on compte sur ses doigts, et un enfant de CP n'en a pas quinze. */
    if(Math.random()<.55){
      const pas=rnd(0, o&&o.facile?3:5);
      const a=rnd(0, max-pas), r=a+pas;
      return {consigne:a+' + ? = '+r,
        voix:'Combien faut-il ajouter à '+nf(a)+' pour avoir '+nf(r)+' ?',
        visuel:{t:'calcul',v:a+' + ? = '+r},
        type:'nombre', reponse:pas, choix:choixNb(pas,0,max,3),
        indice:'Compte de '+a+' jusqu’à '+r+' : combien de pas ?',
        technique: pas===0
          ? 'Regarde bien : le nombre ne change pas, il reste '+r+'. Quand rien ne s’ajoute, c’est qu’on a ajouté zéro.'
          : 'Pars de '+a+' et avance un doigt à la fois jusqu’à '+r+' : '+nf(a)+'… '+
            Array.from({length:pas},(_,k)=>nf(a+k+1)).join(', ')+
            '. Tu as levé '+nf(pas)+' doigt'+(pas>1?'s':'')+', c’est la réponse.',
        explication:a+' plus '+pas+' font '+r+'.'};
    }
    const b=rnd(0, o&&o.facile?3:5), a=rnd(Math.max(b,3), max);
    return {consigne:a+' − ? = '+(a-b),
      voix:'Combien faut-il enlever à '+nf(a)+' pour avoir '+nf(a-b)+' ?',
      visuel:{t:'calcul',v:a+' − ? = '+(a-b)},
      type:'nombre', reponse:b, choix:choixNb(b,0,max,3),
      indice:'Pars de '+(a-b)+' et remonte jusqu’à '+a+'.',
      technique: b===0
        ? 'Le nombre n’a pas bougé : il reste '+a+'. Quand rien ne part, c’est qu’on a enlevé zéro.'
        : 'Pars du résultat, '+(a-b)+', et remonte jusqu’à '+a+' en comptant les pas : '+
          nf(a-b)+'… '+Array.from({length:b},(_,k)=>nf(a-b+k+1)).join(', ')+
          '. Ça fait '+nf(b)+' pas, donc on a enlevé '+nf(b)+'.',
      explication:a+' moins '+b+' font '+(a-b)+'.'};
  }};

SAVOIRS['moitie-objets']={dom:'calcul',nom:'La moitié',
  lecon:{titre:'La moitié, c’est partager en deux',
    lignes:["Partager en deux parts égales, c’est faire deux tas pareils.",
            "Six bonbons partagés en deux : trois d’un côté, trois de l’autre. La moitié de six, c’est trois.",
            "On distribue un pour toi, un pour moi, jusqu’à ce qu’il n’en reste plus."],
    demo:[
    {texte:'Voici six bonbons. On va les partager en deux parts égales.', objets:{e:'🍬',n:6}},
    {texte:'Un pour toi… un pour moi.', piles:[{nom:'pour toi',e:'🍬',n:1},{nom:'pour moi',e:'🍬',n:1}], humeur:'montre'},
    {texte:'Encore un pour toi… un pour moi.', piles:[{nom:'pour toi',e:'🍬',n:2},{nom:'pour moi',e:'🍬',n:2}], humeur:'montre'},
    {texte:'Et le dernier chacun. Il n’en reste plus.', piles:[{nom:'pour toi',e:'🍬',n:3},{nom:'pour moi',e:'🍬',n:3}]},
    {texte:'Trois d’un côté, trois de l’autre. La moitié de six, c’est trois.', piles:[{nom:'pour toi',e:'🍬',n:3},{nom:'pour moi',e:'🍬',n:3}], humeur:'bravo'}
  ],
    visuel:{t:'emojis',e:'🍬',n:6}},
  technique:"Distribue : un pour toi, un pour moi, un pour toi, un pour moi. Quand il n’en reste plus, compte ton tas — c’est la moitié.",
  gen(o){
    const m=rnd(1,o&&o.facile?4:6), C=pick(COLLECTIONS);
    return {
      consigne:'La moitié de '+(m*2)+' '+C.nom+', c’est combien ?',
      voix:'Voici '+nf(m*2)+' '+C.nom+'. Si on partage en deux parts égales, combien y en a-t-il dans chaque part ?',
      visuel:{t:'emojis',e:C.e,n:m*2},
      type:'nombre', reponse:m, choix:choixNb(m,0,12,3),
      indice:'Fais deux tas pareils, un objet à la fois.',
      explication:'La moitié de '+(m*2)+', c’est '+m+'.'
    };
  }};

SAVOIRS['probleme-10']={dom:'calcul',nom:'Petits problèmes',
  lecon:{titre:'Lire une histoire de nombres',
    lignes:["Dans un problème, écoute ce qui se passe.",
            "Si on mange, si on donne, si on perd : il en reste moins, on enlève.",
            "Si on reçoit, si on achète, si on en met ensemble : il y en a plus, on ajoute."],
    demo:[
    {texte:'Écoute l’histoire. Léa avait sept bonbons.', objets:{e:'🍬',n:7}},
    {texte:'Elle en mange trois. Manger, c’est faire partir.', objets:{e:'🍬',n:7,barres:3}, humeur:'montre'},
    {texte:'Il lui en reste quatre. Quand on mange, on enlève.', objets:{e:'🍬',n:4,compte:true}},
    {texte:'Autre histoire. Tom a cinq ballons.', objets:{e:'🎈',n:5}},
    {texte:'Sa sœur lui en donne encore deux. Recevoir, c’est en avoir plus.', objets:{e:'🎈',n:7,nouveaux:2}, humeur:'montre'},
    {texte:'Il en a sept maintenant. Quand on reçoit, on ajoute.', objets:{e:'🎈',n:7,compte:true}, humeur:'bravo'}
  ],
    visuel:{t:'emoji-geant',v:'🤔'}},
  technique:"Cherche le mot qui dit ce qui se passe. Mange, donne, perd, casse : on enlève. Reçoit, achète, trouve, encore : on ajoute.",
  gen(o){
    const p=pick(PRENOMS), C=pick(COLLECTIONS);
    const elle=['Awa','Fatou','Ketsia','Aminata'].includes(p);
    const max=o&&o.facile?7:10;
    if(Math.random()<.5){
      const a=rnd(3,max), b=rnd(1,a-1);
      return {consigne:'Combien lui en reste-t-il ?',
        voix:p+' avait '+nf(a)+' '+C.nom+'. '+(elle?'Elle':'Il')+' en mange '+nf(b)+'. Combien lui en reste-t-il ?',
        visuel:{t:'phrase',v:p+' avait '+a+' '+C.nom+'. '+(elle?'Elle':'Il')+' en mange '+b+'.'},
        type:'nombre', reponse:a-b, choix:choixNb(a-b,0,12,3),
        indice:'On mange, donc il en reste moins : on enlève.',
        explication:a+' moins '+b+' font '+(a-b)+'.'};
    }
    const a=rnd(2,max-2), b=rnd(1,Math.max(1,max-a));
    return {consigne:'Combien en a-t-'+(elle?'elle':'il')+' maintenant ?',
      voix:p+' a '+nf(a)+' '+C.nom+'. Sa sœur lui en donne encore '+nf(b)+'. Combien en a-t-'+(elle?'elle':'il')+' maintenant ?',
      visuel:{t:'phrase',v:p+' a '+a+' '+C.nom+'. Sa sœur lui en donne encore '+b+'.'},
      type:'nombre', reponse:a+b, choix:choixNb(a+b,0,14,3),
      indice:'On lui en donne encore : on ajoute.',
      explication:a+' plus '+b+' font '+(a+b)+'.'};
  }};

SAVOIRS['formes']={dom:'calcul',nom:'Les formes',
  lecon:{titre:'Carré, rond, triangle, rectangle',
    lignes:["Le carré a quatre côtés tous pareils.",
            "Le rectangle a quatre côtés aussi, mais deux longs et deux courts.",
            "Le triangle a trois côtés. Et le rond n’a pas de côté du tout : il tourne."],
    demo:[
    {texte:'Le triangle a trois côtés. Compte-les avec moi : un, deux, trois.', grand:{fort:'🔺'}},
    {texte:'Le carré a quatre côtés, et ils sont tous pareils.', grand:{fort:'🟥'}, humeur:'montre'},
    {texte:'Le rectangle a quatre côtés aussi, mais deux longs et deux courts.', grand:{fort:'🟫'}, humeur:'montre'},
    {texte:'Et le rond n’a aucun côté : il tourne, tourne, sans s’arrêter.', grand:{fort:'🔴'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'🟥 🔴 🔺 🟫'}},
  technique:"Compte les côtés avec ton doigt. Trois côtés : triangle. Quatre côtés pareils : carré. Quatre côtés dont deux longs : rectangle. Aucun côté : rond.",
  gen(o){
    const f=pick(FORMES);
    const autres=FORMES.filter(x=>x.n!==f.n);
    return {
      consigne:'Comment s’appelle cette forme ?',
      voix:'Regarde cette forme. Comment s’appelle-t-elle ?',
      visuel:{t:'emoji-geant',v:f.e},
      type:'mot', reponse:f.n,
      choix:mel([f].concat(mel(autres).slice(0, o&&o.facile?1:2))).map(x=>({t:x.n,v:x.n})),
      indice:'Compte ses côtés.',
      explication:'C’est un '+f.n+'.'
    };
  }};


/* ============================================================
   Ajouts du 28 novembre : les accents en plusieurs marches,
   la lecture renforcée, et plus de calcul.
   ============================================================ */

const MOTS_AIGU=[{m:'école',e:'🏫'},{m:'été',e:'☀️'},{m:'vélo',e:'🚲'},{m:'bébé',e:'👶'},
                 {m:'café',e:'☕'},{m:'épée',e:'⚔️'},{m:'télé',e:'📺'},{m:'clé',e:'🔑'},
                 {m:'éléphant',e:'🐘'},{m:'étoile',e:'⭐'}];
const MOTS_GRAVE=[{m:'mère',e:'👩'},{m:'père',e:'👨'},{m:'frère',e:'👦'},{m:'chèvre',e:'🐐'},
                  {m:'flèche',e:'🏹'},{m:'règle',e:'📏'},{m:'zèbre',e:'🦓'},{m:'vipère',e:'🐍'}];
const MOTS_CHAPEAU=[{m:'fête',e:'🎉'},{m:'tête',e:'🗣️'},{m:'rêve',e:'💤'},{m:'forêt',e:'🌳'},
                    {m:'fenêtre',e:'🪟'},{m:'gâteau',e:'🎂'},{m:'île',e:'🏝️'}];

const SYL_IMAGES=[{m:'locomotive',s:'lo',e:'🚂'},{m:'lune',s:'lu',e:'🌙'},{m:'livre',s:'li',e:'📕'},
  {m:'lapin',s:'la',e:'🐇'},{m:'poteau',s:'po',e:'🪵'},{m:'pipe',s:'pi',e:'🚬'},
  {m:'panier',s:'pa',e:'🧺'},{m:'moto',s:'mo',e:'🏍️'},{m:'maison',s:'mai',e:'🏠'},
  {m:'tomate',s:'to',e:'🍅'},{m:'vélo',s:'vé',e:'🚲'},{m:'rat',s:'ra',e:'🐀'}];

const MOTS_SIMPLES=[{m:'lune',e:'🌙',syl:['lu','ne']},{m:'moto',e:'🏍️',syl:['mo','to']},
  {m:'vélo',e:'🚲',syl:['vé','lo']},{m:'papa',e:'👨',syl:['pa','pa']},
  {m:'pipe',e:'🚬',syl:['pi','pe']},{m:'rat',e:'🐀',syl:['ra']},
  {m:'tomate',e:'🍅',syl:['to','ma','te']},{m:'lavabo',e:'🚰',syl:['la','va','bo']},
  {m:'domino',e:'🁣',syl:['do','mi','no']},{m:'salade',e:'🥗',syl:['sa','la','de']}];

/* ---------- LES ACCENTS, marche par marche ---------- */

SAVOIRS['accent-nommer']={dom:'lecture',nom:'Reconnaître les accents',
  lecon:{titre:'Chaque accent a un nom',
    lignes:["Regarde bien ce petit trait au-dessus de la lettre.",
            "S’il monte vers la droite, c’est l’accent aigu : é.",
            "S’il descend vers la droite, c’est l’accent grave : è.",
            "Et s’il fait un petit toit, c’est le chapeau : ê.",
            "Je te montre un accent, tu me dis son nom."],
    demo:[
    {texte:'Celui-ci monte vers la droite : c’est l’accent aigu.', grand:{fort:'é'}},
    {texte:'Celui-là descend vers la droite : c’est l’accent grave.', grand:{fort:'è'}, humeur:'montre'},
    {texte:'Et celui-ci fait un petit toit : c’est le chapeau.', grand:{fort:'ê'}, humeur:'montre'},
    {texte:'Aigu, grave, chapeau. À toi de me dire lequel c’est.', grand:{avant:'é  è  ê'}, humeur:'bravo'}
  ],
    visuel:{t:'texte',v:'é  è  ê'}},
  technique:"Suis le trait avec ton doigt, de gauche à droite. Si ton doigt monte, c’est aigu. S’il descend, c’est grave. S’il monte puis descend, c’est le chapeau.",
  gen(o){
    const tous=[{l:'é',n:'aigu'},{l:'è',n:'grave'},{l:'ê',n:'chapeau'}];
    const bon=pick(tous);
    const choix = o&&o.facile
      ? mel([bon, pick(tous.filter(x=>x.n!==bon.n))])
      : mel(tous.slice());
    return {
      consigne:'Comment s’appelle cet accent ?',
      voix:'Regarde cet accent. Comment s’appelle-t-il ?',
      visuel:{t:'texte',v:bon.l},
      type:'mot', reponse:bon.n,
      choix:choix.map(x=>({t:x.n,v:x.n})),
      indice:'Suis le petit trait avec ton doigt : il monte, ou il descend ?',
      explication:'C’est l’accent '+(bon.n==='chapeau'?'chapeau, on dit aussi circonflexe':bon.n)+' : '+bon.l+'.'
    };
  }};

SAVOIRS['accent-trouver']={dom:'lecture',nom:'L’accent dans le mot',
  lecon:{titre:'Trouver l’accent dans un mot',
    lignes:["Dans un mot, l’accent se pose sur une seule lettre : le e.",
            "École porte un accent aigu. Mère porte un accent grave. Fête porte un chapeau.",
            "Je te montre un mot, tu me dis quel accent il porte."],
    demo:[
    {texte:'Pour trouver l’accent d’un mot, on cherche le petit trait au-dessus du e.', grand:{avant:'é',fort:'',apres:'cole'}},
    {texte:'Dans école, le trait monte : c’est l’accent aigu.', grand:{fort:'é',apres:'cole'}, humeur:'montre'},
    {texte:'Dans chèvre, le trait descend : c’est l’accent grave.', grand:{avant:'ch',fort:'è',apres:'vre'}, humeur:'montre'},
    {texte:'Dans forêt, c’est un petit toit : c’est le chapeau.', grand:{avant:'for',fort:'ê',apres:'t'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'école'}},
  technique:"Cherche le petit trait au-dessus du e, et suis-le du doigt. Il monte : aigu. Il descend : grave. Il fait un toit : chapeau.",
  gen(o){
    const lot=pick([['aigu',MOTS_AIGU],['grave',MOTS_GRAVE],['chapeau',MOTS_CHAPEAU]]);
    const w=pick(lot[1]);
    const tous=['aigu','grave','chapeau'];
    const choix = o&&o.facile
      ? mel([lot[0], pick(tous.filter(x=>x!==lot[0]))])
      : mel(tous.slice());
    return {
      consigne:'Quel accent porte ce mot ?',
      voix:'Le mot est '+w.m+'. Quel accent porte-t-il ?',
      visuel:{t:'mot',v:w.e+'  '+w.m},
      type:'mot', reponse:lot[0],
      choix:choix.map(x=>({t:x,v:x})),
      indice:'Regarde le petit trait au-dessus du e.',
      explication:w.m+' porte un accent '+lot[0]+'.'
    };
  }};

SAVOIRS['accent-entendre']={dom:'lecture',nom:'é ou è : écouter sa bouche',
  lecon:{titre:'La bouche qui sourit, la bouche qui s’ouvre',
    lignes:["Dis é, comme dans école. Ta bouche sourit, elle est presque fermée.",
            "Dis è, comme dans mère. Ta bouche s’ouvre grand.",
            "Essaie : é… è… é… è. Tu sens la différence ?",
            "Je dis un mot, et tu me dis quelle bouche tu as faite."],
    demo:[
    {texte:'Écoute ma bouche. Dans école, je dis é. Elle sourit, elle est presque fermée.', grand:{fort:'é',apres:'cole'}},
    {texte:'Dans mère, je dis è. Elle s’ouvre grand.', grand:{avant:'m',fort:'è',apres:'re'}, humeur:'montre'},
    {texte:'Essaie avec moi : é… è… é… è. Tu sens la différence ?', grand:{avant:'é 🙂   è 😮'}, humeur:'encourage'}
  ],
    visuel:{t:'texte',v:'é 🙂    è 😮'}},
  technique:"Mets ta main sous ton menton et dis le mot. Si ton menton ne bouge presque pas, c’est é. S’il descend, c’est que ta bouche s’est ouverte : c’est è.",
  gen(o){
    const aigu=Math.random()<.5;
    const w=aigu?pick(MOTS_AIGU):pick(MOTS_GRAVE);
    return {
      consigne:'Dans ce mot, entends-tu é ou è ?',
      voix:'Écoute : '+w.m+'. '+w.m+'. Est-ce que ta bouche sourit, é, ou s’ouvre, è ?',
      visuel:{t:'mot',v:w.e+'  '+w.m},
      type:'mot', reponse: aigu?'aigu':'grave',
      choix:mel([{t:'é 🙂',v:'aigu'},{t:'è 😮',v:'grave'}]),
      indice:'Redis le mot tout haut et regarde ta bouche.',
      explication: aigu ? w.m+' : on entend é, la bouche sourit.'
                        : w.m+' : on entend è, la bouche s’ouvre.'
    };
  }};

/* ---------- LECTURE : les syllabes, puisqu'il a du mal ---------- */

SAVOIRS['premiere-syllabe']={dom:'lecture',nom:'La première syllabe',
  lecon:{titre:'Le premier morceau du mot',
    lignes:["Un mot se coupe en morceaux. Ces morceaux, ce sont les syllabes.",
            "Lu… ne. Le premier morceau de lune, c’est lu.",
            "Lo… co… mo… tive. Le premier morceau, c’est lo.",
            "Je te montre une image, tu me donnes le premier morceau du mot."],
    demo:[
    {texte:'Un mot se coupe en morceaux. Lune se coupe en lu… et ne.', assemble:{a:'lu',b:'ne'}},
    {texte:'Le premier morceau, celui du début, c’est lu.', assemble:{a:'lu',b:'ne',mot:'lu'}, humeur:'montre'},
    {texte:'Locomotive se coupe en lo… co… mo… tive. Le premier morceau, c’est lo.', grand:{fort:'lo',apres:'-co-mo-tive'}, humeur:'montre'},
    {texte:'À chaque fois, on dit le mot lentement, et on s’arrête après le premier morceau.', grand:{fort:'lo'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'lu - ne'}},
  technique:"Dis le mot très lentement, et arrête-toi dès que tu as fini le premier morceau. Ferme la bouche là. Ce que tu as dit, c’est la première syllabe.",
  gen(o){
    const w=pick(SYL_IMAGES);
    const bassin=SYL_IMAGES.map(x=>x.s).filter(x=>x!==w.s);
    const n=o&&o.facile?1:2;
    return {
      consigne:'Quelle est la première syllabe de ce mot ?',
      voix:'Regarde l’image. Le mot est '+w.m+'. Quelle est sa première syllabe ?',
      visuel:{t:'mot',v:w.e+'  '+w.m},
      type:'mot', reponse:w.s,
      choix:mel([w.s].concat(mel([...new Set(bassin)]).slice(0,n))).map(c=>({t:c,v:c})),
      indice:'Dis '+w.m+' lentement et arrête-toi après le premier morceau.',
      explication:'La première syllabe de '+w.m+', c’est '+w.s+'.'
    };
  }};

SAVOIRS['lire-syllabe']={dom:'lecture',nom:'Lire une syllabe',
  lecon:{titre:'Coller deux lettres',
    lignes:["Une consonne rencontre une voyelle, et ça fait une syllabe.",
            "M et A : mmm… aaa… MA. L et O : lll… ooo… LO.",
            "On ne s’arrête pas entre les deux lettres : on les colle.",
            "À toi de lire."],
    demo:[
    {texte:'Une consonne rencontre une voyelle, et ça fait une syllabe.', assemble:{a:'m',b:'a'}},
    {texte:'Mmm… aaa… je glisse de l’une à l’autre sans m’arrêter : MA.', assemble:{a:'m',b:'a',mot:'ma'}, humeur:'bravo'},
    {texte:'L et o : lll… ooo… LO.', assemble:{a:'l',b:'o',mot:'lo'}, humeur:'montre'},
    {texte:'C’est le glissement qui fait la syllabe. On ne s’arrête jamais entre les deux.', assemble:{a:'p',b:'i',mot:'pi'}}
  ],
    visuel:{t:'texte',v:'MA  LO  PI'}},
  technique:"Dis d’abord le son de la première lettre en le traînant, puis glisse sur la voyelle sans t’arrêter : mmmmaaa. C’est le glissement qui fait la syllabe.",
  gen(o){
    const C=['m','l','p','t','r','v','d','n'], V=['a','e','i','o','u'];
    const sy=pick(C)+pick(V);
    const autres=new Set();
    let g=0;
    while(autres.size<(o&&o.facile?1:2) && g++<60){ const x=pick(C)+pick(V); if(x!==sy) autres.add(x); }
    if(MICRO_OK && Math.random()<.4){
      return {
        consigne:'Lis cette syllabe à voix haute.',
        voix:'Lis cette syllabe à voix haute, puis appuie sur le micro.',
        visuel:{t:'texte',v:sy.toUpperCase()+'  '+sy},
        type:'mot', reponse:sy, choix:[],
        indice:'Dis le son de la première lettre, puis glisse sur la voyelle.',
        explication:'On lit '+sy+'.'
      };
    }
    return {
      consigne:'Touche la syllabe « '+sy+' ».',
      voix:'Trouve la syllabe '+sy+'. Touche-la.',
      visuel:{t:'emoji-geant',v:'👆'},
      type:'mot', reponse:sy,
      choix:mel([sy].concat([...autres])).map(v=>({t:v,v:v})),
      indice:'Cherche celle qui commence par le son '+sy[0]+'.',
      explication:'C’est '+sy+'.'
    };
  }};

SAVOIRS['mot-en-syllabes']={dom:'lecture',nom:'Assembler les syllabes',
  lecon:{titre:'Coller les morceaux',
    lignes:["Quand on colle les morceaux, on obtient le mot.",
            "To… ma… te. Tomate !",
            "Écoute bien les morceaux que je dis, et trouve le mot."],
    demo:[
    {texte:'J’ai trois morceaux : to, ma, te.', grand:{avant:'to - ma - te'}},
    {texte:'Je les dis de plus en plus vite : to-ma-te… tomate !', assemble:{a:'to-ma-te',b:'',mot:'tomate'}, humeur:'bravo'},
    {texte:'Encore un : do, mi, no.', grand:{avant:'do - mi - no'}},
    {texte:'Do-mi-no… DOMINO !', assemble:{a:'do-mi-no',b:'',mot:'domino'}, humeur:'bravo'}
  ],
    visuel:{t:'mot',v:'to - ma - te'}},
  technique:"Répète les morceaux de plus en plus vite, sans faire de pause entre eux. Le mot finit par sortir tout seul.",
  gen(o){
    const w=pick(MOTS_SIMPLES);
    const faux=mel(MOTS_SIMPLES.filter(x=>x.m!==w.m)).slice(0, o&&o.facile?1:2);
    return {
      consigne:'Quel mot font ces morceaux ?',
      voix:'Écoute : '+w.syl.join('… ')+'. Quel mot font ces morceaux ?',
      visuel:{t:'mot',v:w.syl.join(' - ')},
      type:'mot', reponse:w.m,
      choix:mel([w].concat(faux)).map(x=>({t:x.e+' '+x.m,v:x.m})),
      indice:'Répète les morceaux de plus en plus vite.',
      explication:w.syl.join('… ')+' : '+w.m+'.'
    };
  }};

/* ---------- CALCUL : plus d'exercices, tirés de ses bilans ---------- */

SAVOIRS['avant-apres']={dom:'calcul',nom:'Juste avant, juste après',
  lecon:{titre:'Le voisin du nombre',
    lignes:["Chaque nombre a un voisin devant et un voisin derrière.",
            "Juste après sept, il y a huit. Juste avant sept, il y a six.",
            "Pour trouver celui d’après, on avance d’un pas. Pour celui d’avant, on recule d’un pas."],
    demo:[
    {texte:'Chaque nombre a un voisin devant, et un voisin derrière.', grand:{avant:'6  7  8'}},
    {texte:'Juste avant sept, il y a six.', grand:{avant:'',fort:'6',apres:'  7  8'}, humeur:'montre'},
    {texte:'Juste après sept, il y a huit.', grand:{avant:'6  7  ',fort:'8'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'6 · 7 · 8'}},
  technique:"Récite la file des nombres à voix haute jusqu’à celui qu’on te demande, puis fais un seul pas de plus — ou un seul pas en arrière.",
  gen(o){
    const n=rnd(1, o&&o.facile?8:9);
    const apres=Math.random()<.55;
    const rep=apres?n+1:n-1;
    return {
      consigne:'Quel nombre vient juste '+(apres?'après':'avant')+' '+n+' ?',
      voix:'Quel nombre vient juste '+(apres?'après':'avant')+' '+nf(n)+' ?',
      visuel:{t:'nombre',v:String(n)},
      type:'nombre', reponse:rep, choix:choixNb(rep,0,11,3),
      indice:'Compte depuis le début : …'+(n-1)+', '+n+', '+(n+1)+'…',
      explication:'Juste '+(apres?'après':'avant')+' '+n+', il y a '+rep+'.'
    };
  }};

SAVOIRS['combien-en-tout']={dom:'calcul',nom:'Combien en tout',
  lecon:{titre:'Mettre ensemble',
    lignes:["Quand on met deux tas ensemble, on compte tout.",
            "Trois pommes et deux pommes : un, deux, trois, quatre, cinq. Cinq pommes en tout.",
            "On peut aussi partir du plus grand tas et continuer à compter."],
    demo:[
    {texte:'Trois pommes ici, et deux pommes là.', piles:[{nom:'',e:'🍎',n:3},{nom:'',e:'🍎',n:2}]},
    {texte:'Je les mets toutes ensemble.', objets:{e:'🍎',n:5,nouveaux:2}, humeur:'montre'},
    {texte:'Un, deux, trois, quatre, cinq. Cinq pommes en tout.', objets:{e:'🍎',n:5,compte:true}, humeur:'bravo'}
  ],
    visuel:{t:'rangees',lignes:[{nom:'',e:'🍎',n:3},{nom:'',e:'🍎',n:2}]}},
  technique:"Garde le plus grand tas dans ta tête, et continue à compter avec les objets de l’autre tas, un par un.",
  gen(o){
    const C=pick(COLLECTIONS);
    const max=o&&o.facile?6:10;
    const a=rnd(1,max-1), b=rnd(1,max-a);
    return {
      consigne:'Combien y en a-t-il en tout ?',
      voix:'Il y a deux tas. Combien y en a-t-il en tout ?',
      visuel:{t:'rangees',lignes:[{nom:'',e:C.e,n:a},{nom:'',e:C.e,n:b}]},
      type:'nombre', reponse:a+b, choix:choixNb(a+b,0,12,3),
      indice:'Compte tout, en commençant par le tas du haut.',
      explication:a+' et '+b+', ça fait '+(a+b)+' en tout.'
    };
  }};

SAVOIRS['autant-que']={dom:'calcul',nom:'Pour qu’il y en ait autant',
  lecon:{titre:'Rendre les deux rangées pareilles',
    lignes:["Quand une rangée en a plus que l’autre, on peut les rendre pareilles.",
            "Soit on en enlève à celle qui en a trop, soit on en ajoute à celle qui en manque.",
            "Fais des paires avec ton doigt, et compte ceux qui restent tout seuls."],
    demo:[
    {texte:'Trois poissons, et cinq bananes.', piles:[{nom:'poissons',e:'🐟',n:3},{nom:'bananes',e:'🍌',n:5}]},
    {texte:'Je fais les paires. Deux bananes restent toutes seules.', piles:[{nom:'poissons',e:'🐟',n:3},{nom:'bananes',e:'🍌',n:5,seuls:2}], humeur:'montre'},
    {texte:'Je barre ces deux bananes-là.', piles:[{nom:'poissons',e:'🐟',n:3},{nom:'bananes',e:'🍌',n:5,barres:2}], humeur:'montre'},
    {texte:'Maintenant il y en a autant des deux côtés. Il fallait en barrer deux.', piles:[{nom:'poissons',e:'🐟',n:3},{nom:'bananes',e:'🍌',n:3}], humeur:'bravo'}
  ],
    visuel:{t:'rangees',lignes:[{nom:'poissons',e:'🐟',n:3},{nom:'bananes',e:'🍌',n:5}]}},
  technique:"Relie un objet du haut à un objet du bas, paire par paire. Ceux qui restent tout seuls à la fin, compte-les : c’est exactement ce qu’il faut enlever ou ajouter.",
  gen(o){
    const [A,B]=deuxCollections();
    const n1=rnd(2, o&&o.facile?5:7);
    const ecart=rnd(1, o&&o.facile?2:4);
    const barrer=Math.random()<.5;
    const n2=n1+ecart;
    return {
      consigne: barrer ? 'Combien faut-il en barrer pour qu’il y en ait autant ?'
                       : 'Combien faut-il en ajouter pour qu’il y en ait autant ?',
      voix: barrer
        ? 'Il y a plus de '+B.nom+' que '+deMot(A.nom)+'. Combien faut-il barrer de '+B.nom+' pour qu’il y en ait autant ?'
        : 'Il manque des '+A.nom+'. Combien faut-il en ajouter pour qu’il y en ait autant que '+deMot(B.nom)+' ?',
      visuel:{t:'rangees',lignes:[{nom:A.nom,e:A.e,n:n1},{nom:B.nom,e:B.e,n:n2}]},
      type:'nombre', reponse:ecart, choix:choixNb(ecart,0,8,3),
      indice:'Fais des paires, et compte ceux qui restent tout seuls.',
      explication:'Il y a '+n1+' '+A.nom+' et '+n2+' '+B.nom+'. L’écart est de '+ecart+'.'
    };
  }};

SAVOIRS['ranger-3']={dom:'calcul',nom:'Le plus petit, le plus grand parmi trois',
  lecon:{titre:'Ranger les nombres',
    lignes:["Pour ranger des nombres, on cherche d’abord le plus petit.",
            "Le plus petit, c’est celui qu’on dit en premier quand on compte.",
            "Le plus grand, c’est celui qu’on dit en dernier."],
    demo:[
    {texte:'Trois nombres : sept, deux, cinq. Lequel est le plus petit ?', grand:{avant:'7   2   5'}},
    {texte:'Je compte depuis zéro. Le premier que je rencontre, c’est deux.', grand:{avant:'7   ',fort:'2',apres:'   5'}, humeur:'montre'},
    {texte:'Le dernier que je rencontre, c’est sept : c’est le plus grand.', grand:{avant:'',fort:'7',apres:'   2   5'}, humeur:'montre'},
    {texte:'Rangés du plus petit au plus grand : deux, cinq, sept.', grand:{avant:'2   5   7'}, humeur:'bravo'}
  ],
    visuel:{t:'calcul',v:'7 · 2 · 5'}},
  technique:"Compte à voix haute depuis zéro. Le premier de tes trois nombres que tu rencontres est le plus petit ; le dernier est le plus grand.",
  gen(o){
    const s=new Set();
    while(s.size<3) s.add(rnd(0, o&&o.facile?9:10));
    const t=[...s];
    const petit=Math.random()<.55;
    const rep=petit?Math.min.apply(null,t):Math.max.apply(null,t);
    return {
      consigne:'Quel est le plus '+(petit?'petit':'grand')+' ?',
      voix:'Regarde ces trois nombres. Quel est le plus '+(petit?'petit':'grand')+' ?',
      visuel:{t:'calcul',v:mel(t.slice()).join('   ')},
      type:'nombre', reponse:rep,
      choix:mel(t.slice()).map(v=>({t:String(v),v:v})),
      indice:'Compte depuis zéro et vois lequel arrive '+(petit?'en premier':'en dernier')+'.',
      explication:'Rangés du plus petit au plus grand : '+t.slice().sort((x,y)=>x-y).join(', ')+'.'
    };
  }};

const PROG={
  /* CP1 — ce que le champion travaille en ce moment. Les accents sont découpés en marches :
     reconnaître l'accent, puis l'entendre, puis le trouver dans un mot, puis le choisir. */
  cp1:{ lecture:['accent-nommer','accent-entendre','accent-trouver','accents',
                 'lire-syllabe','premiere-syllabe','syllabe-p','syllabe-l','mot-en-syllabes',
                 'voyelle-manquante','son-ou','mot-image'],
        calcul:['plus-moins-autant','autant-que','beaucoup-un-peu','comparer-10','ranger-3',
                'signe','suite-10','avant-apres','compter','combien-en-tout','calcul-10',
                'calcul-trou','moitie-objets','probleme-10','formes'] },
  /* CP2 — la suite de l'année, déjà prête */
  cp2:{ lecture:['son-complexe','syllabes-compter','lire-mot','lettre-manquante','phrase','son-lettre'],
        calcul:['addition2','soustraction','dizaines','double','probleme','suite2','lire-nombre'] }
};

return {SAVOIRS:SAVOIRS, PROG:PROG,
        MOTS:MOTS, SONS:SONS, SYLLABES:SYLLABES, SYL_MOTS:SYL_MOTS, SONS2:SONS2,
        TROUS:TROUS, PHRASES:PHRASES, PRENOMS:PRENOMS, OBJETS:OBJETS};
};
