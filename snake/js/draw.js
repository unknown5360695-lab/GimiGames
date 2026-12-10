// ===== draw.js =====
// כל פונקציות הציור: כדורי נחש, גולות אוכל, ציור משחק ותצוגה מקדימה

// ----- כדור נחש תלת-מימדי -----
function drawBallOn(c, cx, cy, rad, color) {
    const grad = c.createRadialGradient(cx - rad*0.35, cy - rad*0.38, rad*0.05, cx, cy, rad);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.22, color);
    grad.addColorStop(1, 'rgba(0,0,0,0.65)');
    c.fillStyle = grad;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();

    const shine = c.createRadialGradient(
        cx - rad*0.38, cy - rad*0.42, 0,
        cx - rad*0.25, cy - rad*0.28, rad*0.48
    );
    shine.addColorStop(0, 'rgba(255,255,255,0.55)');
    shine.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = shine;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
}

// ----- גולת אוכל רגילה (זכוכית מבריקה) -----
function drawFoodOrbOn(c, cx, cy, rad, color) {
    c.save();
    c.shadowBlur = 15; c.shadowColor = color;
    c.globalAlpha = 0.82;
    const grad = c.createRadialGradient(cx - rad*0.3, cy - rad*0.35, rad*0.05, cx, cy, rad);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(0.28, color);
    grad.addColorStop(0.75, color);
    grad.addColorStop(1, 'rgba(0,0,0,0.3)');
    c.fillStyle = grad;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
    c.shadowBlur = 0;
    c.globalAlpha = 0.35;
    c.fillStyle = 'white';
    c.beginPath(); c.arc(cx - rad*0.22, cy - rad*0.28, rad*0.38, 0, Math.PI*2); c.fill();
    c.restore();
}

// ----- גולה שחורה עם הילה סגולה -----
function drawBlackOrbOn(c, cx, cy, rad) {
    c.save();
    c.shadowBlur = 28; c.shadowColor = '#9b00ff';
    const grad = c.createRadialGradient(cx - rad*0.3, cy - rad*0.35, rad*0.05, cx, cy, rad);
    grad.addColorStop(0, '#2a0040');
    grad.addColorStop(0.45, '#080010');
    grad.addColorStop(1, '#000000');
    c.fillStyle = grad;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
    c.shadowBlur = 0;
    const rim = c.createRadialGradient(cx, cy, rad*0.6, cx, cy, rad);
    rim.addColorStop(0, 'rgba(120,0,255,0)');
    rim.addColorStop(1, 'rgba(120,0,255,0.55)');
    c.fillStyle = rim;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
    c.globalAlpha = 0.3;
    c.fillStyle = 'white';
    c.beginPath(); c.arc(cx - rad*0.28, cy - rad*0.32, rad*0.3, 0, Math.PI*2); c.fill();
    c.restore();
}

// ----- גולת גלקסיה מסתובבת -----
function drawGalaxyOrbOn(c, cx, cy, rad) {
    c.save();
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.clip();
    c.fillStyle = '#000008';
    c.fillRect(cx - rad, cy - rad, rad*2, rad*2);
    const t = Date.now() / 3000;
    for (let i = 0; i < 55; i++) {
        const angle = (i / 55) * Math.PI * 6 + t;
        const dist  = (i / 55) * rad * 0.88;
        const x     = cx + Math.cos(angle) * dist;
        const y     = cy + Math.sin(angle) * dist * 0.55;
        const hue   = 200 + (i * 5) % 160;
        const size  = i % 7 === 0 ? 2.2 : 1.1;
        c.fillStyle = `hsl(${hue}, 100%, ${55 + (i % 3) * 15}%)`;
        c.beginPath(); c.arc(x, y, size, 0, Math.PI*2); c.fill();
    }
    const core = c.createRadialGradient(cx, cy, 0, cx, cy, rad*0.28);
    core.addColorStop(0, 'rgba(255,220,255,0.95)');
    core.addColorStop(1, 'rgba(180,80,255,0)');
    c.fillStyle = core;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
    c.globalAlpha = 0.25;
    c.fillStyle = '#ff69b4';
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.fill();
    c.globalAlpha = 0.35;
    c.fillStyle = 'white';
    c.beginPath(); c.arc(cx - rad*0.3, cy - rad*0.35, rad*0.32, 0, Math.PI*2); c.fill();
    c.restore();
    c.save();
    c.shadowBlur = 20; c.shadowColor = '#ff69b4';
    c.strokeStyle = 'rgba(255,105,180,0.4)';
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI*2); c.stroke();
    c.restore();
}

