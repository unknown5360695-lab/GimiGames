// ===== navigation.js =====
// ניווט בין מסכים + הודעות סטטוס על המסך

// ----- עזרי סטטוס -----
function addStatus(id, text, col) {
    if (!document.getElementById(id)) {
        const el       = document.createElement('div');
        el.id          = id;
        el.className   = 'effect-tag';
        el.style.border = `2px solid ${col}`;
        el.style.color  = col;
        el.innerText    = text;
        document.getElementById('status-effects').appendChild(el);
    }
}

function removeStatus(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

// ----- הסתרת כל המסכים -----
function hideAll() {
    document.querySelectorAll('.overlay').forEach(o => o.style.display = 'none');
    canvas.style.display = 'none';
}

// ----- מסכי ניווט -----
function showMenu() {
    hideAll();
    document.getElementById('menu-screen').style.display = 'flex';
    requestAnimationFrame(drawPreview);
    applyLang();
    if (typeof updateDailyBtn === 'function' && userData) updateDailyBtn();
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function showModes() {
    hideAll();
    document.getElementById('modes-screen').style.display = 'flex';
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

let pendingMode = 'classic';
function showMapSelect(mode_) {
    pendingMode = mode_;
    hideAll();
    document.getElementById('map-screen').style.display = 'flex';
    applyLang();
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}
function selectAndStart(mapId) {
    currentMap = mapId;
    start(pendingMode);
}

function showShop() {
    hideAll();
    document.getElementById('shop-money').innerText = userData.money;
    document.getElementById('shop-screen').style.display = 'flex';
    updateShopSkins();
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function showVIP() {
    hideAll();
    document.getElementById('vip-money').innerText = userData.money;
    document.getElementById('vip-screen').style.display = 'flex';
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function showUltra() {
    hideAll();
    document.getElementById('ultra-money').innerText = userData.money;
    document.getElementById('ultra-screen').style.display = 'flex';
    // עדכן מצב כפתורים
    const ultraBtns = [
        { id: 'btn-triple',      flag: 'hasTriple',       activeKey: 'ultra_triple_active'       },
        { id: 'btn-phoenix',     flag: 'hasPhoenix',      activeKey: 'ultra_phoenix_active'      },
        { id: 'btn-permaMagnet', flag: 'hasPermaMagnet',  activeKey: 'ultra_perma_magnet_active' },
        { id: 'btn-doubleShield',flag: 'hasDoubleShield', activeKey: 'ultra_double_shield_active'},
        { id: 'btn-headStart',   flag: 'hasHeadStart',    activeKey: 'ultra_head_start_active'   },
        { id: 'btn-luck',        flag: 'hasLuck',         activeKey: 'ultra_luck_active'         },
    ];
    ultraBtns.forEach(({ id, flag, activeKey }) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.disabled = !!userData[flag];
        if (userData[flag]) btn.innerText = t(activeKey);
    });
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function showGift() {
    hideAll();
    document.getElementById('gift-to-screen').style.display = 'flex';
    document.getElementById('gift-recipient').value = '';
    document.getElementById('gift-coins-amount').value = '';
    buildGiftItems();
    selectGiftType('coins');
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
    setTimeout(() => {
        const inp = document.getElementById('gift-recipient');
        window.focus(); inp.focus();
    }, 80);
}

function showRedeem() {
    hideAll();
    document.getElementById('redeem-screen').style.display = 'flex';
    const input = document.getElementById('gift-code');
    input.value = '';
    [0, 80, 200, 450].forEach(delay => setTimeout(() => {
        if (document.getElementById('redeem-screen').style.display !== 'none') {
            window.focus(); input.focus();
        }
    }, delay));
}

// ----- מסך הגדרת שלט -----
function showGamepadAssign() {
    ['menu-screen', 'modes-screen', 'shop-screen', 'vip-screen', 'redeem-screen', 'gift-to-screen'].forEach(id => {
        if (document.getElementById(id).style.display !== 'none') gpPrevScreenId = id;
    });
    hideAll();
    document.getElementById('gamepad-assign-screen').style.display = 'flex';
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function closeGamepadAssign() {
    hideAll();
    const prev = document.getElementById(gpPrevScreenId);
    if (prev) prev.style.display = 'flex';
    if (gpPrevScreenId === 'menu-screen') requestAnimationFrame(drawPreview);
    gpMenuFocusIdx = 0;
    startMenuGamepadLoop();
}

function assignGamepad(player) {
    gamepadPlayer = player;
    document.getElementById('gp-player-label').innerText = player === 1 ? t('gp_label_red') : t('gp_label_blue');
    closeGamepadAssign();
}
