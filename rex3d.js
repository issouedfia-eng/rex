/* ============================================================
   Rex en trois dimensions.

   Pas de modèle téléchargé : le dinosaure est construit ici, pièce
   par pièce, avec des sphères, des cônes et des cylindres. Il bouge
   par le code, image par image — il respire, il marche, il croise
   les bras, il se penche pour expliquer.

   Si la machine ne sait pas faire de 3D, rien ne se passe et
   rex.js garde le dessin en SVG.
   ============================================================ */
window.REX3D = (function(){
"use strict";

const SRC_THREE = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

const C = {
  peau:      0x4FBF89,
  peauSombre:0x2E9E6B,
  ventre:    0xF7E3B0,
  bouche:    0x8E3F50,
  langue:    0xE2718A,
  dent:      0xFFFFFF,
  oeil:      0xFFFFFF,
  pupille:   0x2A2018,
  sol:       0xF0E6CE,
  lunettes:  0x3A2A1E,
  bois:      0xC98A4B,
  fete:      0xF2994A
};

/* les tenues selon la matière */
const TENUES = {
  lecture: {chapeau:0x3D7EA6, echarpe:0x5BA8FF, nom:'béret de lecture'},
  calcul:  {chapeau:0xF2994A, echarpe:0xF6C64B, nom:'casquette de calcul'},
  neutre:  {chapeau:0x8E6BB8, echarpe:0xB49CFF, nom:'tenue de tous les jours'}
};

let THREE=null, scene, camera, rendu, horloge;
let racine, corps, tete, machoire, brasG, brasD, jambeG, jambeD, queue=[];
let lunettes, baguette, chapeau, echarpe, casquette, paupiere;
let pupilles=[], petits=[], confettis=[], fetesJusqu=0;
let hote=null, anime=false, pret=false;
const BASE_Y = .18;          /* presque de face : il regarde l'enfant */
const BASE_PENCHE = .34;     /* le corps penche en avant, la queue fait contrepoids */

/* l'état visé, et l'état courant : on glisse de l'un à l'autre */
const vise = {penche:0, brasG:0, brasD:0, croise:0, tete:0, saut:0, queueVit:1,
              lunettes:0, baguette:0, chapeau:0, pas:0, tourne:0, bouche:0};
const etat = Object.assign({}, vise);
let humeurNom='', tenueNom='neutre', parleEnCours=false, clignote=0, prochainClin=3;

/* ---------- petites fabriques ---------- */
function piece(geo, couleur, parent, x, y, z){
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({color:couleur}));
  m.position.set(x||0, y||0, z||0);
  m.castShadow = true;
  (parent||scene).add(m);
  return m;
}
const sphere = (r, seg) => new THREE.SphereGeometry(r, seg||18, seg||14);
const boite   = (x,y,z) => new THREE.BoxGeometry(x,y,z);
const cone    = (r,h,s) => new THREE.ConeGeometry(r,h,s||12);
const cyl     = (r1,r2,h,s) => new THREE.CylinderGeometry(r1,r2,h,s||12);

function construire(){
  racine = new THREE.Group(); scene.add(racine);

  /* --- corps --- */
  corps = new THREE.Group(); racine.add(corps);
  const tronc = piece(sphere(1), C.peau, corps, 0, 1.45, 0);
  tronc.scale.set(1.05, 1.15, 1.0);
  const ventre = piece(sphere(.78), C.ventre, corps, 0, 1.3, .55);
  ventre.scale.set(.95, 1.0, .6);

  /* piques du dos */
  [[0,2.3,-.5,.22],[0,2.0,-.85,.2],[0,1.6,-1.05,.17]].forEach(function(p){
    const s = piece(cone(p[3], p[3]*2.2, 8), C.peauSombre, corps, p[0], p[1], p[2]);
    s.rotation.x = -0.7;
  });

  /* --- queue, en segments --- */
  let parent = corps;
  for(let i=0;i<5;i++){
    const g = new THREE.Group();
    g.position.set(0, i===0?1.3:.12, i===0?-.9:-.5);
    g.rotation.x = i===0 ? -.55 : -.18;
    parent.add(g);
    const r = .42 - i*.07;
    /* les segments s'étirent et se chevauchent : une queue continue, pas un chapelet */
    piece(sphere(r), C.peau, g, 0, 0, -.26).scale.set(1, .95, 1.7);
    if(i<3) piece(cone(r*.42, r*.95, 7), C.peauSombre, g, 0, r*.85, -.2).rotation.x = -.5;
    queue.push(g); parent = g;
  }

  /* --- tête --- */
  piece(sphere(.4), C.peau, corps, 0, 2.25, .45).scale.set(.8,.8,.9);   /* le cou */
  tete = new THREE.Group(); tete.position.set(0, 2.62, .82); corps.add(tete);
  const crane = piece(sphere(.72), C.peau, tete, 0, 0, 0);
  crane.scale.set(1, .92, 1.05);
  const museau = piece(sphere(.5), C.peau, tete, 0, -.16, .78);
  museau.scale.set(.82, .66, 1.55);
  const bout = piece(sphere(.33), C.peau, tete, 0, -.18, 1.25);
  bout.scale.set(.8, .7, .8);
  /* intérieur de la gueule */
  piece(sphere(.4), C.bouche, tete, 0, -.3, .9).scale.set(.85,.5,1.5);

  machoire = new THREE.Group(); machoire.position.set(0, -.34, .2); tete.add(machoire);
  const mach = piece(sphere(.42), C.peauSombre, machoire, 0, -.04, .62);
  mach.scale.set(.78, .36, 1.5);
  piece(sphere(.28), C.langue, machoire, 0, .03, .7).scale.set(.75,.25,1.2);
  [-.2,0,.2].forEach(function(x){
    piece(cone(.055,.15,6), C.dent, machoire, x, .12, 1.0);
  });
  [-.24,-.08,.08,.24].forEach(function(x){
    const d = piece(cone(.06,.17,6), C.dent, tete, x, -.34, 1.0);
    d.rotation.x = Math.PI;
  });

  /* yeux */
  [[-.33,.26,.38],[.33,.26,.38]].forEach(function(p, k){
    const blanc = piece(sphere(.24,16), C.oeil, tete, p[0], p[1], p[2]);
    blanc.scale.set(1,1.05,.8);
    const pup = piece(sphere(.12,14), C.pupille, tete, p[0]*1.05, p[1]-.01, p[2]+.14);
    pupilles.push({m:pup, x:p[0]*1.05});
    piece(sphere(.045,10), 0xFFFFFF, tete, p[0]*1.05-.05, p[1]+.07, p[2]+.2);
    if(k===0){
      paupiere = piece(sphere(.25,16), C.peau, tete, p[0], p[1], p[2]);
      paupiere.scale.set(1.02,0.02,0.85);
      paupiere.userData.y = p[1];
    }
  });
  piece(sphere(.05,8), C.peauSombre, tete, -.12, -.1, 1.5);
  piece(sphere(.05,8), C.peauSombre, tete,  .12, -.1, 1.5);

  /* --- bras --- */
  function bras(cote){
    const g = new THREE.Group();
    g.position.set(cote*.82, 1.62, .42); corps.add(g);
    const b = piece(cyl(.15,.12,.7,10), C.peau, g, 0, -.34, 0);
    b.castShadow = true;
    const main = piece(sphere(.16), C.peau, g, 0, -.62, .04);
    [-.09,0,.09].forEach(function(x){
      piece(cone(.04,.14,6), C.peau, main, x, -.1, .06).rotation.x = Math.PI;
    });
    return g;
  }
  brasG = bras(-1); brasD = bras(1);

  /* --- jambes --- */
  function jambe(cote){
    const g = new THREE.Group();
    g.position.set(cote*.45, .95, 0); racine.add(g);
    piece(sphere(.42), C.peau, g, 0, -.05, 0).scale.set(.9,1,.9);
    piece(cyl(.2,.18,.55,10), C.peau, g, 0, -.5, 0);
    const pied = piece(boite(.5,.2,.75), C.peauSombre, g, 0, -.82, .18);
    pied.receiveShadow = true;
    return g;
  }
  jambeG = jambe(-1); jambeD = jambe(1);

  /* --- accessoires --- */
  lunettes = new THREE.Group(); tete.add(lunettes);
  [[-.3],[.3]].forEach(function(p){
    const anneau = new THREE.Mesh(new THREE.TorusGeometry(.26,.035,8,20),
      new THREE.MeshLambertMaterial({color:C.lunettes}));
    anneau.position.set(p[0], .2, .64); lunettes.add(anneau);
  });
  const pont = piece(cyl(.025,.025,.2,6), C.lunettes, lunettes, 0, .2, .66);
  pont.rotation.z = Math.PI/2;
  lunettes.visible = true;

  baguette = new THREE.Group(); brasD.add(baguette);
  const bat = piece(cyl(.035,.035,1.5,8), C.bois, baguette, 0, -.5, .5);
  bat.rotation.x = -0.5;
  piece(sphere(.1), C.fete, baguette, 0, .05, 1.1);
  baguette.visible = false;

  chapeau = new THREE.Group(); chapeau.position.set(0,.6,0); tete.add(chapeau);
  const pointe = piece(cone(.38,.8,14), C.fete, chapeau, 0, .35, 0);
  piece(sphere(.12), 0xF6C64B, chapeau, 0, .78, 0);
  chapeau.visible = false;

  /* la tenue : un gilet sur le torse et une casquette, qui changent de couleur
     selon la matière du moment */
  echarpe = new THREE.Group(); corps.add(echarpe);
  const gilet = piece(cyl(.99,1.03,.52,20), TENUES.neutre.echarpe, echarpe, 0, 1.78, 0);
  gilet.material.side = THREE.DoubleSide;
  gilet.scale.set(1.01,1,.98);
  const col = new THREE.Mesh(new THREE.TorusGeometry(.5,.1,8,20),
    new THREE.MeshLambertMaterial({color:TENUES.neutre.chapeau}));
  col.position.set(0,2.18,.42); col.rotation.x=.5; echarpe.add(col);

  casquette = new THREE.Group(); casquette.position.set(0,.52,.05); tete.add(casquette);
  const calotte = piece(sphere(.56,16), TENUES.neutre.chapeau, casquette, 0, -.08, 0);
  calotte.scale.set(1,.55,1);
  const visiere = piece(cyl(.52,.52,.07,18), TENUES.neutre.chapeau, casquette, 0, -.14, .5);
  visiere.scale.set(1,1,.6);

  /* ombre portée */
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(14,14),
    new THREE.ShadowMaterial({opacity:.16}));
  sol.rotation.x = -Math.PI/2; sol.position.y = .08; sol.receiveShadow = true;
  scene.add(sol);
}