// ----- ניתוב סוג אוכל -----
function drawFoodByType(c, cx, cy, rad, type, color) {
    if      (type === 'black') drawBlackOrbOn(c, cx, cy, rad);
    else if (type === 'inter') drawGalaxyOrbOn(c, cx, cy, rad);
    else                       drawFoodOrbOn(c, cx, cy, rad, color);
}

// קיצורי דרך לקנבס הראשי
function drawBall(cx, cy, rad, color)      { drawBallOn(ctx, cx, cy, rad, color); }
function drawFoodOrb(cx, cy, rad, color)   { drawFoodOrbOn(ctx, cx, cy, rad, color); }

// ----- ציור בוסט (מצב כוח) -----
function drawPowerUp(pu) {
    const r   = cellSize / 2;
    const cx  = pu.x * cellSize + r;
    const cy  = pu.y * cellSize + r;
    const pulse = 1 + Math.sin(Date.now() / 180) * 0.18;
    const rad = (r + 4) * pulse;

    ctx.save();
    ctx.shadowColor = pu.color; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = pu.color + '28'; ctx.fill();
    ctx.strokeStyle = pu.color; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.font = `bold ${Math.max(10, Math.floor(rad * 1.05))}px Segoe UI`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.shadowColor = pu.color; ctx.shadowBlur = 8;
    ctx.fillText(pu.emoji, cx, cy);
    ctx.restore();
}

