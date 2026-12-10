// ===== game.js =====
// לוגיקת המשחק: הפעלה, טיק, שלבים, אוכל, אפקטים וסיום

// ----- בוסטים למצב כוח -----
const POWER_UP_TYPES = [
    { id: 'halve',      emoji: '÷2', color: '#ff9800' }, // חלוקת אורך ב-2
    { id: 'slow',       emoji: '🐢', color: '#4fc3f7' }, // האטה 5 שניות
    { id: 'invincible', emoji: '⭐', color: '#ffd700' }, // בלתי מנוצח 2 שניות
    { id: 'ghost',      emoji: '👻', color: '#ce93d8' }, // עובר דרך עצמו 5 שניות
    { id: 'warp',       emoji: '🌀', color: '#26c6da' }, // טלפורט למיקום בטוח
    { id: 'freeze',     emoji: '❄️', color: '#80deea' }, // הנחש קופא 2.5 שניות
];

function spawnPowerUp(cols, rows) {
    const pick = POWER_UP_TYPES[Math.floor(Math.random() * POWER_UP_TYPES.length)];
    powerUp = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows), ...pick };
}

function applyPowerUp(id, cols, rows) {
    powerUp = null;
    if (id === 'halve') {
        const keep = Math.max(3, Math.ceil(s1.length / 2));
        s1.splice(keep);
        addStatus('pu_halve', '÷2 הנחש קוצר!', '#ff9800');
        setTimeout(() => removeStatus('pu_halve'), 1800);

    } else if (id === 'slow') {
        clearInterval(gameInterval);
        gameInterval = setInterval(() => tick(cols, rows), 220);
        addStatus('pu_slow', '🐢 נחש איטי!', '#4fc3f7');
        setTimeout(() => {
            if (gameInterval) { clearInterval(gameInterval); gameInterval = setInterval(() => tick(cols, rows), 100); }
            removeStatus('pu_slow');
        }, 5000);

    } else if (id === 'invincible') {
        const prevGod = userData.hasGod;
        shieldActive = true; shieldHits = 99; userData.hasGod = true;
        addStatus('pu_inv', '⭐ בלתי מנוצח!', '#ffd700');
        setTimeout(() => { shieldActive = false; shieldHits = 0; userData.hasGod = prevGod; removeStatus('pu_inv'); }, 2000);

    } else if (id === 'ghost') {
        lightSpeedMode = true;
        addStatus('pu_ghost', '👻 רוח — עובר דרך עצמו!', '#ce93d8');
        setTimeout(() => { lightSpeedMode = false; removeStatus('pu_ghost'); }, 5000);

    } else if (id === 'warp') {
        const nx = 3 + Math.floor(Math.random() * (cols - 6));
        const ny = 3 + Math.floor(Math.random() * (rows - 6));
        s1 = Array.from({ length: s1.length }, (_, i) => ({ x: Math.max(0, nx - i), y: ny }));
        d1 = { x: 1, y: 0 };
        addStatus('pu_warp', '🌀 וורפ!', '#26c6da');
        setTimeout(() => removeStatus('pu_warp'), 1200);

    } else if (id === 'freeze') {
        frozenMode = true;
        addStatus('pu_freeze', '❄️ הקפאה!', '#80deea');
        setTimeout(() => { frozenMode = false; removeStatus('pu_freeze'); }, 2500);
    }
}

function getMoneyGain(val) {
    if (userData?.hasTriple)                                    return val * 3;
    if (userData?.hasDouble || Date.now() < tempDoubleUntil)    return val * 2;
    return val;
}