/* ============================================================
   La fête : des petits dinosaures sortent et dansent,
   et des pastilles de couleur volent en l'air.
   ============================================================ */
const COULEURS_FETE = [0xF2994A, 0xF6C64B, 0x56C98C, 0x5BA8FF, 0xFF8E7F, 0xB49CFF];

function construireLaFete(){
  /* trois petits dinosaures, cachés sous le décor jusqu'à la bonne réponse */
  [[-2.1,.32],[2.1,.28],[-1.1,.24]].forEach(function(p, i){
    const g = new THREE.Group();
    g.position.set(p[0], -3, .4 + i*.3);
    g.scale.setScalar(p[1]*2.1);
    scene.add(g);
    const c = piece(sphere(.5), i===1 ? 0x7FD6A6 : C.peau, g, 0, .5, 0);
    c.scale.set(1,1.05,.95);
    const t2 = piece(sphere(.34), i===1 ? 0x7FD6A6 : C.peau, g, 0, 1.08, .22);
    t2.scale.set(1,.9,1.15);
    piece(sphere(.2), C.peau, g, 0, 1.0, .55).scale.set(.75,.6,1.3);
    piece(sphere(.1,10), C.oeil, g, -.15, 1.2, .4);
    piece(sphere(.1,10), C.oeil, g,  .15, 1.2, .4);
    piece(sphere(.05,8), C.pupille, g, -.15, 1.2, .48);
    piece(sphere(.05,8), C.pupille, g,  .15, 1.2, .48);
    const q = piece(cone(.17,.7,8), C.peau, g, 0, .5, -.5);
    q.rotation.x = 1.9;
    piece(cyl(.1,.08,.3,8), C.peau, g, -.3, .12, 0);
    piece(cyl(.1,.08,.3,8), C.peau, g,  .3, .12, 0);
    petits.push({g:g, base:p[0], phase:i*1.1, vie:0, style:0});
  });

  /* les pastilles */
  for(let i=0;i<46;i++){
    const m = piece(new THREE.CircleGeometry(.11, 8),
                    COULEURS_FETE[i % COULEURS_FETE.length], scene, 0, -5, 0);
    m.material.side = THREE.DoubleSide;
    m.castShadow = false;
    confettis.push({m:m, vx:0, vy:0, vz:0, rx:0, rz:0, vie:0});
  }
}

