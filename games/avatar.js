// ציור הדמות של GimiGames. משותף לאיבנט פורים ולמשחקים שבהם הדמות מופיעה.
const $ = id => document.getElementById(id);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ================= ציור ================= */
const E = (c, f, x, y, rx, ry = rx, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, 7); c.fill(); };
const R = (c, f, x, y, w, h, r = 0) => { c.fillStyle = f; c.beginPath(); r && c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); };
const paths = {}, pth = d => paths[d] || (paths[d] = new Path2D(d));
const P = (c, f, d) => { c.fillStyle = f; c.fill(pth(d)); };
const L = (c, s, w, d) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(pth(d)); };
const em = (c, e, x, y, s) => { c.font = s + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(e, x, y); };

// בגד: [צבע, צבע שני, סגנון, גלימה, זנב]
const BODY = {
  clown:['#ff5d8f','#ffc93c','dots'], cowboy:['#b5713a','#f3e2b8','vest'], esther:['#c2308a','#ffd86b','robe'], ahash:['#7a1f3d','#ffd86b','robe','#b3202e'],
  mord:['#2f6db5','#ffffff','robe'], cat:['#f29a3f','#ffe6c4','belly','','#f29a3f'], detective:['#a9804f','#5f4427','coat'], cook:['#ffffff','#d94b4b','coat'],
  robot:['#9fb4c4','#39e0d0','tech'], astro:['#f4f6fb','#ff8a3c','tech'], wizard:['#4b3bb3','#ffd86b','stars','#33277f'], mermaid:['#1fb8a8','#8ff0d8','scales'],
  ninja:['#23263a','#d93a4a','sash'], hero:['#2563eb','#ffd23f','emblem','#e0313f'], vampire:['#1d1a26','#ffffff','vest','#8d1029'], genie:['#16a5c9','#ffd86b','sash'],
  uni:['#ffffff','#ffc1e3','belly','','#ff8ad0'], dragon:['#2fae5f','#ffe08a','belly','','#2fae5f'], dino:['#7cb342','#dcedc8','belly','','#7cb342'], crown:['#ffc93c','#fff6d0','stars','#ffffff'],
  snow:['#ffffff','#d94b4b','coat'], penguin:['#22304a','#ffffff','belly'], tree:['#8a5a34','#5fae4a','dots'], bee:['#ffc93c','#2b2438','stripes','#d8f1ff'],
  knight:['#93a1b3','#c2308a','sash','#c2308a'], gamer:['#6d3bf5','#39e0d0','vest'], ozen:['#eeb154','#2b2438','belly'],
  haman:['#4a2a5e','#c9a24a','robe','#1f1230']
};
const HAND = {clown:'🎈',cowboy:'🌵',esther:'📜',ahash:'💍',mord:'🪇',cat:'🐟',detective:'🔍',cook:'🥄',robot:'🔧',astro:'🚩',wizard:'🪄',mermaid:'🐚',ninja:'⚔️',hero:'⚡',vampire:'🦇',genie:'🪔',uni:'🍭',dragon:'🔥',dino:'🦴',crown:'🏆',snow:'❄️',penguin:'🧊',tree:'🍎',bee:'🍯',knight:'🛡️',gamer:'🎮',ozen:'🥟',haman:'🎲'};
const spikes = (c, f) => P(c, f, 'M-34 -30L-38 -52L-18 -42L-12 -66L4 -45L18 -64L22 -40L40 -48L34 -26Z');
const HOOD = 'M-47 16C-60 -66 60 -66 47 16C42 -24 22 -28 0 -28C-22 -28 -42 -24 -47 16Z';
// כובעים: מרכז הראש ב-(0,0), רדיוס 42
const HAT = {
  clown:c=>{P(c,'#ff5d8f','M-42 -14C-60 -60 -88 -38 -80 -4C-66 -20 -54 -10 0 -24Z');P(c,'#4fd1c5','M42 -14C60 -60 88 -38 80 -4C66 -20 54 -10 0 -24Z');P(c,'#ffc93c','M-34 -20C-20 -50 -14 -70 4 -88C10 -60 26 -44 36 -20Z');[[-80,0],[80,0],[4,-90]].forEach(p=>E(c,'#fff3b0',p[0],p[1],7));R(c,'#fff4dc',-44,-25,88,11,5);},
  cowboy:c=>{P(c,'#9a5b2b','M-30 -28C-32 -80 -14 -78 0 -68C14 -78 32 -80 30 -28Z');E(c,'#b5713a',0,-27,66,12);R(c,'#5d3314',-31,-42,62,9);E(c,'#ffd86b',0,-38,6);},
  esther:c=>{P(c,'#ffc93c','M-32 -24L-38 -54L-18 -42L0 -70L18 -42L38 -54L32 -24C10 -34 -10 -34 -32 -24Z');E(c,'#ff5d8f',0,-44,6);E(c,'#4fd1c5',-21,-36,4);E(c,'#4fd1c5',21,-36,4);},
  ahash:c=>{P(c,'#b3202e','M-32 -34C-30 -76 30 -76 32 -34Z');P(c,'#ffc93c','M-38 -20L-44 -60L-20 -42L0 -72L20 -42L44 -60L38 -20Z');E(c,'#e0313f',0,-38,7);E(c,'#2563eb',-24,-32,5);E(c,'#2563eb',24,-32,5);},
  mord:c=>{E(c,'#fff',0,-32,50,22);E(c,'#dfe8f5',-10,-42,38,17,-.3);E(c,'#fff',12,-50,28,14,.3);L(c,'#2f6db5',4,'M-44 -26C-20 -44 10 -40 44 -30');E(c,'#ffc93c',0,-33,7);},
  cat:c=>{P(c,'#f29a3f','M-42 -10L-44 -62L-8 -36Z');P(c,'#f29a3f','M42 -10L44 -62L8 -36Z');P(c,'#ffc1c9','M-36 -22L-38 -50L-18 -36Z');P(c,'#ffc1c9','M36 -22L38 -50L18 -36Z');L(c,'#c46f1c',4,'M-10 -34L-8 -24M0 -36L0 -24M10 -34L8 -24');},
  detective:c=>{P(c,'#a9804f','M-42 -20C-42 -70 42 -70 42 -20Z');L(c,'#6f4f2b',3,'M-20 -58L-20 -20M0 -60L0 -20M20 -58L20 -20M-40 -38L40 -38');P(c,'#7a5a33','M-46 -22C-20 -34 20 -34 46 -22C30 -8 -30 -8 -46 -22Z');E(c,'#7a5a33',0,-60,12,6);},
  cook:c=>{E(c,'#fff',-24,-58,22);E(c,'#fff',24,-58,22);E(c,'#fff',0,-70,26);R(c,'#eef2f7',-34,-54,68,34,5);L(c,'#cfd8e3',2,'M-16 -48L-16 -28M0 -50L0 -28M16 -48L16 -28');},
  robot:c=>{R(c,'#9fb4c4',-46,-54,92,36,12);L(c,'#6f8494',4,'M0 -54L0 -76');E(c,'#ff5d5d',0,-80,8);R(c,'#6f8494',-54,-10,13,24,4);R(c,'#6f8494',41,-10,13,24,4);E(c,'#39e0d0',-24,-37,5);E(c,'#ffc93c',0,-37,5);E(c,'#ff5d8f',24,-37,5);},
  astro:c=>{E(c,'rgba(170,220,255,.28)',0,-2,58,56);c.strokeStyle='#f4f6fb';c.lineWidth=7;c.beginPath();c.ellipse(0,-2,58,56,0,0,7);c.stroke();L(c,'rgba(255,255,255,.8)',6,'M-42 -18C-38 -32 -30 -38 -20 -44');R(c,'#ff8a3c',-12,-66,24,11,5);},
  wizard:c=>{P(c,'#4b3bb3','M-36 -24C-18 -60 -4 -84 30 -104C20 -82 28 -56 38 -24Z');E(c,'#5f4ed0',0,-24,58,11);em(c,'⭐',0,-46,18);E(c,'#ffd86b',14,-74,4);E(c,'#ffd86b',-14,-36,3);},
  mermaid:c=>{P(c,'#e2439b','M-45 8C-56 -62 56 -62 45 8C36 -14 18 -26 -14 -24C-30 -22 -40 -12 -45 8Z');P(c,'#ff8a5c','M22 -56L28 -42L43 -41L31 -32L35 -17L22 -26L9 -17L13 -32L1 -41L16 -42Z');E(c,'#fff',-20,-38,5);E(c,'#fff',-32,-28,4);},
  ninja:c=>{P(c,'#23263a',HOOD);R(c,'#d93a4a',-45,-28,90,12,4);P(c,'#d93a4a','M42 -22L72 -38L66 -22L76 -8Z');E(c,'#d9dee8',0,-22,9);},
  hero:c=>{P(c,'#2563eb',HOOD);P(c,'#ffd23f','M6 -62L-12 -38L0 -38L-6 -20L14 -44L2 -44Z');P(c,'#e8efff','M-46 -8L-74 -40L-64 -8Z');P(c,'#e8efff','M46 -8L74 -40L64 -8Z');},
  vampire:c=>{P(c,'#15121d','M-46 10C-58 -62 58 -62 46 10C42 -14 28 -28 14 -28L0 -8L-14 -28C-28 -28 -42 -14 -46 10Z');P(c,'#8d1029','M-20 -44C-8 -52 8 -52 20 -44C8 -46 -8 -46 -20 -44Z');},
  genie:c=>{P(c,'#15313d','M-12 -38C-30 -90 34 -92 14 -38Z');P(c,'#15313d','M8 -74C40 -74 44 -50 36 -34C34 -52 20 -58 8 -60Z');R(c,'#ffc93c',-15,-46,30,10,4);P(c,'#16a5c9','M-44 -14C-38 -48 38 -48 44 -14C20 -30 -20 -30 -44 -14Z');E(c,'#ff5d8f',0,-32,6);},
  uni:c=>{P(c,'#ff8ad0','M-44 -4C-66 -50 -30 -66 -8 -52L0 -28Z');P(c,'#a78bfa','M44 -4C66 -50 30 -66 8 -52L0 -28Z');P(c,'#7dd3fc','M-18 -54C-4 -66 14 -62 20 -50L2 -24Z');P(c,'#fff','M-36 -32L-42 -62L-18 -46Z');P(c,'#fff','M36 -32L42 -62L18 -46Z');P(c,'#ffc93c','M-10 -42L0 -98L10 -42Z');L(c,'#e09a00',3,'M-7 -54L6 -60M-5 -68L4 -74');},
  dragon:c=>{spikes(c,'#ff8a3c');P(c,'#2fae5f',HOOD);P(c,'#ffe08a','M-30 -38C-48 -52 -46 -70 -36 -80C-34 -62 -24 -54 -16 -46Z');P(c,'#ffe08a','M30 -38C48 -52 46 -70 36 -80C34 -62 24 -54 16 -46Z');E(c,'#1f7f43',-9,-36,3);E(c,'#1f7f43',9,-36,3);},
  dino:c=>{spikes(c,'#f2b632');P(c,'#7cb342',HOOD);E(c,'#fff',-20,-40,8);E(c,'#fff',20,-40,8);E(c,'#1b1f3b',-19,-40,4);E(c,'#1b1f3b',19,-40,4);P(c,'#fff','M-34 -27L-28 -15L-22 -28L-14 -16L-8 -28L0 -16L8 -28L14 -16L22 -28L28 -15L34 -27Z');},
  crown:c=>{P(c,'#ffc93c','M-42 -18L-52 -72L-26 -50L0 -92L26 -50L52 -72L42 -18Z');R(c,'#f0a500',-43,-28,86,13,5);[['#ff5d8f',-52,-74],['#4fd1c5',0,-94],['#ff5d8f',52,-74],['#e0313f',0,-46]].forEach(g=>E(c,g[0],g[1],g[2],8));E(c,'#fff',-24,-21,4);E(c,'#fff',0,-21,4);E(c,'#fff',24,-21,4);},
  snow:c=>{E(c,'#22263a',0,-32,52,9);R(c,'#22263a',-31,-82,62,50,5);R(c,'#d94b4b',-31,-48,62,11);em(c,'❄️',20,-62,18);},
  penguin:c=>{P(c,'#22304a',HOOD);E(c,'#22304a',0,-54,9,12);E(c,'#22304a',10,-58,6,10,.6);},
  tree:c=>{[[-32,-28,20],[32,-28,20],[-18,-50,22],[18,-50,22],[0,-64,22],[0,-38,24]].forEach(p=>E(c,'#4f9e3d',...p));[[-30,-32],[26,-50],[-4,-66],[4,-34]].forEach(p=>E(c,'#e0313f',p[0],p[1],6));E(c,'#8fd07a',-14,-56,5);},
  bee:c=>{P(c,'#ffc93c',HOOD);L(c,'#2b2438',7,'M-38 -22C-20 -40 20 -40 38 -22M-24 -46C-10 -52 10 -52 24 -46');L(c,'#2b2438',4,'M-14 -54C-18 -72 -26 -78 -34 -78M14 -54C18 -72 26 -78 34 -78');E(c,'#2b2438',-36,-78,6);E(c,'#2b2438',36,-78,6);},
  knight:c=>{P(c,'#93a1b3','M-47 14C-60 -70 60 -70 47 14L36 14C34 -22 20 -26 0 -26C-20 -26 -34 -22 -36 14Z');R(c,'#c5cfdb',-5,-58,10,34,3);P(c,'#c2308a','M0 -56C-6 -92 -40 -98 -58 -78C-38 -84 -26 -72 -20 -54Z');E(c,'#ffd86b',-41,0,4);E(c,'#ffd86b',41,0,4);},
  gamer:c=>{L(c,'#22263a',9,'M-46 0C-52 -70 52 -70 46 0');R(c,'#6d3bf5',-56,-12,17,32,7);R(c,'#6d3bf5',39,-12,17,32,7);E(c,'#39e0d0',-48,4,4);E(c,'#39e0d0',48,4,4);L(c,'#22263a',4,'M-48 18C-46 34 -34 38 -22 36');E(c,'#39e0d0',-20,36,5);},
  ozen:c=>{L(c,'#cf8a2e',16,'M0 -96L58 -22L-58 -22Z');P(c,'#eeb154','M0 -96L58 -22L-58 -22Z');E(c,'#2b2438',0,-44,17,14);E(c,'rgba(255,255,255,.25)',-5,-49,5,3);L(c,'#cf8a2e',3,'M0 -90L0 -60M-50 -26L-18 -38M50 -26L18 -38');},
  haman:c=>{P(c,'#2a1838','M-62 -14L0 -84L62 -14C30 -32 -30 -32 -62 -14Z');L(c,'#c9a24a',4,'M-58 -16L0 -80L58 -16');E(c,'#e0313f',0,-44,7);}
};
const BACK = {   // שיער שמצויר מאחורי הגוף
  esther:c=>P(c,'#4a2a18','M-44 -10C-70 40 -54 74 -40 84L40 84C54 74 70 40 44 -10Z'),
  mermaid:c=>P(c,'#e2439b','M-44 -10C-74 34 -44 60 -60 92L60 92C44 60 74 34 44 -10Z')
};
const beard = (c, f, n) => P(c, f, `M-40 6C-38 ${n} -14 ${n + 14} 0 ${n + 18}C14 ${n + 14} 38 ${n} 40 6C28 18 18 14 0 13C-18 14 -28 18 -40 6Z`);
const stache = (c, f) => P(c, f, 'M0 14C-8 8 -20 10 -28 18C-18 24 -6 22 0 18C6 22 18 24 28 18C20 10 8 8 0 14Z');
const mouth = c => L(c, '#7c2d2d', 3, 'M-8 25Q0 31 8 25');
const FACE = {
  clown:c=>{E(c,'#fff',0,21,24,12);L(c,'#e0313f',4,'M-14 18Q0 33 14 18');E(c,'#ff3b4e',0,9,9);},
  cowboy:c=>{stache(c,'#6b3a17');P(c,'#d93a4a','M-32 34L32 34L0 62Z');}, esther:c=>{L(c,'#3a2417',3,'M-25 0L-21 -4M25 0L21 -4');P(c,'#e0316a','M-9 20Q0 15 9 20Q0 31 -9 20Z');E(c,'#ffd86b',-42,18,5);E(c,'#ffd86b',42,18,5);},
  ahash:c=>{beard(c,'#5a3118',32);stache(c,'#3f210f');mouth(c);}, mord:c=>{beard(c,'#d8dce4',46);stache(c,'#eef1f6');mouth(c);},
  cat:c=>{P(c,'#ff7d95','M-6 10L6 10L0 17Z');L(c,'#5b4632',2.5,'M-18 14L-44 8M-18 19L-44 22M18 14L44 8M18 19L44 22');},
  detective:c=>{stache(c,'#5f4427');c.strokeStyle='#ffc93c';c.lineWidth=4;c.beginPath();c.arc(16,2,13,0,7);c.stroke();L(c,'#ffc93c',2,'M28 8L34 34');},
  cook:c=>{L(c,'#3a2417',6,'M0 16C-12 22 -24 20 -27 11M0 16C12 22 24 20 27 11');E(c,'#ff9a8a',-27,14,6);E(c,'#ff9a8a',27,14,6);},
  robot:c=>{R(c,'#2b3a47',-33,-13,66,28,10);R(c,'#39e0d0',-22,-5,14,11,3);R(c,'#39e0d0',8,-5,14,11,3);R(c,'#6f8494',-14,20,28,9,3);},
  astro:c=>{R(c,'#ff8a3c',-35,-12,70,25,12);L(c,'rgba(255,255,255,.75)',5,'M-24 -4L-10 -4');}, wizard:c=>{beard(c,'#f4f6fb',60);stache(c,'#fff');L(c,'#f4f6fb',6,'M-24 -13L-9 -10M24 -13L9 -10');},
  mermaid:c=>{[-30,-23,23,30].forEach((x,i)=>E(c,'#8ff0d8',x,10+(i%2)*6,3.5));P(c,'#ff6f61','M-8 20Q0 16 8 20Q0 29 -8 20Z');}, ninja:c=>P(c,'#23263a','M-42 8C-38 46 38 46 42 8C20 14 -20 14 -42 8Z'),
  hero:c=>{P(c,'#e0313f','M-38 -8C-22 -18 22 -18 38 -8C38 18 12 18 0 6C-12 18 -38 18 -38 -8Z');E(c,'#fff',-16,1,9,7);E(c,'#fff',16,1,9,7);E(c,'#1b1f3b',-15,1,4);E(c,'#1b1f3b',15,1,4);},
  vampire:c=>{L(c,'#6a0d20',3,'M-13 21Q0 26 13 21');P(c,'#fff','M-10 23L-3 24L-6 33ZM10 23L3 24L6 33Z');L(c,'#15121d',4,'M-25 -12L-9 -7M25 -12L9 -7');},
  genie:c=>{P(c,'#15313d','M-8 33L8 33L3 54L-3 54Z');L(c,'#15313d',3.5,'M0 15C-10 19 -20 17 -24 11M0 15C10 19 20 17 24 11');E(c,'#ffc93c',-43,16,6);E(c,'#ffc93c',43,16,6);},
  uni:c=>{E(c,'#ff9fd2',-27,14,8,6);E(c,'#ff9fd2',27,14,8,6);em(c,'✨',-27,-8,12);}, dragon:c=>{E(c,'#48c878',0,18,23,14);E(c,'#1f7f43',-8,14,3);E(c,'#1f7f43',8,14,3);L(c,'#1f7f43',3,'M-12 24Q0 30 12 24');},
  dino:c=>{[[-30,8],[-24,16],[30,8],[24,16]].forEach(p=>E(c,'#7cb342',p[0],p[1],4));P(c,'#fff','M-9 25L-3 26L-6 33ZM9 25L3 26L6 33Z');},
  crown:c=>{const s='M0 -15L4 -5L15 -4L7 3L9 14L0 8L-9 14L-7 3L-15 -4L-4 -5Z';c.save();c.translate(-17,2);P(c,'#ffc93c',s);c.translate(34,0);P(c,'#ffc93c',s);c.restore();E(c,'#1b1f3b',-17,2,4);E(c,'#1b1f3b',17,2,4);},
  snow:c=>{P(c,'#ff8a3c','M-2 4L34 12L-2 17Z');[[-16,24],[-8,28],[0,29],[8,28],[16,24]].forEach(p=>E(c,'#22263a',p[0],p[1],2.6));},
  penguin:c=>{P(c,'#ff9f2e','M-13 12L13 12L0 28Z');E(c,'rgba(255,110,110,.4)',-27,14,7,5);E(c,'rgba(255,110,110,.4)',27,14,7,5);},
  tree:c=>{L(c,'#7c2d2d',3.5,'M-11 18Q0 29 11 18');E(c,'#5fae4a',-29,13,8,4,.6);E(c,'#5fae4a',29,13,8,4,-.6);},
  bee:c=>{L(c,'#7c2d2d',3.5,'M-9 18Q0 27 9 18');E(c,'#ff9a5c',-27,13,8,6);E(c,'#ff9a5c',27,13,8,6);},
  knight:c=>{R(c,'#7d8b9d',-34,12,68,26,6);[-20,-10,0,10,20].forEach(x=>R(c,'#22304a',x-2,17,4,15,2));},
  gamer:c=>{[-17,17].forEach(x=>{R(c,'rgba(57,224,208,.45)',x-14,-10,28,23,7);c.strokeStyle='#22263a';c.lineWidth=3.5;c.strokeRect(x-13,-9,26,21);});mouth(c);},
  ozen:c=>{L(c,'#7c2d2d',3.5,'M-11 18Q0 30 11 18');[[-26,18],[-20,24],[24,20],[29,14]].forEach(p=>E(c,'#cf8a2e',p[0],p[1],2.5));},
  haman:c=>{L(c,'#1b1020',6,'M-27 -15L-8 -6M27 -15L8 -6');L(c,'#1b1020',5,'M0 15C-12 22 -26 20 -33 8M0 15C12 22 26 20 33 8');P(c,'#1b1020','M-9 31L9 31L0 56Z');}
};
const SKINS = ['#ffdcb8','#f0bf92','#c98d5e','#8d5a38'];
const SHORT = 'M-26 -100C-40 -70 -38 -40 -35 -22L35 -22C38 -40 40 -70 26 -100Z', LONG = 'M-26 -100C-42 -66 -44 -30 -46 -5L46 -5C44 -30 42 -66 26 -100Z';
// דמות. (x,y) = כפות הרגליים, גובה בערך 180 יחידות בלי כובע
function avatar(c, x, y, s, k, t = 0, o = {}) {
  const b = BODY[k.body] || ['#5b8def','#ffffff','plain'], [m, n, st, cape, tail] = b, skin = SKINS[k.skin || 0];
  const sw = o.dance ? Math.sin(t * 5) : o.run ? Math.sin(t * 11) : 0, hop = o.dance ? Math.abs(Math.sin(t * 5)) * 9 : o.run ? Math.abs(sw) * 5 : 0;
  const long = st === 'robe' || st === 'stars' || st === 'scales';
  c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s);
  if (!o.sit) E(c, 'rgba(0,0,0,.28)', 0, 0, 40, 7);
  c.translate(0, -hop); if (o.dance) c.rotate(sw * .05);
  if (cape) { c.save(); c.translate(0, -96); c.rotate(sw * .06); P(c, cape, 'M-28 0C-48 34 -62 70 -58 90L58 90C62 70 48 34 28 0Z'); c.restore(); }
  if (tail) { c.save(); c.translate(26, -32); c.rotate(Math.sin(t * 4) * .15); L(c, tail, 13, 'M0 0C24 6 38 -8 36 -32'); c.restore(); }
  if (k.pet && !o.sit && !o.head) em(c, k.pet, -68, -22 - Math.abs(Math.sin(t * 3)) * 5, 42);
  if (BACK[k.hat]) { c.save(); c.translate(0, -134); BACK[k.hat](c); c.restore(); }
  if (!o.sit) { const d = sw * 9; R(c, '#31405e', -25 + d, -28, 19, 27, 7); R(c, '#31405e', 6 - d, -28, 19, 27, 7); R(c, '#1d263c', -29 + d, -9, 24, 10, 5); R(c, '#1d263c', 5 - d, -9, 24, 10, 5); }
  P(c, m, long && !o.sit ? LONG : SHORT);
  c.save(); c.clip(pth(long && !o.sit ? LONG : SHORT));
  if (st === 'dots') [[-22,-84],[6,-72],[26,-90],[-12,-52],[22,-44],[-30,-32],[4,-28]].forEach(p => E(c, n, p[0], p[1], 8));
  if (st === 'robe') { R(c, n, -8, -104, 16, 104); R(c, n, -50, -15, 100, 8); R(c, n, -50, -62, 100, 7); }
  if (st === 'vest') { P(c, n, 'M-14 -104L14 -104L9 -20L-9 -20Z'); E(c, m, 0, -74, 3); E(c, m, 0, -54, 3); }
  if (st === 'coat') { L(c, n, 3, 'M0 -100L0 -20'); [-80,-62,-44].forEach(q => { E(c, n, -10, q, 3.5); E(c, n, 10, q, 3.5); }); R(c, n, -50, -36, 100, 7); }
  if (st === 'stripes') for (const q of [-84, -62, -40]) R(c, n, -50, q, 100, 11);
  if (st === 'belly') E(c, n, 0, -52, 22, 32);
  if (st === 'tech') { R(c, '#3a4a5c', -18, -82, 36, 28, 6); E(c, n, -8, -72, 4); E(c, '#ff5d8f', 8, -72, 4); R(c, n, -12, -64, 24, 5, 2); R(c, n, -50, -40, 100, 6); }
  if (st === 'stars') [[-18,-82],[16,-64],[-22,-44],[20,-30],[-6,-18]].forEach(p => P5(c, n, p[0], p[1], 8));
  if (st === 'scales') { for (let i = 0; i < 4; i++) for (let j = -2; j < 3; j++) { c.strokeStyle = n; c.lineWidth = 2.5; c.beginPath(); c.arc(j * 20 + (i % 2) * 10, -58 + i * 14, 9, 0, 3.15); c.stroke(); } E(c, '#e2439b', -12, -82, 11); E(c, '#e2439b', 12, -82, 11); }
  if (st === 'sash') { R(c, n, -50, -52, 100, 12); L(c, n, 5, 'M-26 -102L10 -52M26 -102L-10 -52'); }
  if (st === 'emblem') { P(c, n, 'M-18 -88L18 -88L14 -66L0 -54L-14 -66Z'); em(c, '⚡', 0, -74, 17); R(c, n, -50, -42, 100, 8); }
  c.restore();
  const arm = (x1, x2, y2) => { c.strokeStyle = m; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, -86); c.lineTo(x2, y2); c.stroke(); E(c, skin, x2 * 1.08, y2 + 2, 8); };
  arm(-27, -46, -58 + (o.dance ? sw * 26 - 18 : sw * 10)); arm(27, 48, HAND[k.hand] || o.dance ? -72 - sw * 12 : -58 - sw * 10);
  if (HAND[k.hand]) em(c, HAND[k.hand], 60, -90 - sw * 12, 38);
  c.translate(0, -134); c.rotate(sw * .06);
  if (o.head) em(c, o.head, 0, 2, 88);
  else {
    E(c, skin, -42, 4, 8); E(c, skin, 42, 4, 8); E(c, skin, 0, 0, 43, 41);
    P(c, '#4a2a18', 'M-45 4C-54 -60 54 -60 45 4C38 -18 16 -26 -10 -23C-28 -21 -40 -12 -45 4Z');
    const bl = !CALM && t % 3.4 > 3.25; [-16, 16].forEach(q => { E(c, '#1b1f3b', q, 2, 5, bl ? 1 : 6); if (!bl) E(c, '#fff', q + 1.6, 0, 1.8); });
    if (!FACE[k.face]) { L(c, '#7c2d2d', 3.5, 'M-11 18Q0 29 11 18'); E(c, 'rgba(255,110,110,.35)', -27, 14, 7, 5); E(c, 'rgba(255,110,110,.35)', 27, 14, 7, 5); } else FACE[k.face](c);
  }
  if (HAT[k.hat]) HAT[k.hat](c);
  c.restore();
}
function P5(c, f, x, y, r) { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - 1.57, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }
const full = (id, skin = 0) => ({body:id, hat:id, face:id, hand:id, skin});
function mini(cv, k, o) { const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); avatar(c, cv.width / 2 - 6, cv.height - 8, cv.height / 262, k, 0, o); }