// ----- הפעלת משחק -----
function start(mode_) {
    stopMenuGamepadLoop();
    mode          = mode_;
    shieldActive  = false;
    lightSpeedMode = false;
    magnetActive  = false;
    slowActive    = false;

    if (userData.hasPermaMagnet) {
        magnetActive = true; // מגנט נצחי — לא מנכה מהמלאי
        addStatus('magnet', t('status_magnet'), '#e91e63');
    } else if (userData.magnetCount > 0) {
        magnetActive = true; userData.magnetCount--;
        save(); addStatus('magnet', t('status_magnet'), '#e91e63');
    }
    if (userData.slowCount > 0) {
        slowActive = true; userData.slowCount--;
        save(); addStatus('slow', t('status_slow'), '#5c6bc0');
    }
    updateUI();

    hideAll();
    canvas.style.display = 'block';
    document.getElementById('ui').style.display = 'flex';
    document.getElementById('p2-ui').style.display = (mode === 'pvp') ? 'block' : 'none';

    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cellSize = window.innerWidth < 600 ? 18 : 25;

    // D-pad: הצג במכשירי מגע (לא ב-PVP)
    const dpad = document.getElementById('dpad');
    if (dpad) dpad.style.display = ('ontouchstart' in window || navigator.maxTouchPoints > 0) && mode !== 'pvp' ? 'grid' : 'none';

    const cols = Math.floor(canvas.width  / cellSize);
    const rows = Math.floor(canvas.height / cellSize);

    if (mode === 'stages') { currentStage = 1; stageObstacles = []; }
    zenScore = 0;
    foods = [];
    powerUp = null; powerFoodCount = 0; frozenMode = false; phoenixUsed = false;

    // בניית מכשולי מפה
    const mapDef = MAPS[currentMap] || MAPS.empty;
    mapObstacles = mapDef.obstacles(cols, rows);
    mapWallColor = mapDef.wallColor;
    mapBg        = mapDef.bg;
    shieldHits   = 0;

    s1 = userData.hasHeadStart
        ? Array.from({length: 10}, (_, i) => ({x: 14 - i, y: 5}))
        : [{x: 7, y: 5}, {x: 6, y: 5}, {x: 5, y: 5}];
    d1 = {x: 1, y: 0};
    if (mode === 'pvp') {
        s2 = [{x: cols-8, y: rows-6}, {x: cols-7, y: rows-6}, {x: cols-6, y: rows-6}];
        d2 = {x: -1, y: 0};
    }

    spawnFood(cols, rows);
    if (mode === 'multi') { spawnFood(cols, rows); spawnFood(cols, rows); }

    const speed = slowActive        ? 160
                : (mode === 'survival') ? 70
                : (mode === 'stages')   ? 120
                : (mode === 'power')    ? 100
                : 100;
    clearInterval(gameInterval);
    gameInterval = setInterval(() => tick(cols, rows), speed);
    startDrawLoop();
}

// ----- לולאת ציור ב-60fps (נפרדת מה-tick) -----
let _drawRafId = null;

function startDrawLoop() {
    stopDrawLoop();
    function loop() {
        if (!gameInterval) { _drawRafId = null; return; }
        draw();
        _drawRafId = requestAnimationFrame(loop);
    }
    _drawRafId = requestAnimationFrame(loop);
}

function stopDrawLoop() {
    if (_drawRafId) { cancelAnimationFrame(_drawRafId); _drawRafId = null; }
}

// ----- ייצור אוכל אקראי -----
function spawnFood(cols, rows) {
    const rnd   = Math.random() * 100;
    const lucky = userData?.hasLuck;
    let type = "normal", val = 10, color = "red";
    if      (rnd > 99.9)              { type = "inter"; val = 5000; color = "#ff69b4"; }
    else if (rnd > 99.4)              { type = "black"; val = 2000; color = "#000000"; }
    else if (rnd > (lucky ? 70 : 85)) { type = "diam";  val = 500;  color = "#b9f2ff"; }
    else if (rnd > (lucky ? 40 : 70)) { type = "gold";  val = 100;  color = "gold";    }
    const f = {
        x:     Math.floor(Math.random() * cols),
        y:     Math.floor(Math.random() * rows),
        type, val, color,
    };
    if (mode === 'multi') foods.push(f);
    else food = f;
}