/* ------------------------------------------------------------
   Douze façons de fêter. On en tire une au sort à chaque bonne
   réponse, jamais deux fois la même d'affilée.
   `tf` = le temps écoulé depuis le début de la fête, en secondes.
   ------------------------------------------------------------ */
function pivoteAutourDuVentre(a, saut){
  /* tourner autour des pieds ferait un grand arc ridicule : on compense
     pour que le tonneau se fasse autour de son ventre. */
  racine.rotation.x = -a;
  racine.position.y = (saut||0) + 1.3 * (1 - Math.cos(a));
  racine.position.z = -1.3 * Math.sin(a);
}

const FETES = [
  {nom:'saut de joie', duree:2.8, jouer:function(tf){
    racine.position.y = Math.abs(Math.sin(tf*4.4)) * 1.05;
    brasG.rotation.x = -2.3; brasD.rotation.x = -2.3;
    brasG.rotation.z = -.3;  brasD.rotation.z = .3;
    corps.rotation.x = BASE_PENCHE - .2;
    tete.rotation.x = -.35;
  }},

  {nom:'salto avant', duree:2.6, jouer:function(tf){
    const p = Math.min(1, tf/1.5);
    const saut = Math.sin(Math.PI*p) * 1.6;
    pivoteAutourDuVentre(p*Math.PI*2, saut);
    brasG.rotation.x = -1.7; brasD.rotation.x = -1.7;
    jambeG.rotation.x = -1.2; jambeD.rotation.x = -1.2;
  }},

  {nom:'toupie', duree:2.8, jouer:function(tf){
    racine.rotation.y = BASE_Y + tf*7.5;
    racine.position.y = Math.abs(Math.sin(tf*5.2)) * .4;
    brasG.rotation.x = -.5; brasD.rotation.x = -.5;
    brasG.rotation.z = 1.3; brasD.rotation.z = -1.3;
    queue.forEach(function(g,i){ g.rotation.y = Math.sin(tf*9 - i*.5) * .4; });
  }},

  {nom:'danse de côté', duree:3.2, jouer:function(tf){
    racine.position.x = Math.sin(tf*2.6) * 1.1;
    racine.rotation.y = BASE_Y + Math.sin(tf*2.6) * .7;
    racine.position.y = Math.abs(Math.sin(tf*5.2)) * .22;
    brasG.rotation.x = -1.3 + Math.sin(tf*5.2) * .8;
    brasD.rotation.x = -1.3 - Math.sin(tf*5.2) * .8;
    corps.rotation.z = Math.sin(tf*2.6) * .18;
  }},

  {nom:'rugissement', duree:2.6, jouer:function(tf){
    const p = Math.min(1, tf/.6);
    corps.rotation.x = BASE_PENCHE - p*.5;
    tete.rotation.x = -.9*p;
    machoire.rotation.x = .75 + Math.sin(tf*16)*.12;
    brasG.rotation.x = -2.4; brasD.rotation.x = -2.4;
    brasG.rotation.z = -.8;  brasD.rotation.z = .8;
    racine.position.y = Math.max(0, Math.sin(tf*3)) * .25;
  }},

  {nom:'tape dans les mains', duree:3, jouer:function(tf){
    const bat = Math.abs(Math.sin(tf*7));
    brasG.rotation.x = -1.5; brasD.rotation.x = -1.5;
    brasG.rotation.z = .35 + bat*.75; brasD.rotation.z = -.35 - bat*.75;
    brasG.position.z = .42 + bat*.3;  brasD.position.z = .42 + bat*.3;
    racine.position.y = Math.abs(Math.sin(tf*3.5)) * .3;
    tete.rotation.z = Math.sin(tf*3.5) * .12;
  }},

  {nom:'course sur place', duree:2.8, jouer:function(tf){
    jambeG.rotation.x = Math.sin(tf*11) * .9;
    jambeD.rotation.x = -Math.sin(tf*11) * .9;
    brasG.rotation.x = -.8 + Math.sin(tf*11) * .7;
    brasD.rotation.x = -.8 - Math.sin(tf*11) * .7;
    corps.rotation.x = BASE_PENCHE + .18;
    racine.position.y = Math.abs(Math.sin(tf*11)) * .12;
  }},

  {nom:'la vague', duree:3, jouer:function(tf){
    corps.rotation.x = BASE_PENCHE + Math.sin(tf*4) * .28;
    tete.rotation.x = -BASE_PENCHE*.75 + Math.sin(tf*4 - .9) * .4;
    brasG.rotation.x = -1 + Math.sin(tf*4 - .5) * .9;
    brasD.rotation.x = -1 + Math.sin(tf*4 - 1.3) * .9;
    queue.forEach(function(g,i){ g.rotation.x = -.2 + Math.sin(tf*4 - i*.8) * .3; });
    racine.position.y = Math.abs(Math.sin(tf*2)) * .14;
  }},

  {nom:'tonneau latéral', duree:2.6, jouer:function(tf){
    const p = Math.min(1, tf/1.6);
    racine.rotation.z = p*Math.PI*2;
    racine.position.y = Math.sin(Math.PI*p) * .9;
    brasG.rotation.x = -2; brasD.rotation.x = -2;
  }},

  {nom:'moonwalk', duree:3, jouer:function(tf){
    racine.position.x = -Math.sin(tf*1.5) * 1.3;
    racine.rotation.y = BASE_Y + .5;
    jambeG.rotation.x = Math.sin(tf*7) * .55;
    jambeD.rotation.x = -Math.sin(tf*7) * .55;
    brasG.rotation.x = -1.1; brasD.rotation.x = -.4;
    corps.rotation.x = BASE_PENCHE - .12;
    tete.rotation.y = -.4;
  }},

  {nom:'révérence', duree:2.8, jouer:function(tf){
    const p = Math.min(1, tf/1);
    corps.rotation.x = BASE_PENCHE + p*.75;
    tete.rotation.x = -BASE_PENCHE*.75 + p*.3;
    brasG.rotation.x = -.3; brasD.rotation.x = -1.9;
    brasD.rotation.z = -.9;
    if(tf > 1.6){ racine.position.y = Math.abs(Math.sin((tf-1.6)*5)) * .7; corps.rotation.x = BASE_PENCHE - .2; }
  }},

  {nom:'tour de piste', duree:3.2, jouer:function(tf){
    const a = tf*2.1;
    racine.position.x = Math.sin(a) * 1.5;
    racine.position.z = Math.cos(a) * .6 - .6;
    racine.rotation.y = BASE_Y + Math.cos(a) * .9;
    jambeG.rotation.x = Math.sin(tf*10) * .7;
    jambeD.rotation.x = -Math.sin(tf*10) * .7;
    brasG.rotation.x = -1.6; brasD.rotation.x = -1.6;
    racine.position.y = Math.abs(Math.sin(tf*10)) * .1;
  }}
];
let feteIndex = -1, feteDebut = 0;

