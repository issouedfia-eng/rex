/* ============================================================
   Les schémas de sciences.

   Deux familles :
     PICTOS   — un seul objet, dessiné net, sans légende. Ils servent de
                RÉPONSES : l'enfant touche le bon dessin.
     PLANCHES — un schéma légendé, comme au tableau. Ils servent d'ÉNONCÉ :
                l'enfant regarde et donne le nom.

   Rien d'autre ici : pas de logique, pas de question. Du dessin.
   Le moteur ne lit jamais ce fichier ; c'est contenu-sciences.js qui pioche.
   ============================================================ */
window.SCHEMAS = (function(){
"use strict";

/* enveloppe commune : un carré qui s'adapte à son conteneur */
function p(vb, corps){ return '<svg viewBox="'+vb+'" class="picto" xmlns="http://www.w3.org/2000/svg">'+corps+'</svg>'; }
function L(x,y,t,ancre){ return '<text x="'+x+'" y="'+y+'" class="lg"'+(ancre?' text-anchor="'+ancre+'"':'')+'>'+t+'</text>'; }
function fleche(x1,y1,x2,y2){ return '<path d="M'+x1+','+y1+' L'+x2+','+y2+'" class="fl"/>'; }

const PEAU='#E0A878', PEAU2='#C98A5B', OS='#F2E8D5', OS2='#D9C9A8',
      ROUGE='#D9534F', ROSE='#F2A7A3', BLEU='#2F6FE4', BLEUC='#9DC2F5',
      VERT='#3FA45B', VERTC='#A5D6B0', JAUNE='#F2C94C', GRIS='#5B6472', BRUN='#8B5E34';

/* ------------------------------------------------------------
   PICTOS — les réponses à toucher
   ------------------------------------------------------------ */
const PICTOS = {

/* --- les cinq organes des sens --- */
nez: p('0 0 100 100',
  '<path d="M50,14 q-5,26 -13,44 q-6,13 5,16 q8,2 8,-6" fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="3"/>'+
  '<path d="M50,14 q5,26 13,44 q6,13 -5,16 q-8,2 -8,-6" fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="3"/>'+
  '<ellipse cx="38" cy="76" rx="7" ry="4.5" fill="#6B4328"/>'+
  '<ellipse cx="62" cy="76" rx="7" ry="4.5" fill="#6B4328"/>'+
  '<path d="M26,84 q24,10 48,0" stroke="'+PEAU2+'" stroke-width="3" fill="none"/>'),

oeil: p('0 0 100 100',
  '<path d="M8,50 q42,-34 84,0 q-42,34 -84,0 Z" fill="#fff" stroke="'+GRIS+'" stroke-width="4"/>'+
  '<circle cx="50" cy="50" r="19" fill="#5B8DD9"/>'+
  '<circle cx="50" cy="50" r="9" fill="#17202E"/>'+
  '<circle cx="44" cy="44" r="4" fill="#fff" opacity=".9"/>'+
  '<path d="M8,50 q42,-34 84,0" stroke="'+GRIS+'" stroke-width="5" fill="none"/>'+
  '<path d="M16,30 l-6,-9 M50,18 v-10 M84,30 l6,-9" stroke="'+GRIS+'" stroke-width="4" stroke-linecap="round"/>'),

oreille: p('0 0 100 100',
  '<path d="M64,14 q-34,0 -36,32 q-2,26 10,40 q10,12 18,2 q6,-8 -2,-14 q-8,-6 -2,-14 q6,-8 16,-6" '+
    'fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="4"/>'+
  '<path d="M58,34 q-16,2 -16,18 q0,12 8,18" fill="none" stroke="'+PEAU2+'" stroke-width="4"/>'+
  '<ellipse cx="52" cy="52" rx="6" ry="9" fill="#6B4328"/>'),

langue: p('0 0 100 100',
  '<path d="M18,32 q32,-18 64,0 q4,22 -14,28 q-18,6 -36,0 q-18,-6 -14,-28 Z" fill="'+ROSE+'" stroke="'+ROUGE+'" stroke-width="3"/>'+
  '<path d="M26,54 q24,34 48,0 q4,30 -24,34 q-28,-4 -24,-34 Z" fill="'+ROUGE+'" stroke="#A33A36" stroke-width="3"/>'+
  '<path d="M50,62 v22" stroke="#A33A36" stroke-width="3"/>'),

peau: p('0 0 100 100',
  '<path d="M34,88 V44 q0,-8 7,-8 q7,0 7,8 V26 q0,-8 7,-8 q7,0 7,8 v18 q0,-8 7,-8 q7,0 7,8 v12 q0,-8 6,-8 q6,0 6,8 v20 q0,16 -18,16 H52 q-18,0 -18,-16 Z" '+
    'fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="4" stroke-linejoin="round"/>'+
  '<path d="M12,64 h16 M14,74 h14 M18,84 h10" stroke="'+GRIS+'" stroke-width="3" stroke-linecap="round" opacity=".55"/>'),

/* --- système nerveux --- */
cerveau: p('0 0 100 100',
  '<path d="M24,46 q-8,-22 14,-28 q8,-12 24,-4 q20,-4 22,16 q10,14 -4,24 q2,18 -18,18 q-14,8 -26,-4 q-16,-2 -12,-22 Z" '+
    'fill="'+ROSE+'" stroke="'+ROUGE+'" stroke-width="4"/>'+
  '<path d="M50,20 v52 M34,30 q12,10 0,22 M66,30 q-12,12 0,24 M28,56 q14,2 20,10" '+
    'fill="none" stroke="#A33A36" stroke-width="3" opacity=".8"/>'+
  '<path d="M48,72 q2,14 -4,22" fill="none" stroke="'+JAUNE+'" stroke-width="7" stroke-linecap="round"/>'),

nerf: p('0 0 100 100',
  '<circle cx="26" cy="50" r="15" fill="'+JAUNE+'" stroke="#B8900F" stroke-width="3"/>'+
  '<path d="M20,40 l-8,-8 M18,60 l-9,7 M26,35 v-10" stroke="#B8900F" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M41,50 h40" stroke="'+JAUNE+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M41,50 h40" stroke="#B8900F" stroke-width="2" stroke-dasharray="7 6"/>'+
  '<path d="M81,50 l10,-9 M81,50 l10,9 M81,50 h10" stroke="'+JAUNE+'" stroke-width="6" stroke-linecap="round"/>'),

moelle: p('0 0 100 100',
  (function(){ let h=''; for(let i=0;i<6;i++){ const y=16+i*13;
    h+='<rect x="34" y="'+y+'" width="32" height="10" rx="4" fill="'+OS+'" stroke="'+OS2+'" stroke-width="3"/>'; }
    return h; })()+
  '<path d="M50,16 v78" stroke="'+JAUNE+'" stroke-width="7" stroke-linecap="round" opacity=".95"/>'+
  '<path d="M50,16 v78" stroke="#B8900F" stroke-width="2" stroke-dasharray="6 7"/>'),

/* --- les os --- */
'os-long': p('0 0 100 100',
  '<path d="M30,16 a11,11 0 1,1 14,12 l2,44 a11,11 0 1,1 -14,-12 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M56,22 a11,11 0 1,1 14,12 l2,46 a11,11 0 1,1 -14,-12 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M38,38 l2,34 M64,44 l2,34" stroke="'+OS2+'" stroke-width="2.5" opacity=".7"/>'),

'os-court': p('0 0 100 100',
  '<rect x="32" y="34" width="36" height="32" rx="13" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<rect x="26" y="26" width="20" height="18" rx="8" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<rect x="56" y="56" width="20" height="18" rx="8" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'),

'os-plat': p('0 0 100 100',
  '<path d="M18,38 q32,-22 64,0 q6,26 -14,34 q-18,8 -36,0 q-20,-8 -14,-34 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M30,44 q20,-10 40,0 M28,56 q22,-8 44,0" stroke="'+OS2+'" stroke-width="2.5" fill="none" opacity=".7"/>'),

/* --- muscle, tendon, articulation --- */
muscle: p('0 0 100 100',
  '<path d="M8,50 h18" stroke="#F3F0E6" stroke-width="12" stroke-linecap="round" stroke="'+OS2+'"/>'+
  '<path d="M26,50 q14,-26 24,-26 q10,0 24,26 q-14,26 -24,26 q-10,0 -24,-26 Z" fill="'+ROUGE+'" stroke="#A33A36" stroke-width="4"/>'+
  '<path d="M34,50 q16,-14 32,0 M34,50 q16,14 32,0" stroke="#A33A36" stroke-width="2.5" fill="none" opacity=".75"/>'+
  '<path d="M74,50 h18" stroke="'+OS2+'" stroke-width="12" stroke-linecap="round"/>'),

articulation: p('0 0 100 100',
  '<path d="M50,8 v28 a16,16 0 0,0 0,32" fill="none" stroke="'+OS+'" stroke-width="18" stroke-linecap="round"/>'+
  '<path d="M50,8 v28 a16,16 0 0,0 0,32" fill="none" stroke="'+OS2+'" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M50,92 V66 a16,16 0 0,1 0,-26" fill="none" stroke="'+OS+'" stroke-width="18" stroke-linecap="round"/>'+
  '<path d="M50,92 V66 a16,16 0 0,1 0,-26" fill="none" stroke="'+OS2+'" stroke-width="3" stroke-linecap="round"/>'+
  '<ellipse cx="50" cy="50" rx="19" ry="11" fill="'+BLEUC+'" opacity=".85"/>'+
  '<path d="M31,38 q-8,12 0,24 M69,38 q8,12 0,24" stroke="'+VERT+'" stroke-width="5" fill="none" stroke-linecap="round"/>'),

/* --- la plante --- */
'racine-pivotante': p('0 0 100 100',
  '<path d="M10,40 h80" stroke="'+BRUN+'" stroke-width="3" stroke-dasharray="6 5" opacity=".7"/>'+
  '<path d="M50,8 v32" stroke="'+VERT+'" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M50,40 v48" stroke="'+BRUN+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M50,54 l-16,10 M50,66 l16,10 M50,78 l-12,8" stroke="'+BRUN+'" stroke-width="4" stroke-linecap="round"/>'),

'racine-fasciculee': p('0 0 100 100',
  '<path d="M10,40 h80" stroke="'+BRUN+'" stroke-width="3" stroke-dasharray="6 5" opacity=".7"/>'+
  '<path d="M50,8 v32" stroke="'+VERT+'" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M50,40 q-24,20 -28,46 M50,40 q-10,24 -12,48 M50,40 v48 M50,40 q10,24 12,48 M50,40 q24,20 28,46" '+
    'stroke="'+BRUN+'" stroke-width="5" fill="none" stroke-linecap="round"/>'),

'racine-tubereuse': p('0 0 100 100',
  '<path d="M10,40 h80" stroke="'+BRUN+'" stroke-width="3" stroke-dasharray="6 5" opacity=".7"/>'+
  '<path d="M50,8 v32" stroke="'+VERT+'" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M50,40 q-22,12 -16,30 q6,18 16,20 q10,-2 16,-20 q6,-18 -16,-30 Z" fill="#E08A3C" stroke="#A85E1E" stroke-width="4"/>'+
  '<path d="M50,92 v6" stroke="#A85E1E" stroke-width="4" stroke-linecap="round"/>'),

'feuille-simple': p('0 0 100 100',
  '<path d="M50,88 q-34,-20 -22,-48 q12,-28 22,-28 q10,0 22,28 q12,28 -22,48 Z" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="4"/>'+
  '<path d="M50,88 V16" stroke="'+VERT+'" stroke-width="3"/>'),

'feuille-dentelee': p('0 0 100 100',
  '<path d="M50,90 L30,74 l6,-6 l-8,-8 l7,-6 l-8,-8 l8,-7 l-6,-8 l10,-6 l-4,-9 l15,-6 L50,10 '+
    'l0,0 l0,0 l5,4 l15,6 l-4,9 l10,6 l-6,8 l8,7 l-8,8 l7,6 l-8,8 l6,6 Z" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3.5" stroke-linejoin="round"/>'+
  '<path d="M50,90 V12" stroke="'+VERT+'" stroke-width="3"/>'),

'feuille-palmee': p('0 0 100 100',
  '<path d="M50,92 V58 M50,58 L22,34 M50,58 L34,16 M50,58 L66,16 M50,58 L78,34" stroke="'+VERT+'" stroke-width="4" stroke-linecap="round"/>'+
  '<path d="M50,58 q-20,-6 -28,-24 q20,2 28,24 Z M50,58 q-14,-16 -16,-42 q16,14 16,42 Z '+
    'M50,58 q14,-16 16,-42 q-16,14 -16,42 Z M50,58 q20,-6 28,-24 q-20,2 -28,24 Z" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3"/>'),

'feuille-composee': p('0 0 100 100',
  '<path d="M50,92 V14" stroke="'+VERT+'" stroke-width="4" stroke-linecap="round"/>'+
  (function(){ let h=''; [30,48,66].forEach(function(y){
     h+='<ellipse cx="32" cy="'+y+'" rx="16" ry="8" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3"/>'+
        '<ellipse cx="68" cy="'+y+'" rx="16" ry="8" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3"/>'; });
     return h+'<ellipse cx="50" cy="18" rx="10" ry="8" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3"/>'; })()),

/* --- les accidents des os --- */
fracture: p('0 0 100 100',
  '<path d="M36,12 a10,10 0 1,1 13,11 l3,20 l-16,6 l-3,-26 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M36,49 l16,-6 l4,34 a10,10 0 1,1 -13,11 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M33,41 l10,4 l-8,5 l12,4" stroke="#D9534F" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<path d="M66,30 l12,-8 M72,48 h14 M66,66 l12,8" stroke="#D9534F" stroke-width="4" stroke-linecap="round"/>'),

luxation: p('0 0 100 100',
  '<path d="M44,10 v26 a14,14 0 0,0 0,20" fill="none" stroke="'+OS+'" stroke-width="16" stroke-linecap="round"/>'+
  '<path d="M44,10 v26 a14,14 0 0,0 0,20" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M64,92 V70 a14,14 0 0,0 -4,-22" fill="none" stroke="'+OS+'" stroke-width="16" stroke-linecap="round"/>'+
  '<path d="M64,92 V70 a14,14 0 0,0 -4,-22" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<ellipse cx="44" cy="58" rx="13" ry="9" fill="'+BLEUC+'" opacity=".7"/>'+
  '<path d="M30,70 q8,8 18,6" stroke="#D9534F" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<text x="78" y="62" font-family="system-ui" font-size="26" fill="#D9534F" font-weight="700">!</text>'),

entorse: p('0 0 100 100',
  '<path d="M50,8 v30 a12,12 0 0,0 0,24" fill="none" stroke="'+OS+'" stroke-width="16" stroke-linecap="round"/>'+
  '<path d="M50,8 v30 a12,12 0 0,0 0,24" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M50,92 V70 a12,12 0 0,1 0,-24" fill="none" stroke="'+OS+'" stroke-width="16" stroke-linecap="round"/>'+
  '<path d="M50,92 V70 a12,12 0 0,1 0,-24" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M34,40 q-7,10 -2,20" stroke="'+VERT+'" stroke-width="5" fill="none" stroke-linecap="round"/>'+
  '<path d="M66,40 q5,7 4,12 M70,62 q0,4 -2,8" stroke="#D9534F" stroke-width="5" fill="none" stroke-linecap="round"/>'+
  '<ellipse cx="68" cy="56" rx="12" ry="12" fill="#D9534F" opacity=".22"/>'),

attelle: p('0 0 100 100',
  '<path d="M44,12 a9,9 0 1,1 12,10 l3,56 a9,9 0 1,1 -12,10 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<rect x="24" y="26" width="10" height="50" rx="4" fill="#C98A4B" stroke="#8B5E34" stroke-width="3"/>'+
  '<rect x="66" y="26" width="10" height="50" rx="4" fill="#C98A4B" stroke="#8B5E34" stroke-width="3"/>'+
  '<path d="M20,38 h60 M20,56 h60 M20,72 h60" stroke="#F6F2E7" stroke-width="7" stroke-linecap="round"/>'),

bandage: p('0 0 100 100',
  '<path d="M50,10 v28 a12,12 0 0,0 0,24 v30" stroke="'+PEAU+'" stroke-width="26" fill="none" stroke-linecap="round"/>'+
  '<path d="M26,42 q24,-10 48,0 M24,54 q26,-10 52,0 M26,66 q24,-10 48,0" stroke="#F6F2E7" '+
    'stroke-width="11" fill="none" stroke-linecap="round"/>'+
  '<path d="M74,42 l10,-7 M76,66 l10,7" stroke="#CFC6B2" stroke-width="4" stroke-linecap="round"/>'),

'dos-droit': p('0 0 100 100',
  '<circle cx="50" cy="18" r="11" fill="'+PEAU+'"/>'+
  '<path d="M50,30 v48" stroke="'+OS2+'" stroke-width="10" stroke-linecap="round"/>'+
  '<path d="M32,42 h36" stroke="'+PEAU+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M50,78 l-14,16 M50,78 l14,16" stroke="'+PEAU+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M18,96 h64" stroke="'+VERT+'" stroke-width="6" stroke-linecap="round"/>'),

'dos-courbe': p('0 0 100 100',
  '<circle cx="36" cy="22" r="11" fill="'+PEAU+'"/>'+
  '<path d="M40,34 q22,16 12,44" stroke="'+OS2+'" stroke-width="10" fill="none" stroke-linecap="round"/>'+
  '<path d="M28,46 q20,-8 32,4" stroke="'+PEAU+'" stroke-width="9" fill="none" stroke-linecap="round"/>'+
  '<path d="M52,78 l-14,16 M52,78 l14,16" stroke="'+PEAU+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M18,96 h64" stroke="#D9534F" stroke-width="6" stroke-linecap="round"/>'+
  '<text x="76" y="34" font-family="system-ui" font-size="24" fill="#D9534F" font-weight="700">✗</text>'),

/* --- les trois parties du corps --- */
tete: p('0 0 100 100',
  '<ellipse cx="50" cy="48" rx="30" ry="33" fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="4"/>'+
  '<path d="M20,42 q30,-32 60,0 q-6,-28 -30,-28 q-24,0 -30,28 Z" fill="#2B2118"/>'+
  '<circle cx="39" cy="48" r="4" fill="#1F2937"/><circle cx="61" cy="48" r="4" fill="#1F2937"/>'+
  '<path d="M40,64 q10,9 20,0" stroke="#7A4A28" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
  '<path d="M50,82 v12" stroke="'+PEAU2+'" stroke-width="10" stroke-linecap="round"/>'),

tronc: p('0 0 100 100',
  '<path d="M30,16 q20,-8 40,0 l6,56 q-26,8 -52,0 Z" fill="'+BLEUC+'" stroke="'+BLEU+'" stroke-width="4"/>'+
  '<path d="M26,46 q24,8 48,0" stroke="'+BLEU+'" stroke-width="3.5" stroke-dasharray="7 5" fill="none"/>'+
  '<path d="M44,28 a7,7 0 1,1 6,6 a7,7 0 1,1 6,-6 q0,8 -6,13 q-6,-5 -6,-13 Z" fill="'+ROUGE+'"/>'+
  '<ellipse cx="50" cy="60" rx="11" ry="8" fill="'+VERT+'" opacity=".8"/>'),

membre: p('0 0 100 100',
  '<path d="M28,14 q10,-6 18,2 l10,30" stroke="'+BLEUC+'" stroke-width="15" fill="none" stroke-linecap="round"/>'+
  '<path d="M56,46 l12,28" stroke="'+PEAU+'" stroke-width="14" fill="none" stroke-linecap="round"/>'+
  '<circle cx="56" cy="46" r="9" fill="'+OS+'" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M68,74 q10,8 2,16 q-10,6 -14,-4" fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="3.5"/>')
};

/* ------------------------------------------------------------
   PLANCHES — les schémas légendés, pour l'énoncé
   ------------------------------------------------------------ */
const PLANCHES = {

corps: p('-80 -10 500 250',
  '<ellipse cx="150" cy="40" rx="25" ry="28" fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="3"/>'+
  '<path d="M124,38 q26,-28 52,0 q-5,-24 -26,-24 q-21,0 -26,24 Z" fill="#2B2118"/>'+
  '<path d="M126,80 q24,-10 48,0 l8,76 q-32,10 -64,0 Z" fill="'+BLEUC+'" stroke="'+BLEU+'" stroke-width="3"/>'+
  '<path d="M126,86 q-22,24 -20,54 M174,86 q22,24 20,54" stroke="'+PEAU+'" stroke-width="13" fill="none" stroke-linecap="round"/>'+
  '<path d="M136,158 l-6,56 M164,158 l6,56" stroke="'+PEAU+'" stroke-width="14" fill="none" stroke-linecap="round"/>'+
  '<path d="M120,124 q30,8 60,0" stroke="'+BLEU+'" stroke-width="3" stroke-dasharray="7 5" fill="none"/>'+
  fleche(126,40,66,40)+L(62,44,'la tête','end')+
  fleche(124,112,60,112)+L(56,116,'le tronc','end')+
  fleche(190,120,250,120)+L(254,124,'4 membres')+
  fleche(186,126,250,142)+L(254,146,'(2 bras,')+L(254,162,'2 jambes)')+
  L(150,196,'le diaphragme sépare','middle')+L(150,212,'thorax et abdomen','middle')),

'os-long': p('-80 -10 500 250',
  '<path d="M96,28 a20,20 0 1,1 26,22 l8,130 a20,20 0 1,1 -26,-22 Z" fill="'+OS+'" stroke="'+OS2+'" stroke-width="4"/>'+
  '<path d="M104,58 q14,-6 22,0 l6,96 q-14,6 -24,0 Z" fill="#FBF6EA" stroke="'+OS2+'" stroke-width="2.5"/>'+
  '<path d="M110,66 q8,-4 12,0 l5,80 q-8,4 -12,0 Z" fill="'+JAUNE+'" opacity=".9"/>'+
  '<path d="M100,34 q18,-10 26,8" stroke="'+ROSE+'" stroke-width="5" fill="none"/>'+
  fleche(94,34,52,22)+L(48,26,'les deux têtes','end')+
  fleche(96,96,52,88)+L(48,92,'le périoste','end')+
  fleche(104,120,52,124)+L(48,128,'l’os compact','end')+
  fleche(118,104,180,88)+L(184,92,'l’os spongieux')+
  fleche(120,140,180,152)+L(184,156,'la moelle jaune')+
  fleche(126,178,184,196)+L(188,200,'le corps de l’os')),

articulation: p('-80 -10 500 250',
  '<path d="M150,14 v62 a26,26 0 0,0 0,44" fill="none" stroke="'+OS+'" stroke-width="30" stroke-linecap="round"/>'+
  '<path d="M150,14 v62 a26,26 0 0,0 0,44" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M150,216 v-62 a26,26 0 0,1 0,-44" fill="none" stroke="'+OS+'" stroke-width="30" stroke-linecap="round"/>'+
  '<path d="M150,216 v-62 a26,26 0 0,1 0,-44" fill="none" stroke="'+OS2+'" stroke-width="3"/>'+
  '<ellipse cx="150" cy="115" rx="30" ry="16" fill="'+BLEUC+'" opacity=".9"/>'+
  '<path d="M120,92 q-14,24 0,48 M180,92 q14,24 0,48" stroke="'+VERT+'" stroke-width="9" fill="none" stroke-linecap="round"/>'+
  fleche(140,52,80,44)+L(76,48,'un os','end')+
  fleche(160,180,224,190)+L(228,194,'l’autre os')+
  fleche(146,108,76,112)+L(72,116,'le cartilage','end')+
  fleche(154,124,224,128)+L(228,132,'la synovie')+
  fleche(118,118,66,154)+L(62,158,'les ligaments','end')),

muscle: p('-80 -10 500 250',
  '<path d="M18,115 h56" stroke="'+OS2+'" stroke-width="20" stroke-linecap="round"/>'+
  '<path d="M74,115 q34,-62 76,-62 q42,0 76,62 q-34,62 -76,62 q-42,0 -76,-62 Z" fill="'+ROUGE+'" stroke="#A33A36" stroke-width="4"/>'+
  '<path d="M98,115 q52,-34 104,0 M98,115 q52,34 104,0 M110,115 h80" stroke="#A33A36" stroke-width="3" fill="none" opacity=".7"/>'+
  '<path d="M226,115 h56" stroke="'+OS2+'" stroke-width="20" stroke-linecap="round"/>'+
  fleche(40,105,40,56)+L(40,50,'le tendon','middle')+
  fleche(260,105,260,56)+L(260,50,'le tendon','middle')+
  fleche(150,150,150,200)+L(150,216,'le ventre du muscle','middle')),

nerveux: p('-80 -10 500 250',
  '<path d="M126,26 q-24,-4 -22,22 q-14,10 2,26 q-2,20 22,20 q16,10 32,-4 q22,2 20,-20 q14,-14 -2,-26 q2,-20 -22,-18 q-16,-10 -30,0 Z" '+
    'fill="'+ROSE+'" stroke="'+ROUGE+'" stroke-width="4"/>'+
  '<path d="M150,30 v62 M126,42 q16,12 0,26 M174,42 q-16,14 0,28" fill="none" stroke="#A33A36" stroke-width="3" opacity=".75"/>'+
  '<path d="M150,94 v110" stroke="'+JAUNE+'" stroke-width="12" stroke-linecap="round"/>'+
  '<path d="M150,94 v110" stroke="#B8900F" stroke-width="2.5" stroke-dasharray="8 8"/>'+
  '<path d="M150,124 l-54,16 M150,150 l54,16 M150,176 l-54,16 M150,196 l54,14" '+
    'stroke="'+JAUNE+'" stroke-width="7" stroke-linecap="round"/>'+
  fleche(118,44,62,36)+L(58,40,'le cerveau','end')+
  L(58,56,'(dans le crâne)','end')+
  fleche(158,120,228,104)+L(232,108,'la moelle')+L(232,124,'épinière')+
  fleche(104,186,56,200)+L(52,204,'les nerfs','end')),

oeil: p('-80 -10 500 250',
  '<circle cx="150" cy="112" r="78" fill="#FBFBFD" stroke="'+GRIS+'" stroke-width="4"/>'+
  '<path d="M72,112 a78,78 0 0,1 30,-60 l0,120 a78,78 0 0,1 -30,-60 Z" fill="#E8EEF7"/>'+
  '<path d="M76,86 q-22,26 0,52" fill="#CFE3FA" stroke="'+BLEU+'" stroke-width="4"/>'+
  '<path d="M92,74 v22 M92,128 v22" stroke="#7A4A28" stroke-width="10" stroke-linecap="round"/>'+
  '<ellipse cx="104" cy="112" rx="13" ry="26" fill="#17202E"/>'+
  '<ellipse cx="122" cy="112" rx="15" ry="30" fill="'+BLEUC+'" opacity=".92" stroke="'+BLEU+'" stroke-width="3"/>'+
  '<path d="M190,58 a78,78 0 0,1 0,108" fill="none" stroke="'+ROUGE+'" stroke-width="7"/>'+
  '<path d="M226,112 q30,-6 50,-20 M226,112 q30,6 50,20 M226,112 h50" stroke="'+JAUNE+'" stroke-width="8" stroke-linecap="round"/>'+
  fleche(72,112,30,76)+L(26,80,'la cornée','end')+
  fleche(92,80,52,42)+L(48,46,'l’iris','end')+
  fleche(104,140,56,178)+L(52,182,'la pupille','end')+
  fleche(130,146,166,196)+L(170,200,'le cristallin')+
  fleche(196,96,248,62)+L(252,66,'la rétine')+
  fleche(250,124,266,150)+L(220,172,'le nerf optique')),

oreille: p('-80 -10 500 250',
  '<path d="M70,30 q-44,10 -40,66 q4,56 34,86 q22,20 34,2 q10,-16 -6,-28 q-16,-12 -2,-26 q12,-14 28,-10" '+
    'fill="'+PEAU+'" stroke="'+PEAU2+'" stroke-width="4"/>'+
  '<path d="M118,120 h46" stroke="#6B4328" stroke-width="18" stroke-linecap="round" opacity=".85"/>'+
  '<ellipse cx="170" cy="120" rx="6" ry="24" fill="#E7D7C2" stroke="'+PEAU2+'" stroke-width="3"/>'+
  '<rect x="182" y="92" width="18" height="14" rx="5" fill="'+OS+'" stroke="'+OS2+'" stroke-width="3"/>'+
  '<rect x="202" y="104" width="18" height="14" rx="5" fill="'+OS+'" stroke="'+OS2+'" stroke-width="3"/>'+
  '<rect x="222" y="116" width="18" height="14" rx="5" fill="'+OS+'" stroke="'+OS2+'" stroke-width="3"/>'+
  '<path d="M244,128 q18,10 14,34" fill="none" stroke="'+VERTC+'" stroke-width="12" stroke-linecap="round"/>'+
  '<path d="M258,162 q14,12 24,10" stroke="'+JAUNE+'" stroke-width="8" fill="none" stroke-linecap="round"/>'+
  fleche(50,56,22,34)+L(18,38,'le pavillon','end')+
  fleche(130,132,110,196)+L(106,200,'le conduit','end')+L(106,216,'auditif','end')+
  fleche(170,96,186,46)+L(190,42,'le tympan')+
  fleche(210,90,236,52)+L(240,48,'marteau, enclume,')+L(240,64,'étrier')+
  fleche(272,178,282,206)+L(286,210,'nerf auditif','end')),

plante: p('-80 -10 500 250',
  '<path d="M20,118 h260" stroke="'+BRUN+'" stroke-width="4" stroke-dasharray="9 7"/>'+
  '<path d="M150,118 V34" stroke="'+VERT+'" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M150,70 q-34,-10 -44,-34 q32,2 44,34 Z M150,56 q34,-10 44,-34 q-32,2 -44,34 Z '+
    'M150,96 q-32,-6 -42,-28 q30,0 42,28 Z" fill="'+VERTC+'" stroke="'+VERT+'" stroke-width="3.5"/>'+
  '<circle cx="150" cy="30" r="9" fill="'+JAUNE+'" stroke="#B8900F" stroke-width="3"/>'+
  '<path d="M150,118 v84" stroke="'+BRUN+'" stroke-width="10" stroke-linecap="round"/>'+
  '<path d="M150,140 l-30,20 M150,164 l30,20 M150,184 l-24,18 M150,200 l20,14" '+
    'stroke="'+BRUN+'" stroke-width="5" stroke-linecap="round"/>'+
  fleche(186,60,244,44)+L(248,48,'partie')+L(248,64,'aérienne')+
  fleche(118,82,58,70)+L(54,74,'tige, branches,','end')+L(54,90,'feuilles','end')+
  fleche(182,172,242,160)+L(246,164,'partie')+L(246,180,'souterraine')+
  fleche(120,156,56,166)+L(52,170,'racine et','end')+L(52,186,'radicelles','end'))
};

/* ------------------------------------------------------------
   PLANCHES RÉELLES — de vraies planches d'anatomie, en français.

   Elles remplacent mes dessins partout où il en existe une bonne :
   l'enfant retient mieux une image qu'il reverra dans un livre.
   Toutes viennent de Wikimedia Commons et demandent un crédit —
   il s'affiche sous l'image, ne pas le retirer. Voir anatomie/CREDITS.md.

   Les autres notions gardent mes dessins, faute de planche française
   correcte : l'articulation trouvée avait ses légendes coupées, celle
   des sortes d'os et celle de la feuille sont en anglais ou bien trop
   savantes pour un CM1.
   ------------------------------------------------------------ */
const REELLES = {
  corps:    {f:'anatomie/squelette.png', c:'Mariana Ruiz Villarreal — domaine public',
             alt:'Squelette humain de face, légendé en français'},
  'os-long':{f:'anatomie/os-long.png',   c:'Mary Ann Clark / OpenStax — CC BY 4.0',
             alt:'Coupe d’un os long : périoste, os compact, os spongieux, moelle'},
  oeil:     {f:'anatomie/oeil.png',      c:'Wikimedia Commons — CC BY-SA 3.0',
             alt:'Coupe de l’œil humain légendée en français'},
  nerveux:  {f:'anatomie/nerveux.png',   c:'Medium69 et Jmarchn — CC BY-SA 4.0',
             alt:'Le système nerveux : cerveau, moelle épinière et nerfs'}
};
function reelle(k){
  const r=REELLES[k];
  return '<figure class="planche"><img src="'+r.f+'" alt="'+r.alt+'" loading="lazy">'+
         '<figcaption>'+r.c+'</figcaption></figure>';
}
Object.keys(REELLES).forEach(function(k){ PLANCHES[k]=reelle(k); });

/* ------------------------------------------------------------
   Le style des dessins : il vit ici, pas dans rex.css, parce que
   seules les pages de sciences s'en servent.
   ------------------------------------------------------------ */
const CSS = `
.schema{display:block;width:100%;max-width:520px;margin:0 auto}
.schema svg{width:100%;height:auto;display:block}
svg.picto{display:block;width:100%;height:auto}
.schema .lg{font-family:'Baloo 2',system-ui,sans-serif;font-weight:700;font-size:13px;fill:#4A3F33}
.schema .fl{stroke:#9A8B76;stroke-width:2;fill:none;stroke-dasharray:5 4}
.schema .planche{margin:0}
.schema .planche img{width:100%;max-height:52vh;object-fit:contain;display:block;border-radius:14px;background:#fff}
.schema .planche figcaption{margin-top:6px;font-family:system-ui,sans-serif;font-size:11px;
  color:#9A8B76;text-align:center}
/* un picto en réponse : le bouton devient une vignette */
.rep:has(svg.picto){padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px}
.rep svg.picto{max-width:118px}
.rep .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (max-width:640px){ .rep svg.picto{max-width:88px} .schema .lg{font-size:15px} }
`;
const st=document.createElement('style');
st.textContent=CSS;
document.head.appendChild(st);

return {PICTOS:PICTOS, PLANCHES:PLANCHES};
})();