// ----- מעבר שלב (מצב שלבים) -----
function advanceStage(cols, rows) {
    currentStage++;
    const cfg = getStageConfig(currentStage);

    s1 = [{x: 7, y: 5}, {x: 6, y: 5}, {x: 5, y: 5}];
    d1 = {x: 1, y: 0};
    spawnFood(cols, rows);

    stageObstacles = [];
    if (currentStage >= 3) {
        const count = Math.min(4 + (currentStage - 3) * 4, 28);
        while (stageObstacles.length < count) {
            const ox = 2 + Math.floor(Math.random() * (cols - 4));
            const oy = 2 + Math.floor(Math.random() * (rows - 4));
            if (!s1.some(b => b.x === ox && b.y === oy) &&
                !(food.x === ox && food.y === oy) &&
                !stageObstacles.some(o => o.x === ox && o.y === oy)) {
                stageObstacles.push({x: ox, y: oy});
            }
        }
    }

    clearInterval(gameInterval);
    gameInterval = setInterval(() => tick(cols, rows), cfg.speed);
    removeStatus('stage');
    addStatus('stage', `🏆 שלב ${currentStage}!`, '#ff9800');
    setTimeout(() => removeStatus('stage'), 2500);
}

// ----- טיק (פריים לוגיקה) -----
function tick(cols, rows) {
    if (frozenMode) return; // ❄️ הקפאה — הנחש לא זז
    processGamepad();

    // תנועת שחקן 1
    let h1 = { x: s1[0].x + d1.x, y: s1[0].y + d1.y };

    if (mode === 'survival' && !userData.hasGod) {
        if (h1.x < 0 || h1.x >= cols || h1.y < 0 || h1.y >= rows)
            return end("נפלת בקיר! נסה שוב.");
    } else {
        if (h1.x < 0) h1.x = cols-1; else if (h1.x >= cols) h1.x = 0;
        if (h1.y < 0) h1.y = rows-1; else if (h1.y >= rows) h1.y = 0;
    }

    if (mapObstacles.length && mapObstacles.some(o => o.x === h1.x && o.y === h1.y))
        return end('נפגעת בקיר!');
    if (mode === 'stages' && stageObstacles.some(o => o.x === h1.x && o.y === h1.y))
        return end(`נפסלת! הגעת עד שלב ${currentStage} 🏆`);

    if (!lightSpeedMode && s1.some(b => b.x === h1.x && b.y === h1.y)) {
        if (mode === 'pvp') return endPVP(2);
        if (shieldActive) {
            shieldHits--;
            if (shieldHits <= 0) { shieldActive = false; removeStatus('shield'); }
        } else return end("אופס! התנגשת בעצמך.");
    }
    if (mode === 'pvp' && s2 && s2.some(b => b.x === h1.x && b.y === h1.y)) return endPVP(2);

    s1.unshift(h1);
    if (mode === 'multi') {
        const eatIdx = foods.findIndex(f => f.x === h1.x && f.y === h1.y);
        if (eatIdx !== -1) {
            const eaten = foods.splice(eatIdx, 1)[0];
            const gain = getMoneyGain(eaten.val);
            userData.money += gain;
            applyFoodEffect(eaten.type);
            spawnFood(cols, rows);
            updateUI();
        } else {
            if (userData.hasShrink && s1.length > 5 && Math.random() > 0.8) s1.pop();
            s1.pop();
        }
    } else {
        if (h1.x === food.x && h1.y === food.y) {
            const gain = getMoneyGain(food.val);
            userData.money += gain;
            if (mode === 'zen') zenScore += food.val;
            applyFoodEffect(food.type);
            spawnFood(cols, rows);
            updateUI();
            if (mode === 'zen') { s1.pop(); }
            else if (mode === 'power') {
                powerFoodCount++;
                if (powerFoodCount % 15 === 0 && !powerUp) spawnPowerUp(cols, rows);
            }
            else if (mode === 'stages' && s1.length - 1 >= getStageConfig(currentStage).target)
                return advanceStage(cols, rows);
        } else {
            if (userData.hasShrink && s1.length > 5 && Math.random() > 0.8) s1.pop();
            s1.pop();
        }
    }

    // אכילת בוסט (מצב כוח)
    if (mode === 'power' && powerUp && h1.x === powerUp.x && h1.y === powerUp.y)
        applyPowerUp(powerUp.id, cols, rows);

    // מגנט
    if (magnetActive) {
        const targets = mode === 'multi' ? foods : [food];
        targets.forEach(f => {
            const dx = f.x - s1[0].x, dy = f.y - s1[0].y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist > 0 && dist < 7) { f.x -= Math.sign(dx); f.y -= Math.sign(dy); }
        });
    }

    // תנועת שחקן 2 (PVP)
    if (mode === 'pvp') {
        let h2 = { x: s2[0].x + d2.x, y: s2[0].y + d2.y };
        if (h2.x < 0) h2.x = cols-1; else if (h2.x >= cols) h2.x = 0;
        if (h2.y < 0) h2.y = rows-1; else if (h2.y >= rows) h2.y = 0;
        if (s1.some(b => b.x === h2.x && b.y === h2.y)) return endPVP(1);
        if (s2.some(b => b.x === h2.x && b.y === h2.y)) return endPVP(1);
        s2.unshift(h2);
        if (h2.x === food.x && h2.y === food.y) { spawnFood(cols, rows); } else { s2.pop(); }
    }

}