function fete(duree){
  if(!pret) return;
  /* on se fie à l'horloge du navigateur : celle de la 3D se remet à zéro
     dès qu'on lui demande le temps écoulé, et la fête ne démarrait jamais. */
  let i = Math.floor(Math.random() * FETES.length);
  if(i === feteIndex) i = (i + 1 + Math.floor(Math.random()*(FETES.length-1))) % FETES.length;
  feteIndex = i;
  const f = FETES[i];
  feteDebut = Date.now();
  const combien = Math.max(duree || 0, f.duree);
  fetesJusqu = feteDebut + combien * 1000;
  petits.forEach(function(p, k){ p.vie = combien - k*.15; p.g.position.y = 0; p.style = (i + k) % 4; });
  confettis.forEach(function(c, i){
    const a = Math.random()*Math.PI*2;
    /* on les lance devant lui et au-dessus de sa tête : rien ne les cache */
    c.m.position.set((Math.random()-.5)*2.2, 2.9 + Math.random()*.6, 1.0 + Math.random()*.8);
    c.vx = Math.cos(a) * (1.4 + Math.random()*2.2);
    c.vy = 3.4 + Math.random()*3.2;
    c.vz = Math.sin(a) * (.3 + Math.random()*.6);
    c.rx = (Math.random()-.5)*9; c.rz = (Math.random()-.5)*9;
    c.vie = 2.4 + Math.random()*1.1;
  });
}

