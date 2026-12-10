// ===== state.js =====
// משתנים גלובליים וקבועים שמשותפים לכל הקבצים

const canvas   = document.getElementById("gameCanvas");
const ctx      = canvas.getContext("2d");
let   cellSize = 25; // עשוי להשתנות למובייל

// מצב משחק
let currentUser, userData;
let s1, s2, d1, d2, food, gameInterval, mode;
let shieldActive    = false;
let lightSpeedMode  = false;
let magnetActive    = false;
let slowActive      = false;
let currentStage    = 1;
let stageObstacles  = [];
let zenScore        = 0;
let foods           = [];   // מערך תפוחים למצב מולטי
let powerUp         = null; // בוסט על המפה במצב כוח { x,y,id,emoji,color }
let powerFoodCount  = 0;    // כמה תפוחים נאכלו במצב כוח
let frozenMode      = false; // ❄️ הקפאה זמנית — הטיק ריק
let tempDoubleUntil = 0;    // timestamp של סיום דאבל זמני (DM2)
let phoenixUsed     = false; // האם פניקס כבר הופעל במשחק זה
let shieldHits      = 0;    // כמה פגיעות המגן עוד יכול לספוג

// ===== מפות =====
let currentMap   = 'empty';
let mapObstacles = [];
let mapWallColor = '#444';
let mapBg        = '#000';

const MAPS = {
    empty: {
        icon: '⬜', labelKey: 'map_empty', descKey: 'map_empty_desc',
        bg: '#000', wallColor: '#444',
        obstacles: () => [],
    },
    corridors: {
        icon: '🛤️', labelKey: 'map_corridors', descKey: 'map_corridors_desc',
        bg: '#05080f', wallColor: '#1a3a8e',
        obstacles: (cols, rows) => {
            const walls = [], gap = Math.max(4, Math.floor(cols / 8));
            const y1 = Math.floor(rows / 3), y2 = Math.floor(2 * rows / 3);
            const gx1 = Math.floor(cols * 0.75), gx2 = Math.floor(cols * 0.25);
            for (let x = 0; x < cols; x++) {
                if (Math.abs(x - gx1) > gap / 2) walls.push({x, y: y1});
                if (Math.abs(x - gx2) > gap / 2) walls.push({x, y: y2});
            }
            return walls;
        },
    },
    ring: {
        icon: '⭕', labelKey: 'map_ring', descKey: 'map_ring_desc',
        bg: '#080010', wallColor: '#8800bb',
        obstacles: (cols, rows) => {
            const walls = [], gap = 4;
            const cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
            const rx = Math.floor(cols / 6), ry = Math.floor(rows / 5);
            for (let x = cx - rx; x <= cx + rx; x++) {
                if (Math.abs(x - cx) > gap) { walls.push({x, y: cy - ry}); walls.push({x, y: cy + ry}); }
            }
            for (let y = cy - ry; y <= cy + ry; y++) {
                if (Math.abs(y - cy) > gap) { walls.push({x: cx - rx, y}); walls.push({x: cx + rx, y}); }
            }
            return walls;
        },
    },
    cross: {
        icon: '✚', labelKey: 'map_cross', descKey: 'map_cross_desc',
        bg: '#080500', wallColor: '#998800',
        obstacles: (cols, rows) => {
            const walls = [], seen = new Set();
            const cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
            const add = (x, y) => { const k = `${x},${y}`; if (!seen.has(k)) { seen.add(k); walls.push({x, y}); } };
            for (let i = -Math.floor(cols * 0.28); i <= Math.floor(cols * 0.28); i++) add(cx + i, cy);
            for (let i = -Math.floor(rows * 0.28); i <= Math.floor(rows * 0.28); i++) add(cx, cy + i);
            return walls;
        },
    },
    pillars: {
        icon: '🏛️', labelKey: 'map_pillars', descKey: 'map_pillars_desc',
        bg: '#080808', wallColor: '#557755',
        obstacles: (cols, rows) => {
            const walls = [];
            const xStep = Math.floor(cols / 5), yStep = Math.floor(rows / 4);
            for (let ci = 1; ci <= 4; ci++) {
                for (let ri = 1; ri <= 3; ri++) {
                    const px = ci * xStep, py = ri * yStep;
                    for (let dy = -1; dy <= 1; dy++) walls.push({x: px, y: py + dy});
                }
            }
            return walls;
        },
    },
    x_map: {
        icon: '✖️', labelKey: 'map_x', descKey: 'map_x_desc',
        bg: '#080003', wallColor: '#993300',
        obstacles: (cols, rows) => {
            const walls = [], seen = new Set();
            const cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
            const len = Math.floor(Math.min(cols, rows) * 0.3);
            const add = (x, y) => { if (x>=0&&x<cols&&y>=0&&y<rows) { const k=`${x},${y}`; if(!seen.has(k)){seen.add(k);walls.push({x,y});} } };
            for (let i = -len; i <= len; i++) { add(cx + i, cy + i); add(cx + i, cy - i); }
            return walls;
        },
    },
    fortress: {
        icon: '🏰', labelKey: 'map_fortress', descKey: 'map_fortress_desc',
        bg: '#070504', wallColor: '#7a5533',
        obstacles: (cols, rows) => {
            const walls = [], gap = 4, mx = 5, my = 4;
            const cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
            for (let x = mx; x <= cols - mx - 1; x++) {
                if (Math.abs(x - cx) > gap) { walls.push({x, y: my}); walls.push({x, y: rows - my - 1}); }
            }
            for (let y = my + 1; y < rows - my - 1; y++) {
                if (Math.abs(y - cy) > gap) { walls.push({x: mx, y}); walls.push({x: cols - mx - 1, y}); }
            }
            return walls;
        },
    },
};