// ----- אפקט אוכל -----
function applyFoodEffect(type) {
    if (type === "diam") {
        shieldActive = true;
        shieldHits   = userData?.hasDoubleShield ? 2 : 1;
        addStatus('shield', userData?.hasDoubleShield ? '🛡️🛡️ מגן כפול' : '🛡️ מגן פעיל', '#00dbff');
    }
    if (type === "inter") {
        lightSpeedMode = true;
        addStatus('light', '⚡ מהירות האור (חסין)', '#ff00ff');
        setTimeout(() => { lightSpeedMode = false; removeStatus('light'); }, 10000);
    }
}

// ----- סיום משחק -----
function end(message) {
    // פניקס — קם לתחיה פעם אחת במשחק
    if (userData?.hasPhoenix && !phoenixUsed) {
        phoenixUsed = true;
        const keep = Math.max(3, Math.floor(s1.length / 2));
        s1 = Array.from({length: keep}, (_, i) => ({x: Math.max(0, 7 - i), y: 5}));
        d1 = {x: 1, y: 0};
        shieldActive = true; shieldHits = 99; // timed shield
        addStatus('phoenix', '🔥 פניקס! קמת לתחיה!', '#ff5722');
        setTimeout(() => { shieldActive = false; shieldHits = 0; removeStatus('phoenix'); }, 3000);
        return;
    }
    clearInterval(gameInterval); gameInterval = null;
    stopDrawLoop();
    frozenMode = false; powerUp = null;
    const dpad = document.getElementById('dpad');
    if (dpad) dpad.style.display = 'none';
    const score = mode === 'zen' ? zenScore : s1.length - 1;
    if (!userData.highScores) userData.highScores = { classic: 0, survival: 0, stages: 0, pvp: 0, zen: 0 };
    if (score > (userData.highScores[mode] || 0)) userData.highScores[mode] = score;
    save();
    document.getElementById('status-effects').innerHTML = '';
    alert(message);
    updateUI();
    showMenu();
}

function endPVP(winner) {
    clearInterval(gameInterval); gameInterval = null;
    stopDrawLoop();
    const dpad = document.getElementById('dpad');
    if (dpad) dpad.style.display = 'none';
    document.getElementById('status-effects').innerHTML = '';
    const img   = document.getElementById('win-img');
    const title = document.getElementById('win-title');
    if (winner === 1) {
        img.src        = 'images/win_red.jpg';
        title.innerText = t('win_red');
        title.style.color = '#ff4444';
    } else {
        img.src        = 'images/win_blue.jpg';
        title.innerText = t('win_blue');
        title.style.color = '#4499ff';
    }
    hideAll();
    document.getElementById('win-screen').style.display = 'flex';
}
