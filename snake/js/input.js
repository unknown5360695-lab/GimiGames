// ===== input.js =====
// קלט: מקלדת + שלט Xbox (משחק וניווט תפריט)

// ===== תיקון פוקוס ב-Electron =====
// ב-Electron, לחיצה ראשונה על החלון אחרי שאיבד פוקוס מחזירה פוקוס לחלון
// אך לא לאלמנט עצמו. הפתרון: קוראים window.focus() ואז מחזירים פוקוס
// ל-input ידנית אחרי שה-event stack מסתיים.
document.addEventListener('mousedown', e => {
    if (e.target.tagName === 'INPUT') {
        const input = e.target;
        window.focus();
        [30, 100, 250, 500].forEach(delay => setTimeout(() => {
            if (document.activeElement !== input) input.focus();
        }, delay));
    }
}, true); // capture phase — לפני כל handler אחר

// ===== מגע: swipe על ה-canvas =====
let _touchX = 0, _touchY = 0;
canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    _touchX = e.touches[0].clientX;
    _touchY = e.touches[0].clientY;
}, { passive: false });

canvas.addEventListener('touchend', e => {
    e.preventDefault();
    if (!d1) return;
    const dx = e.changedTouches[0].clientX - _touchX;
    const dy = e.changedTouches[0].clientY - _touchY;
    if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return; // טאפ קצר — התעלם
    if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && d1.x === 0) d1 = {x: 1,  y: 0};
        if (dx < 0 && d1.x === 0) d1 = {x: -1, y: 0};
    } else {
        if (dy > 0 && d1.y === 0) d1 = {x: 0, y: 1};
        if (dy < 0 && d1.y === 0) d1 = {x: 0, y: -1};
    }
}, { passive: false });

// ===== D-pad =====
(function initDpad() {
    const dirs = { up:[0,-1], down:[0,1], left:[-1,0], right:[1,0] };
    Object.entries(dirs).forEach(([name, [dx, dy]]) => {
        const btn = document.getElementById('dpad-' + name);
        if (!btn) return;
        const fire = () => {
            if (!d1) return;
            if (dx !== 0 && d1.x === 0) d1 = {x: dx, y: 0};
            if (dy !== 0 && d1.y === 0) d1 = {x: 0,  y: dy};
        };
        btn.addEventListener('touchstart', e => { e.preventDefault(); fire(); }, { passive: false });
        btn.addEventListener('click', fire); // fallback עכבר
    });
})();

// ===== מקלדת =====
window.onkeydown = e => {
    if (!d1) return;
    const k           = e.key;
    const gps         = navigator.getGamepads();
    const gpConnected = !!(gps[0]);

    // בPVP: חסום חצים אם שלט שייך לאדום; חסום WASD אם שלט שייך לכחול
    const blockArrows = gpConnected && gamepadPlayer === 1 && mode === 'pvp';
    const blockWASD   = gpConnected && gamepadPlayer === 2 && mode === 'pvp';

    if (!blockArrows) {
        if (k === "ArrowUp"    && d1.y === 0) d1 = {x: 0, y:-1};
        if (k === "ArrowDown"  && d1.y === 0) d1 = {x: 0, y: 1};
        if (k === "ArrowLeft"  && d1.x === 0) d1 = {x:-1, y: 0};
        if (k === "ArrowRight" && d1.x === 0) d1 = {x: 1, y: 0};
    }
    if (mode === 'pvp' && d2 && !blockWASD) {
        if (k === "w" && d2.y === 0) d2 = {x: 0, y:-1};
        if (k === "s" && d2.y === 0) d2 = {x: 0, y: 1};
        if (k === "a" && d2.x === 0) d2 = {x:-1, y: 0};
        if (k === "d" && d2.x === 0) d2 = {x: 1, y: 0};
    }
};

// ===== שלט Xbox: שליטה במשחק =====

function applyGPToD1(gp) {
    if (!gp || !d1) return;
    const T = 0.5, ax = gp.axes[0], ay = gp.axes[1];
    if      ((gp.buttons[12]?.pressed || ay < -T) && d1.y === 0) d1 = {x: 0,  y:-1};
    else if ((gp.buttons[13]?.pressed || ay >  T) && d1.y === 0) d1 = {x: 0,  y: 1};
    else if ((gp.buttons[14]?.pressed || ax < -T) && d1.x === 0) d1 = {x:-1,  y: 0};
    else if ((gp.buttons[15]?.pressed || ax >  T) && d1.x === 0) d1 = {x: 1,  y: 0};
}