// מצב שלט
let gamepadPlayer   = 1;      // 1 = שלט שולט באדום, 2 = שלט שולט בכחול
let gpMenuFocusIdx  = 0;      // אינדקס הכפתור המסומן בתפריט
let gpMenuFrameId   = null;   // handle של requestAnimationFrame לניווט תפריט
let gpLastPressTime = 0;      // דיבאונס לחיצות שלט
let gpPrevScreenId  = 'menu-screen'; // מסך שממנו נפתחה הגדרת השלט

// ===== הגדרת סקינים =====
const SKINS = {
    // ─── צבעים ───
    lime:    { color: 'lime',      labelKey: 'skin_lime',      price: 0     },
    cyan:    { color: 'cyan',      labelKey: 'skin_cyan',      price: 1000  },
    orange:  { color: 'orange',    labelKey: 'skin_orange',    price: 2000  },
    purple:  { color: '#b44fff',   labelKey: 'skin_purple',    price: 1600  },
    pink:    { color: '#ff69b4',   labelKey: 'skin_pink',      price: 1800  },
    crimson: { color: '#ff2233',   labelKey: 'skin_crimson',   price: 2400  },
    golden:  { color: '#ffd700',   labelKey: 'skin_golden',    price: 3000  },
    white:   { color: '#ddeeff',   labelKey: 'skin_white',     price: 2000  },
    teal:    { color: '#00bfa5',   labelKey: 'skin_teal',      price: 2400  },
    rainbow: { color: null,        labelKey: 'skin_rainbow',   price: 20000 },
    // ─── פרצופים ───
    happy:   { color: '#77dd77',   labelKey: 'skin_happy',     price: 3000,  face: 'happy'  },
    cool:    { color: '#00bfff',   labelKey: 'skin_cool',      price: 4000,  face: 'cool'   },
    angry:   { color: '#ff3333',   labelKey: 'skin_angry',     price: 5000,  face: 'angry'  },
    tongue:  { color: '#ff69b4',   labelKey: 'skin_tongue',    price: 3600,  face: 'tongue' },
    wink:    { color: '#ffcc44',   labelKey: 'skin_wink',      price: 4000,  face: 'wink'   },
    // ─── בלעדיים תיבת מזל (common) ───
    lava:     { color: '#ff4500',  displayColor: '#ff4500', labelKey: 'skin_lava',      price: 0, exclusive: true, tier: 'common' },
    neon:     { color: '#39ff14',  displayColor: '#39ff14', labelKey: 'skin_neon',      price: 0, exclusive: true, tier: 'common' },
    coral:    { color: '#ff6b6b',  displayColor: '#ff6b6b', labelKey: 'skin_coral',     price: 0, exclusive: true, tier: 'common' },
    mint:     { color: '#98ff98',  displayColor: '#98ff98', labelKey: 'skin_mint',      price: 0, exclusive: true, tier: 'common' },
    sand:     { color: '#d4b483',  displayColor: '#f0c060', labelKey: 'skin_sand',      price: 0, exclusive: true, tier: 'common' },
    // ─── בלעדיים תיבת כסף (rare) ───
    ice:      { color: '#aee8ff',  displayColor: '#aee8ff', labelKey: 'skin_ice',       price: 0, exclusive: true, tier: 'rare'   },
    chrome:   { color: '#c8c8d8',  displayColor: '#c8c8d8', labelKey: 'skin_chrome',    price: 0, exclusive: true, tier: 'rare'   },
    midnight: { color: '#2a1a6e',  displayColor: '#5533cc', labelKey: 'skin_midnight',  price: 0, exclusive: true, tier: 'rare'   },
    dusk:     { color: '#ff7eb3',  displayColor: '#ff7eb3', labelKey: 'skin_dusk',      price: 0, exclusive: true, tier: 'rare'   },
    ocean:    { color: '#1565c0',  displayColor: '#29b6f6', labelKey: 'skin_ocean',     price: 0, exclusive: true, tier: 'rare'   },
    // ─── בלעדיים תיבת זהב (epic) ───
    void_skin:{ color: '#311b92',  displayColor: '#7c4dff', labelKey: 'skin_void',      price: 0, exclusive: true, tier: 'epic', animated: 'void_skin'  },
    toxic:    { color: '#76ff03',  displayColor: '#76ff03', labelKey: 'skin_toxic',     price: 0, exclusive: true, tier: 'epic', animated: 'toxic'      },
    shadow:   { color: '#1a1a2e',  displayColor: '#3d3d5c', labelKey: 'skin_shadow',    price: 0, exclusive: true, tier: 'epic', animated: 'shadow'     },
    electric: { color: null,       displayColor: '#29b6f6', labelKey: 'skin_electric',  price: 0, exclusive: true, tier: 'epic', animated: 'electric'   },
    blood:    { color: null,       displayColor: '#b71c1c', labelKey: 'skin_blood',     price: 0, exclusive: true, tier: 'epic', animated: 'blood'      },
    // ─── בלעדיים תיבת אגדה (legendary) ───
    fire:     { color: null,       displayColor: '#ff5500', labelKey: 'skin_fire',      price: 0, exclusive: true, tier: 'legendary', animated: 'fire'      },
    plasma:   { color: null,       displayColor: '#aa00ff', labelKey: 'skin_plasma',    price: 0, exclusive: true, tier: 'legendary', animated: 'plasma'    },
    galaxy:   { color: null,       displayColor: '#7c4dff', labelKey: 'skin_galaxy',    price: 0, exclusive: true, tier: 'legendary', animated: 'galaxy'    },
    aurora:   { color: null,       displayColor: '#00e676', labelKey: 'skin_aurora',    price: 0, exclusive: true, tier: 'legendary', animated: 'aurora'    },
    lightning:{ color: null,       displayColor: '#ffeb3b', labelKey: 'skin_lightning', price: 0, exclusive: true, tier: 'legendary', animated: 'lightning' },
    // ─── VIP בלעדי (תיבת VIP בלבד) ───
    crown:    { color: null,       displayColor: '#ffd700', labelKey: 'skin_crown',     price: 0, exclusive: true, tier: 'vip', animated: 'crown'     },
    prism:    { color: null,       displayColor: '#ffffff', labelKey: 'skin_prism',     price: 0, exclusive: true, tier: 'vip', animated: 'prism'     },
    obsidian: { color: null,       displayColor: '#2a2a2a', labelKey: 'skin_obsidian',  price: 0, exclusive: true, tier: 'vip', animated: 'obsidian'  },
    inferno:  { color: null,       displayColor: '#ff1100', labelKey: 'skin_inferno',   price: 0, exclusive: true, tier: 'vip', animated: 'inferno'   },
    celestial:{ color: null,       displayColor: '#e040fb', labelKey: 'skin_celestial', price: 0, exclusive: true, tier: 'vip', animated: 'celestial' },
};