// ----- פרצוף על ראש הנחש -----
// dir = כיוון תנועה {x,y} (וקטור יחידה)
// קואורדינטות ב"מרחב הפנים": fx לכיוון תנועה, fy לכיוון הניצב (ימינה)
function drawFace(c, cx, cy, rad, faceStyle, dir) {
    const right  = { x: -dir.y, y: dir.x };
    const pt     = (fx, fy) => ({
        x: cx + dir.x * fx * rad + right.x * fy * rad,
        y: cy + dir.y * fx * rad + right.y * fy * rad,
    });
    const eyeR = rad * 0.20;
    const fwdAngle = Math.atan2(dir.y, dir.x);

    // ── משקפי שמש (cool) ──
    if (faceStyle === 'cool') {
        const e1 = pt(0.22,  0.30);
        const e2 = pt(0.22, -0.30);
        const lW = eyeR * 1.55, lH = eyeR * 1.0;
        c.fillStyle = 'rgba(10,10,10,0.88)';
        [e1, e2].forEach(e => {
            c.beginPath(); c.ellipse(e.x, e.y, lW, lH, fwdAngle, 0, Math.PI*2); c.fill();
        });
        c.strokeStyle = 'rgba(10,10,10,0.88)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(e1.x, e1.y); c.lineTo(e2.x, e2.y); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.20)';
        [e1, e2].forEach(e => {
            c.beginPath();
            c.ellipse(e.x - dir.x*eyeR*0.5, e.y - dir.y*eyeR*0.5, lW*0.45, lH*0.4, fwdAngle, 0, Math.PI*2);
            c.fill();
        });
        return;
    }

    // ── עיניים (לבן) ──
    const e1 = pt(0.22,  0.30);
    const e2 = pt(0.22, -0.30);
    c.fillStyle = 'white';
    c.beginPath(); c.arc(e1.x, e1.y, eyeR, 0, Math.PI*2); c.fill();
    if (faceStyle === 'wink') {
        // עין עצומה — קו
        const wA = pt(0.22, -0.48); const wB = pt(0.22, -0.12);
        c.strokeStyle = '#333'; c.lineWidth = rad * 0.09; c.lineCap = 'round';
        c.beginPath(); c.moveTo(wA.x, wA.y); c.lineTo(wB.x, wB.y); c.stroke();
    } else {
        c.beginPath(); c.arc(e2.x, e2.y, eyeR, 0, Math.PI*2); c.fill();
    }

    // ── אישונים ──
    const pupilColor = faceStyle === 'angry' ? '#cc0000' : '#111';
    const pu1 = pt(0.30,  0.30);
    const pu2 = pt(0.30, -0.30);
    c.fillStyle = pupilColor;
    c.beginPath(); c.arc(pu1.x, pu1.y, eyeR * 0.52, 0, Math.PI*2); c.fill();
    if (faceStyle !== 'wink') {
        c.beginPath(); c.arc(pu2.x, pu2.y, eyeR * 0.52, 0, Math.PI*2); c.fill();
    }

    // ── נצנוץ בעיניים ──
    c.fillStyle = 'rgba(255,255,255,0.78)';
    const h1 = pt(0.15,  0.22); const h2 = pt(0.15, -0.22);
    c.beginPath(); c.arc(h1.x, h1.y, eyeR * 0.28, 0, Math.PI*2); c.fill();
    if (faceStyle !== 'wink') {
        c.beginPath(); c.arc(h2.x, h2.y, eyeR * 0.28, 0, Math.PI*2); c.fill();
    }

    // ── גבות כועסות ──
    if (faceStyle === 'angry') {
        c.strokeStyle = '#cc0000'; c.lineWidth = rad * 0.10; c.lineCap = 'round';
        const rb1 = pt(0.44,  0.46); const rb2 = pt(0.30,  0.14);
        const lb1 = pt(0.44, -0.46); const lb2 = pt(0.30, -0.14);
        c.beginPath(); c.moveTo(rb1.x, rb1.y); c.lineTo(rb2.x, rb2.y); c.stroke();
        c.beginPath(); c.moveTo(lb1.x, lb1.y); c.lineTo(lb2.x, lb2.y); c.stroke();
    }

    // ── לשון מפוצלת ──
    if (faceStyle === 'tongue' || faceStyle === 'happy') {
        const tBase = pt(0.95, 0); const tMid = pt(1.48, 0);
        const tF1   = pt(1.74,  0.19); const tF2 = pt(1.74, -0.19);
        c.strokeStyle = '#ff2255'; c.lineWidth = rad * 0.14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(tBase.x, tBase.y); c.lineTo(tMid.x, tMid.y); c.stroke();
        c.lineWidth = rad * 0.10;
        c.beginPath(); c.moveTo(tMid.x, tMid.y); c.lineTo(tF1.x, tF1.y); c.stroke();
        c.beginPath(); c.moveTo(tMid.x, tMid.y); c.lineTo(tF2.x, tF2.y); c.stroke();
    }

    // ── פה (חיוך / עקמומית) ──
    const mCenter = pt(0.36, 0);
    const mRadius = rad * 0.32;
    c.lineWidth = rad * 0.10; c.lineCap = 'round';
    if (faceStyle === 'angry') {
        // עקמומית — קשת לאחור
        c.strokeStyle = '#cc0000';
        c.beginPath();
        c.arc(mCenter.x, mCenter.y, mRadius, fwdAngle - Math.PI/2, fwdAngle + Math.PI/2, true);
        c.stroke();
    } else if (faceStyle !== 'tongue') {
        // חיוך — קשת קדימה
        c.strokeStyle = '#333';
        c.beginPath();
        c.arc(mCenter.x, mCenter.y, mRadius, fwdAngle - Math.PI/2, fwdAngle + Math.PI/2);
        c.stroke();
    }
}