// [מזהה, שם, מחיר]. מחיר 0 = פרס שאי אפשר לקנות
const COSTUMES = [['clown','ליצן',20],['cowboy','קאובוי',30],['esther','אסתר המלכה',40],['ahash','אחשוורוש',40],['mord','מרדכי',50],['cat','חתול',60],['detective','בלש',70],['cook','שף',80],['robot','רובוט',100],['astro','אסטרונאוט',110],['wizard','קוסם',120],['mermaid','בת ים',130],['ninja','נינג׳ה',150],['hero','גיבור על',170],['vampire','ערפד',180],['genie','ג׳יני',200],['uni','חד קרן',230],['dragon','דרקון',260],['dino','דינוזאור',300],['crown','כתר הזהב',0],
  ['snow','איש שלג',0],['penguin','פינגווין',0],['tree','עץ פרי',0],['bee','דבורה',0],['knight','אביר',0],['gamer','גיימר',0],['ozen','אוזן המן',0]];
const cosOf = id => COSTUMES.find(c => c[0] === id);

// חיות מחמד: [אימוג'י, שם, מחיר]
const PETS = [['🐕','כלב',60],['🐈','חתול',60],['🐇','ארנב',80],['🐢','צב',90],['🦜','תוכי',120],['🐒','קוף',150],['🦊','שועל',180],['🦄','חד קרן',250],
  ['🦔','קיפוד',0],['🦥','עצלן',0],['🦉','ינשוף',0],['🐙','תמנון',0],['🦩','פלמינגו',0],['🐘','פיל',0],['🦚','טווס',0]];

/* ---------- הארנק והדמות, משותפים לכל האתר ---------- */
const PURSE = 'gimi_purim_v1';
function readPurse() { try { return JSON.parse(localStorage.getItem(PURSE) || '{}') || {}; } catch (e) { return {}; } }
function addCoins(n) { const s = readPurse(); s.coins = (s.coins === undefined ? 20 : s.coins) + n; try { localStorage.setItem(PURSE, JSON.stringify(s)); } catch (e) {} }
function myLook() { const s = readPurse(); return s.look || (BODY[s.wear] ? full(s.wear) : {body:'',hat:'',face:'',hand:'',skin:0}); }
let beepCtx = null;
function beep(f, d = .1, type = 'triangle', v = .07, at = 0) {
  try {
    beepCtx = beepCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = beepCtx.currentTime + at, o = beepCtx.createOscillator(), g = beepCtx.createGain();
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(beepCtx.destination); o.start(t); o.stop(t + d);
  } catch (e) {}
}