// ===== תיבות מזל =====
const LOOT_BOXES = {
    basic: {
        label: '📦 תיבת מזל',   price: 1000,
        gradient: 'linear-gradient(135deg,#5d4037,#3e2723)',
        desc: 'פרסים קטנים — ואולי הפתעה',
        table: [
            { weight: 35, type: 'coins', value: [150,  700]                                     },
            { weight: 22, type: 'boost', value: 'magnet'                                        },
            { weight: 18, type: 'boost', value: 'slow'                                          },
            { weight: 20, type: 'skin',  value: ['lava','neon','coral','mint','sand']           },
            { weight:  5, type: 'coins', value: [2500, 2500]                                    },
        ],
    },
    silver: {
        label: '🥈 תיבת כסף',   price: 3000,
        gradient: 'linear-gradient(135deg,#78909c,#37474f)',
        desc: 'סיכוי גבוה לסקינים בלעדיים',
        table: [
            { weight: 40, type: 'skin',  value: ['ice','chrome','midnight','dusk','ocean']      },
            { weight: 28, type: 'coins', value: [500,  2000]                                    },
            { weight: 18, type: 'boost', value: 'both'                                          },
            { weight:  8, type: 'coins', value: [6000, 6000]                                    },
            { weight:  6, type: 'vip'                                                            },
        ],
    },
    gold: {
        label: '🥇 תיבת זהב',   price: 7000,
        gradient: 'linear-gradient(135deg,#f9a825,#e65100)',
        desc: 'סקינים אפיים ייחודיים',
        table: [
            { weight: 55, type: 'skin',  value: ['void_skin','toxic','shadow','electric','blood']},
            { weight: 25, type: 'coins', value: [2000, 7000]                                    },
            { weight: 13, type: 'boost', value: 'both'                                          },
            { weight:  7, type: 'vip'                                                            },
        ],
    },
    legendary: {
        label: '💎 תיבת אגדה',  price: 16000,
        gradient: 'linear-gradient(135deg,#7b1fa2,#311b92)',
        desc: 'רק הנדיר ביותר',
        table: [
            { weight: 60, type: 'skin',  value: ['fire','plasma','galaxy','aurora','lightning'] },
            { weight: 20, type: 'coins', value: [8000, 20000]                                   },
            { weight: 20, type: 'vip'                                                            },
        ],
    },
    vip_box: {
        label: '💠 תיבת VIP',   price: 50000,
        gradient: 'linear-gradient(135deg,#b800d8,#ff007f)',
        desc: 'סקינים יוקרתיים שלא קיימים בשום מקום אחר',
        table: [
            { weight: 70, type: 'skin',  value: ['crown','prism','obsidian','inferno','celestial'] },
            { weight: 20, type: 'coins', value: [30000, 80000]                                     },
            { weight: 10, type: 'coins', value: [150000, 150000]                                   },
        ],
    },
};

// ===== קבועי שלבים =====
const STAGE_CONFIG = [
    { target:  8, speed: 120 },
    { target: 13, speed: 100 },
    { target: 18, speed: 82  },
    { target: 24, speed: 65  },
    { target: 30, speed: 50  },
];

function getStageConfig(stage) {
    if (stage <= STAGE_CONFIG.length) return STAGE_CONFIG[stage - 1];
    return {
        target: 30 + (stage - 5) * 8,
        speed:  Math.max(35, 50 - (stage - 5) * 5),
    };
}