// ----- ציור פריים המשחק -----
function draw() {
    ctx.fillStyle = mapBg || '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const r = cellSize / 2;

    // מכשולי מפה (תמיד)
    if (mapObstacles.length) {
        const wc = mapWallColor || '#444';
        mapObstacles.forEach(o => {
            ctx.fillStyle = wc;
            ctx.fillRect(o.x*cellSize, o.y*cellSize, cellSize-1, cellSize-1);
            ctx.fillStyle = wc + 'aa';
            ctx.fillRect(o.x*cellSize+3, o.y*cellSize+3, cellSize-7, cellSize-7);
        });
    }

    // מכשולי שלב (מצב שלבים)
    if (mode === 'stages') {
        stageObstacles.forEach(o => {
            ctx.fillStyle = '#444';
            ctx.fillRect(o.x*cellSize, o.y*cellSize, cellSize-1, cellSize-1);
            ctx.fillStyle = '#666';
            ctx.fillRect(o.x*cellSize+2, o.y*cellSize+2, cellSize-5, cellSize-5);
        });
    }

    if (mode === 'multi') {
        foods.forEach(f => drawFoodByType(ctx, f.x*cellSize + r, f.y*cellSize + r, r + 1, f.type, f.color));
    } else {
        drawFoodByType(ctx, food.x*cellSize + r, food.y*cellSize + r, r + 1, food.type, food.color);
    }
    if (mode === 'power' && powerUp) drawPowerUp(powerUp);

    // ציור מהזנב לראש — כך הראש תמיד מעל הגוף בנקודות החפיפה
    const skinDef = SKINS[userData?.skin];
    for (let i = s1.length - 1; i >= 0; i--) {
        const p = s1[i];
        let color;
        if      (mode === 'pvp')               color = '#e53935';
        else if (lightSpeedMode)               color = `hsl(${Date.now()/5 % 360}, 100%, 60%)`;
        else if (userData.skin === 'rainbow')  color = `hsl(${(Date.now()/5 + i*20)%360}, 100%, 55%)`;
        else if (userData.skin === 'fire')      color = `hsl(${Date.now()/3 % 38}, 100%, ${52 + i%3*4}%)`;
        else if (userData.skin === 'plasma')   color = `hsl(${Date.now()/4 % 55 + 255}, 100%, ${58 + i%3*4}%)`;
        else if (userData.skin === 'void_skin')color = `hsl(${260 + i%4*5}, ${70 + i%2*15}%, ${18 + i%3*6}%)`;
        else if (userData.skin === 'toxic')    color = `hsl(${88 + i%3*8}, 100%, ${45 + i%3*8}%)`;
        else if (userData.skin === 'shadow')   color = `hsl(240, ${10 + i%3*8}%, ${10 + i%4*5}%)`;
        else if (userData.skin === 'electric') color = `hsl(${195 + i%3*12}, 100%, ${50 + i%3*10}%)`;
        else if (userData.skin === 'blood')    color = `hsl(${2 + i%3*6}, 100%, ${28 + i%3*10}%)`;
        else if (userData.skin === 'galaxy')   color = `hsl(${(Date.now()/10 + i*25) % 360}, 75%, ${38 + i%3*8}%)`;
        else if (userData.skin === 'aurora')   color = `hsl(${140 + Math.sin(Date.now()/600 + i*0.6)*45|0}, 100%, ${48 + i%2*16}%)`;
        else if (userData.skin === 'lightning') color = i%2===0 ? `hsl(55, 100%, ${75 + i%2*15}%)` : `hsl(210, 100%, ${70 + i%2*15}%)`;
        else if (userData.skin === 'crown')    color = `hsl(${42 + Math.sin(Date.now()/350 + i*0.4)*12|0}, 100%, ${50 + i%4*6}%)`;
        else if (userData.skin === 'prism')    color = `hsl(${(Date.now()/5 + i*22) % 360}, 100%, 68%)`;
        else if (userData.skin === 'obsidian') color = `hsl(220, ${8 + i%3*4}%, ${6 + i%5*4}%)`;
        else if (userData.skin === 'inferno')  color = `hsl(${Date.now()/2 % 50 + i%2*20}, 100%, ${55 + i%3*10}%)`;
        else if (userData.skin === 'celestial')color = `hsl(${(280 + Date.now()/7 + i*30) % 360}, ${80 + i%2*20}%, ${50 + i%3*12}%)`;
        else                                   color = skinDef?.color ?? '#00dbff';
        drawBall(p.x*cellSize + r, p.y*cellSize + r, r + 3, color);
        // פרצוף על ראש הנחש (לא ב-PVP כדי לא לבלבל)
        if (i === 0 && mode !== 'pvp' && skinDef?.face && d1) {
            drawFace(ctx, p.x*cellSize + r, p.y*cellSize + r, r + 3, skinDef.face, d1);
        }
    }

    if (mode === 'pvp') {
        for (let i = s2.length - 1; i >= 0; i--) {
            const p = s2[i];
            drawBall(p.x*cellSize + r, p.y*cellSize + r, r + 3, '#1e88e5');
        }
        document.getElementById('p1-ui').innerText = t('p1_pvp', s1.length - 1);
        document.getElementById('p2-ui').innerText = t('p2_pvp', s2.length - 1);
    } else if (mode === 'stages') {
        const cfg = getStageConfig(currentStage);
        document.getElementById('p1-ui').innerText = t('stage_label', currentStage) + `  |  ${s1.length-1} / ${cfg.target}`;
    } else {
        document.getElementById('p1-ui').innerText = t('score_label') + ' ' + (s1.length - 1);
    }
}