function animerLaFete(t, dt){
  /* Chaque petit a son propre compte à rebours, comme les pastilles :
     tant qu'il lui reste du temps, il est sur scène et il danse. */
  petits.forEach(function(p){
    if(p.vie <= 0){ if(p.g.position.y > -2.9) p.g.position.y = -3; return; }
    p.vie -= dt;
    const f = t*1 + p.phase;
    switch(p.style){
      case 1:  /* ils tournent sur eux-mêmes */
        p.g.rotation.y = f*5.5;
        p.g.position.y = Math.abs(Math.sin(t*5 + p.phase)) * .3;
        p.g.position.x = p.base; break;
      case 2:  /* ils sautent à tour de rôle, en cascade */
        p.g.position.y = Math.max(0, Math.sin(t*4.5 + p.phase*1.6)) * .8;
        p.g.rotation.z = Math.sin(t*4.5 + p.phase) * .2;
        p.g.position.x = p.base; break;
      case 3:  /* ils se balancent d'un pied sur l'autre */
        p.g.position.x = p.base + Math.sin(t*3 + p.phase) * .5;
        p.g.rotation.z = Math.sin(t*3 + p.phase) * .3;
        p.g.position.y = Math.abs(Math.sin(t*6 + p.phase)) * .16; break;
      default: /* la danse de base */
        p.g.position.x = p.base + Math.sin(t*2.4 + p.phase) * .32;
        p.g.position.y = Math.abs(Math.sin(t*6 + p.phase)) * .34;
        p.g.rotation.y = Math.sin(t*2.4 + p.phase) * .7;
        p.g.rotation.z = Math.sin(t*6 + p.phase) * .14;
    }
  });
  confettis.forEach(function(c){
    if(c.vie <= 0){ if(c.m.position.y > -4) c.m.position.y = -5; return; }
    c.vie -= dt;
    c.vy -= 11 * dt;
    c.m.position.x += c.vx * dt;
    c.m.position.y += c.vy * dt;
    c.m.position.z += c.vz * dt;
    c.m.rotation.x += c.rx * dt;
    c.m.rotation.z += c.rz * dt;
    if(c.m.position.y < .15){ c.vie = 0; c.m.position.y = -5; }
  });
}

