// ===== user.js =====
// ניהול משתמשים: הרשמה, כניסה, יציאה, שמירה ועדכון ממשק

const STORAGE_KEY_PREFIX = 'snk_final_v10_';

function auth() {
    const u      = document.getElementById('user').value.trim();
    const pField = document.getElementById('pass');
    if (!u) return;
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY_PREFIX + u));
    if (pField.style.display === 'none') {
        document.getElementById('msg').innerText = stored ? t('auth_enter_pass', u) : t('auth_new_user', u);
        pField.style.display = 'block'; pField.focus(); return;
    }
    if (stored) {
        if (stored.pass === btoa(pField.value)) login(u, stored);
        else alert(t('auth_wrong_pass'));
    } else {
        const newUser = {
            pass:       btoa(pField.value),
            money:      0,
            hasVIP:     false,
            hasUltra:   false,
            hasGod:     false,
            hasDouble:  false,
            hasShrink:  false,
            hasTriple:      false,
            hasPhoenix:     false,
            hasPermaMagnet: false,
            hasDoubleShield:false,
            hasHeadStart:   false,
            hasLuck:        false,
            skin:       'lime',
            ownedSkins: ['lime'],
            magnetCount:    0,
            slowCount:      0,
            highScores:     { classic: 0, survival: 0, stages: 0, pvp: 0, zen: 0, multi: 0, power: 0 },
            lastDailyGift:  0,
            dailyStreak:    0,
        };
        localStorage.setItem(STORAGE_KEY_PREFIX + u, JSON.stringify(newUser));
        login(u, newUser);
    }
}

function login(name, data) {
    currentUser = name;
    userData    = data;
    // תאימות לאחור למשתמשים ישנים שנוצרו לפני שדרוגים
    if (!userData.skin)                     userData.skin       = 'lime';
    if (!userData.ownedSkins)               userData.ownedSkins = ['lime'];
    if (userData.hasShrink  === undefined)  userData.hasShrink  = false;
    if (userData.hasUltra       === undefined) userData.hasUltra       = false;
    if (userData.hasTriple      === undefined) userData.hasTriple      = false;
    if (userData.hasPhoenix     === undefined) userData.hasPhoenix     = false;
    if (userData.hasPermaMagnet === undefined) userData.hasPermaMagnet = false;
    if (userData.hasDoubleShield=== undefined) userData.hasDoubleShield= false;
    if (userData.hasHeadStart   === undefined) userData.hasHeadStart   = false;
    if (userData.hasLuck        === undefined) userData.hasLuck        = false;
    if (userData.magnetCount === undefined) userData.magnetCount = 0;
    if (userData.slowCount   === undefined) userData.slowCount   = 0;
    if (!userData.highScores)                     userData.highScores  = { classic: 0, survival: 0, stages: 0, pvp: 0, zen: 0 };
    if (userData.highScores.zen   === undefined) userData.highScores.zen   = 0;
    if (userData.highScores.multi  === undefined) userData.highScores.multi  = 0;
    if (userData.highScores.power  === undefined) userData.highScores.power  = 0;
    if (userData.lastDailyGift === undefined)     userData.lastDailyGift = 0;
    if (userData.dailyStreak   === undefined)     userData.dailyStreak   = 0;

    document.getElementById('welcome').innerText = t('greeting', name);
    updateUI();
    showMenu();
}

function save() {
    if (currentUser) {
        delete userData.pass; // הסיסמה מנוהלת עכשיו בכניסה לאתר GimiGames ולא נשמרת במשחק
        localStorage.setItem(STORAGE_KEY_PREFIX + currentUser, JSON.stringify(userData));
    }
}

function updateUI() {
    if (!userData) return;
    const money = userData.money;
    document.getElementById('money').innerText      = money;
    document.getElementById('money-ui').innerText   = money;
    document.getElementById('shop-money').innerText = money;
    document.getElementById('vip-money').innerText  = money;

    document.getElementById('vip-menu-btn').style.display   = userData.hasVIP   ? 'block' : 'none';
    document.getElementById('ultra-menu-btn').style.display = userData.hasUltra ? 'block' : 'none';
    const vipBtn = document.getElementById('buy-vip-btn');
    if (userData.hasVIP) {
        vipBtn.innerText  = t('shop_vip_active');
        vipBtn.disabled   = true;
    }

    const mc = document.getElementById('magnet-count');
    const sc = document.getElementById('slow-count');
    if (mc) mc.innerText = userData.magnetCount;
    if (sc) sc.innerText = userData.slowCount;

    ['classic', 'survival', 'stages', 'pvp', 'zen', 'multi', 'power'].forEach(m => {
        const el = document.getElementById('hs-' + m);
        if (el) el.innerText = (userData.highScores && userData.highScores[m]) || 0;
    });
}

function logout() {
    // בתוך GimiGames – היציאה נעשית דרך האתר (שם נמצאת הכניסה עם הסיסמה)
    try {
        const siteLogout = window.parent !== window && window.parent.document.getElementById('logoutBtn');
        if (siteLogout) { save(); siteLogout.click(); return; }
    } catch (e) {}
    clearInterval(gameInterval);
    currentUser    = null;
    userData       = null;
    magnetActive   = false;
    slowActive     = false;
    shieldActive   = false;
    lightSpeedMode = false;
    document.getElementById('status-effects').innerHTML = '';

    const userField = document.getElementById('user');
    const passField = document.getElementById('pass');
    userField.value = '';
    passField.value = '';
    passField.style.display = 'none';
    document.getElementById('msg').innerText = t('auth_enter_user');

    hideAll();
    document.getElementById('auth-screen').style.display = 'flex';
    setTimeout(() => userField.focus(), 50);
}

// Enter בשדות שם משתמש / סיסמה = לחיצה על "המשך"
['user', 'pass'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); auth(); }
    });
});

// ===== כניסה אוטומטית דרך GimiGames =====
// מי שנכנס לאתר עם שם וסיסמה נכנס ישר למשחק; בלי כניסה לאתר משחקים כ"אורח".
window.addEventListener('load', () => {
    let name = 'אורח';
    try { name = localStorage.getItem('gimi_session') || 'אורח'; } catch (e) {}
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY_PREFIX + name)); } catch (e) {}
    if (!stored) {
        stored = {
            money: 0, hasVIP: false, hasUltra: false, hasGod: false, hasDouble: false, hasShrink: false,
            hasTriple: false, hasPhoenix: false, hasPermaMagnet: false, hasDoubleShield: false,
            hasHeadStart: false, hasLuck: false, skin: 'lime', ownedSkins: ['lime'],
            magnetCount: 0, slowCount: 0,
            highScores: { classic: 0, survival: 0, stages: 0, pvp: 0, zen: 0, multi: 0, power: 0 },
            lastDailyGift: 0, dailyStreak: 0,
        };
    }
    login(name, stored);
    save();
});