// ----- צבע סקין לתצוגה מקדימה (תומך באנימציות) -----
function getSkinAnimColor(skinId, t) {
    const s = Math.sin;
    switch (skinId) {
        // סיבוב צבע מלא — מכוון
        case 'rainbow':   return `hsl(${(t/5)%360}, 100%, 55%)`;
        case 'prism':     return `hsl(${(t/5)%360}, 100%, 68%)`;
        // אש — אדום–כתום בלבד
        case 'fire':      return `hsl(${s(t/600)*18+10|0}, 100%, ${50+s(t/400)*6|0}%)`;
        // פלזמה — סגול בלבד
        case 'plasma':    return `hsl(${270+s(t/700)*18|0}, 100%, ${55+s(t/500)*6|0}%)`;
        // ריק — כחול-סגול כהה
        case 'void_skin': return `hsl(${258+s(t/800)*10|0}, 65%, ${14+s(t/600)*4|0}%)`;
        // רעיל — ירוק בלבד
        case 'toxic':     return `hsl(${88+s(t/500)*10|0}, 100%, ${40+s(t/400)*6|0}%)`;
        // צל — כחול-אפור כהה מאוד
        case 'shadow':    return `hsl(240, ${10+s(t/700)*4|0}%, ${10+s(t/500)*3|0}%)`;
        // חשמל — תכלת בלבד
        case 'electric':  return `hsl(${200+s(t/400)*12|0}, 100%, ${48+s(t/300)*8|0}%)`;
        // דם — אדום כהה בלבד
        case 'blood':     return `hsl(${2+s(t/600)*4|0}, 100%, ${24+s(t/400)*6|0}%)`;
        // גלקסי — כחול-סגול בלבד (לא רינבו!)
        case 'galaxy':    return `hsl(${255+s(t/900)*28|0}, 72%, ${32+s(t/700)*6|0}%)`;
        // זוהר צפוני — ירוק-תכלת בלבד
        case 'aurora':    return `hsl(${140+s(t/600)*45|0}, 100%, ${46+s(t/400)*8|0}%)`;
        // ברק — צהוב בלבד, בהירות מונפשת
        case 'lightning': return `hsl(52, 100%, ${62+s(t/200)*12|0}%)`;
        // כתר — זהב בלבד
        case 'crown':     return `hsl(${42+s(t/500)*12|0}, 100%, ${50+s(t/350)*6|0}%)`;
        // אובסידיאן — שחור-כחול כמעט סטטי
        case 'obsidian':  return `hsl(220, ${7+s(t/900)*3|0}%, ${7+s(t/700)*3|0}%)`;
        // אינפרנו — אדום–כתום בלבד
        case 'inferno':   return `hsl(${s(t/400)*20+8|0}, 100%, ${50+s(t/300)*8|0}%)`;
        // שמימי — ורוד-סגול בלבד
        case 'celestial': return `hsl(${292+s(t/600)*22|0}, 85%, ${50+s(t/400)*8|0}%)`;
        default: {
            const sk = SKINS[skinId];
            return sk?.displayColor || sk?.color || '#00dbff';
        }
    }
}