/* ============================================================
   Les airs : chacun vise une posture, et le corps y glisse
   ============================================================ */
const AIRS = {
  '':          {penche:0,   brasG:0,   brasD:0,   croise:0, tete:0,    saut:0,  queueVit:1,   lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:0},
  attend:      {penche:.05, brasG:0,   brasD:0,   croise:1, tete:.08,  saut:0,  queueVit:.7,  lunettes:0, baguette:0, chapeau:0, pas:1,  tourne:0},
  explique:    {penche:.22, brasG:-.2, brasD:-1.1,croise:0, tete:-.12, saut:0,  queueVit:1.3, lunettes:1, baguette:1, chapeau:0, pas:0,  tourne:-.15},
  montre:      {penche:.1,  brasG:0,   brasD:-1.5,croise:0, tete:-.2,  saut:0,  queueVit:1.1, lunettes:0, baguette:1, chapeau:0, pas:0,  tourne:-.3},
  encourage:   {penche:-.08,brasG:-1.5,brasD:-1.5,croise:0, tete:.05,  saut:1,  queueVit:2.2, lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:0},
  bravo:       {penche:-.12,brasG:-2,  brasD:-2,  croise:0, tete:0,    saut:1.6,queueVit:2.8, lunettes:0, baguette:0, chapeau:1, pas:0,  tourne:0},
  oups:        {penche:.28, brasG:.25, brasD:.25, croise:0, tete:.3,   saut:0,  queueVit:.35, lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:0},
  reflechit:   {penche:.12, brasG:0,   brasD:-.9, croise:0, tete:-.25, saut:0,  queueVit:.5,  lunettes:1, baguette:0, chapeau:0, pas:0,  tourne:.2},
  coucou:      {penche:0,   brasG:0,   brasD:-2.2,croise:0, tete:.06,  saut:.3, queueVit:1.8, lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:0},
  danse:       {penche:0,   brasG:-1.2,brasD:-1.2,croise:0, tete:0,    saut:.8, queueVit:2.6, lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:0},
  regarde:     {penche:0,   brasG:0,   brasD:0,   croise:0, tete:.18,  saut:0,  queueVit:1.2, lunettes:0, baguette:0, chapeau:0, pas:0,  tourne:.25}
};

function humeur(nom){
  const a = AIRS[nom] || AIRS[''];
  humeurNom = nom || '';
  Object.keys(a).forEach(function(k){ vise[k] = a[k]; });
}
function parle(oui){ parleEnCours = !!oui; }
function tenue(matiere){
  const t = TENUES[matiere] || TENUES.neutre;
  tenueNom = matiere || 'neutre';
  if(echarpe && echarpe.children[0]) echarpe.children[0].material.color.setHex(t.echarpe);
  if(echarpe && echarpe.children[1]) echarpe.children[1].material.color.setHex(t.chapeau);
  if(casquette) casquette.children.forEach(function(c){ c.material.color.setHex(t.chapeau); });
  if(chapeau) chapeau.children[0].material.color.setHex(t.fete || C.fete);
}