function applyGPToD2(gp) {
    if (!gp || !d2) return;
    const T = 0.5, ax = gp.axes[0], ay = gp.axes[1];
    if      ((gp.buttons[12]?.pressed || ay < -T) && d2.y === 0) d2 = {x: 0,  y:-1};
    else if ((gp.buttons[13]?.pressed || ay >  T) && d2.y === 0) d2 = {x: 0,  y: 1};
    else if ((gp.buttons[14]?.pressed || ax < -T) && d2.x === 0) d2 = {x:-1,  y: 0};
    else if ((gp.buttons[15]?.pressed || ax >  T) && d2.x === 0) d2 = {x: 1,  y: 0};
}

function processGamepad() {
    const gamepads = navigator.getGamepads();
    const gp0 = gamepads[0];
    const gp1 = gamepads[1];

    if (gamepadPlayer === 1) {
        applyGPToD1(gp0);
        // בPVP: אם שלט שני מחובר הוא שולט בכחול
        if (mode === 'pvp' && gp1) applyGPToD2(gp1);
    } else {
        // שלט 0 שולט בכחול (PVP) או באדום (שחקן יחיד)
        if (mode === 'pvp') applyGPToD2(gp0);
        else                applyGPToD1(gp0);
    }
}

// ===== שלט Xbox: ניווט תפריט =====

function getActiveButtons() {
    const overlays = document.querySelectorAll('.overlay');
    for (const o of overlays) {
        if (o.style.display === 'flex') {
            return Array.from(o.querySelectorAll('button:not([disabled])'));
        }
    }
    return [];
}

function setMenuFocus(buttons) {
    buttons.forEach((btn, i) => {
        if (i === gpMenuFocusIdx) btn.classList.add('gp-focus');
        else                      btn.classList.remove('gp-focus');
    });
}

function menuGamepadPoll() {
    // עצור אם המשחק רץ
    if (canvas.style.display !== 'none') { gpMenuFrameId = null; return; }

    const gp = navigator.getGamepads()[0];
    if (gp) {
        const T       = 0.5;
        const ay      = gp.axes[1];
        const upNow   = gp.buttons[12]?.pressed || ay < -T;
        const downNow = gp.buttons[13]?.pressed || ay >  T;
        const aNow    = gp.buttons[0]?.pressed;   // A = אישור
        const bNow    = gp.buttons[1]?.pressed;   // B = חזור

        const buttons = getActiveButtons();
        if (buttons.length > 0) {
            if (gpMenuFocusIdx >= buttons.length) gpMenuFocusIdx = 0;
            const now      = Date.now();
            const canPress = now > gpLastPressTime + 200;

            if (canPress && upNow) {
                gpMenuFocusIdx = (gpMenuFocusIdx - 1 + buttons.length) % buttons.length;
                setMenuFocus(buttons); gpLastPressTime = now;
            } else if (canPress && downNow) {
                gpMenuFocusIdx = (gpMenuFocusIdx + 1) % buttons.length;
                setMenuFocus(buttons); gpLastPressTime = now;
            } else if (canPress && aNow) {
                buttons[gpMenuFocusIdx]?.click(); gpLastPressTime = now;
            } else if (canPress && bNow) {
                const back = buttons.find(b => b.dataset.back === 'true');
                if (back) { back.click(); gpLastPressTime = now; }
            } else {
                setMenuFocus(buttons);
            }
        }
    }
    gpMenuFrameId = requestAnimationFrame(menuGamepadPoll);
}

function startMenuGamepadLoop() {
    if (!gpMenuFrameId) gpMenuFrameId = requestAnimationFrame(menuGamepadPoll);
}

function stopMenuGamepadLoop() {
    if (gpMenuFrameId) { cancelAnimationFrame(gpMenuFrameId); gpMenuFrameId = null; }
    document.querySelectorAll('.gp-focus').forEach(b => b.classList.remove('gp-focus'));
}

// ===== אירועי חיבור שלט =====

window.addEventListener('gamepadconnected', e => {
    if (e.gamepad.index === 0) {
        addStatus('gp0', '🎮 שלט מחובר', '#4caf50');
        document.getElementById('gamepad-settings-btn').style.display = 'block';
        if (document.getElementById('menu-screen').style.display === 'flex') {
            setTimeout(showGamepadAssign, 300);
        }
        startMenuGamepadLoop();
    } else {
        addStatus('gp' + e.gamepad.index, '🎮 שלט 2 מחובר', '#4caf50');
    }
});

window.addEventListener('gamepaddisconnected', e => {
    if (e.gamepad.index === 0) {
        removeStatus('gp0');
        document.getElementById('gamepad-settings-btn').style.display = 'none';
    } else {
        removeStatus('gp' + e.gamepad.index);
    }
});