// ----- תצוגה מקדימה במסך הבית — 3 פיקרים -----

// נתוני הפיקרים (נוצרים בעת קריאה ראשונה)
let _pv = null;

function _initPv() {
    const foodItems = [
        { type: 'normal', color: 'red',     label: () => '+10'      },
        { type: 'gold',   color: 'gold',    label: () => '+100'     },
        { type: 'diam',   color: '#b9f2ff', label: () => '+500 🛡️'  },
        { type: 'black',  color: '#000',    label: () => '+2000'    },
        { type: 'inter',  color: '#ff69b4', label: () => '+5000 ⚡' },
    ];
    const faceIds = Object.keys(SKINS).filter(id => SKINS[id].face && !SKINS[id].exclusive);
    const skinIds = Object.keys(SKINS).filter(id => !SKINS[id].face);

    _pv = {
        food: { idx: 0, items: foodItems  },
        face: { idx: 0, items: faceIds    },
        skin: { idx: 0, items: skinIds    },
    };

    // אינטראקציה: גלגל עכבר + swipe
    document.querySelectorAll('.picker-col').forEach(col => {
        const key = col.dataset.picker;
        if (!key || !_pv[key]) return;

        col.addEventListener('wheel', e => {
            e.preventDefault();
            const p = _pv[key];
            p.idx = (p.idx + (e.deltaY > 0 ? 1 : -1) + p.items.length) % p.items.length;
        }, { passive: false });

        let _ty = 0;
        col.addEventListener('touchstart', e => { _ty = e.touches[0].clientY; }, { passive: true });
        col.addEventListener('touchend', e => {
            const dy = e.changedTouches[0].clientY - _ty;
            if (Math.abs(dy) < 12) return;
            const p = _pv[key];
            p.idx = (p.idx + (dy < 0 ? 1 : -1) + p.items.length) % p.items.length;
        });
    });
}

function _renderPickerCanvas(cv, nm, key, now) {
    const p    = _pv[key];
    const item = p.items[p.idx];
    const c    = cv.getContext('2d');
    const W    = cv.width, H = cv.height;
    const cx   = W / 2,   cy = H / 2 - 4;
    const rad  = 32;

    c.clearRect(0, 0, W, H);

    // מספר פריט (x/n)
    c.fillStyle = 'rgba(255,255,255,0.18)';
    c.font = '9px Segoe UI';
    c.textAlign = 'right';
    c.fillText((p.idx + 1) + '/' + p.items.length, W - 6, H - 4);

    if (key === 'food') {
        drawFoodByType(c, cx, cy, rad, item.type, item.color);
        nm.textContent = item.label();
    } else {
        // פרצוף / סקין
        const id   = item;
        const skin = SKINS[id];
        const col  = getSkinAnimColor(id, now) || skin?.color || '#00e676';
        drawBallOn(c, cx, cy, rad, col);
        if (skin?.face) drawFace(c, cx, cy, rad, skin.face, { x: 1, y: 0 });

        // שם מתורגם, ללא אמוג'י פותח
        const raw = skin?.labelKey ? t(skin.labelKey) : id;
        nm.textContent = raw.replace(/^\S+\s+/, '');
    }
}

function drawPreview() {
    if (document.getElementById('menu-screen')?.style.display === 'none') return;

    if (!_pv) _initPv();

    const now = Date.now();
    ['food','face','skin'].forEach(key => {
        const cv = document.getElementById('cv-' + key);
        const nm = document.getElementById('nm-' + key);
        if (cv && nm) _renderPickerCanvas(cv, nm, key, now);
    });

    requestAnimationFrame(drawPreview);
}