/* ---------- la boucle ---------- */
function boucle(){
  if(!anime) return;
  requestAnimationFrame(boucle);
  const dt = Math.min(horloge.getDelta(), .05);
  const t  = horloge.getElapsedTime();

  /* on glisse vers la posture visée */
  Object.keys(vise).forEach(function(k){
    etat[k] += (vise[k] - etat[k]) * Math.min(1, dt * 6);
  });

  /* respiration, toujours */
  const souffle = Math.sin(t * 1.6) * .035;
  corps.position.y = souffle;
  corps.scale.setScalar(1 + souffle * .25);

  /* le saut */
  const saut = etat.saut > .02 ? Math.abs(Math.sin(t * 5.5)) * etat.saut * .55 : 0;
  racine.position.y = saut;

  /* le corps se penche, la tête suit */
  corps.rotation.x = BASE_PENCHE + etat.penche * .5;
  tete.rotation.x  = etat.tete - BASE_PENCHE * .75;
  tete.rotation.y  = etat.tourne + Math.sin(t * .6) * .04;

  /* les bras : croisés, ou levés */
  if(etat.croise > .02){
    brasG.rotation.x = -1.15; brasD.rotation.x = -1.15;
    brasG.rotation.z =  .95 * etat.croise; brasD.rotation.z = -.95 * etat.croise;
    brasG.position.z = .32 + .25 * etat.croise; brasD.position.z = .32 + .25 * etat.croise;
  } else {
    const agite = parleEnCours ? Math.sin(t * 7) * .12 : 0;
    brasG.rotation.x = etat.brasG + agite; brasD.rotation.x = etat.brasD - agite;
    brasG.rotation.z = 0; brasD.rotation.z = 0;
    brasG.position.z = .32; brasD.position.z = .32;
  }

  /* la queue ondule, segment après segment */
  queue.forEach(function(g, i){
    g.rotation.y = Math.sin(t * 1.9 * etat.queueVit - i * .6) * .22;
    g.rotation.x = .08 + Math.sin(t * 1.2 - i * .4) * .05;
  });

  /* le professeur fait les cent pas devant le tableau */
  if(etat.pas > .02){
    const x = Math.sin(t * .45) * 1.15 * etat.pas;
    racine.position.x = x;
    racine.rotation.y = BASE_Y + (Math.cos(t * .45) > 0 ? .45 : -.5);
    const marche = Math.abs(Math.cos(t * .45)) > .25 ? Math.sin(t * 5.2) * .3 : 0;
    jambeG.rotation.x =  marche; jambeD.rotation.x = -marche;
    racine.position.y = saut + Math.abs(Math.sin(t * 5.2)) * .05 * etat.pas;
  } else {
    racine.position.x += (0 - racine.position.x) * Math.min(1, dt*4);
    racine.rotation.y += (BASE_Y + etat.tourne*.3 - racine.rotation.y) * Math.min(1, dt*4);
    jambeG.rotation.x += (0 - jambeG.rotation.x) * Math.min(1, dt*6);
    jambeD.rotation.x += (0 - jambeD.rotation.x) * Math.min(1, dt*6);
  }

  /* la gueule quand il parle */
  const cible = parleEnCours ? (.18 + Math.abs(Math.sin(t * 11)) * .42) : .02;
  etat.bouche += (cible - etat.bouche) * Math.min(1, dt * 14);
  machoire.rotation.x = etat.bouche;

  /* cligner des yeux */
  clignote -= dt;
  if(clignote < -0.14){ prochainClin = 2.5 + Math.random()*3.5; clignote = prochainClin; }
  const ferme = (clignote < 0 && clignote > -.14);
  if(paupiere) paupiere.scale.y = ferme ? 1.02 : .02;

  /* les pupilles gardent l'enfant dans l'œil, même quand il se tourne */
  const regard = -racine.rotation.y * .13;
  pupilles.forEach(function(p){ p.m.position.x = p.x + regard; });

  animerLaFete(t, dt);

  /* La fête passe par-dessus tout le reste : elle écrit la posture en dernier. */
  if(Date.now() < fetesJusqu && FETES[feteIndex]){
    FETES[feteIndex].jouer((Date.now() - feteDebut) / 1000, dt);
  } else if(feteIndex >= 0){
    /* on remet le corps d'aplomb en douceur */
    racine.rotation.x += (0 - racine.rotation.x) * Math.min(1, dt*7);
    racine.rotation.z += (0 - racine.rotation.z) * Math.min(1, dt*7);
    racine.position.z += (0 - racine.position.z) * Math.min(1, dt*7);
    corps.rotation.z  += (0 - corps.rotation.z)  * Math.min(1, dt*7);
    tete.rotation.z   += (0 - tete.rotation.z)   * Math.min(1, dt*7);
    if(Math.abs(racine.rotation.x) < .01 && Math.abs(racine.rotation.z) < .01) feteIndex = -1;
  }

  /* accessoires */
  /* les lunettes ne quittent plus son nez : c'est un maître */
  baguette.visible = etat.baguette > .5;
  chapeau.visible  = etat.chapeau  > .5;
  if(casquette) casquette.visible = !chapeau.visible;
  if(chapeau.visible) chapeau.rotation.z = Math.sin(t*3) * .12;

  rendu.render(scene, camera);
}

/* ---------- montage ---------- */
function demarrer(ou){
  hote = typeof ou === 'string' ? document.querySelector(ou) : ou;
  if(!hote) return false;

  scene = new THREE.Scene();
  const l = hote.clientWidth || 320, h = hote.clientHeight || 320;
  camera = new THREE.PerspectiveCamera(32, l/h, .1, 100);
  camera.position.set(0, 2.5, 10.2);
  camera.lookAt(0, 1.45, 0);

  try{ rendu = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
  catch(e){ return false; }
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  rendu.setSize(l, h);
  rendu.shadowMap.enabled = true;
  rendu.shadowMap.type = THREE.PCFSoftShadowMap;
  hote.innerHTML = '';
  hote.appendChild(rendu.domElement);
  rendu.domElement.style.cssText = 'width:100%;height:100%;display:block';

  scene.add(new THREE.AmbientLight(0xFFF3E0, .72));
  const soleil = new THREE.DirectionalLight(0xFFFFFF, .85);
  soleil.position.set(3.5, 7, 5);
  soleil.castShadow = true;
  soleil.shadow.mapSize.set(1024,1024);
  soleil.shadow.camera.left=-5; soleil.shadow.camera.right=5;
  soleil.shadow.camera.top=5; soleil.shadow.camera.bottom=-5;
  scene.add(soleil);
  scene.add(new THREE.DirectionalLight(0x9BD7FF, .28).translateX(-5));

  construire();
  construireLaFete();
  horloge = new THREE.Clock();
  anime = true; pret = true;
  humeur('');
  boucle();

  window.addEventListener('resize', redimensionner);
  if(window.ResizeObserver){ new ResizeObserver(redimensionner).observe(hote); }
  return true;
}

function redimensionner(){
  if(!pret || !hote) return;
  const l = hote.clientWidth, h = hote.clientHeight;
  if(!l || !h) return;
  camera.aspect = l/h; camera.updateProjectionMatrix();
  rendu.setSize(l, h);
}

function monter(ou){
  return new Promise(function(res){
    if(pret) return res(true);
    /* pas de 3D possible : on laisse le dessin plat */
    try{
      const c = document.createElement('canvas');
      if(!(c.getContext('webgl') || c.getContext('experimental-webgl'))) return res(false);
    }catch(e){ return res(false); }

    if(window.THREE){ THREE = window.THREE; return res(demarrer(ou)); }
    const s = document.createElement('script');
    s.src = SRC_THREE;
    s.onload = function(){ THREE = window.THREE; res(THREE ? demarrer(ou) : false); };
    s.onerror = function(){ res(false); };
    document.head.appendChild(s);
    setTimeout(function(){ if(!pret) res(false); }, 9000);
  });
}

return {monter:monter, humeur:humeur, parle:parle, tenue:tenue, fete:fete,
        pret:function(){ return pret; }, TENUES:TENUES,
        fetes:FETES.map(function(f){ return f.nom; }),
        ouSontLesPetits:function(){ return petits.map(function(p){
          return {x:+p.g.position.x.toFixed(2), y:+p.g.position.y.toFixed(2),
                  z:+p.g.position.z.toFixed(2), ech:+p.g.scale.x.toFixed(2),
                  visible:p.g.visible}; }); }};
})();
