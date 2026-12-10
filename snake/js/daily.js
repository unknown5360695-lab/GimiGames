// ===== daily.js =====
// מתנות יומיות עם מסלול פרסים של 7 ימים

const DAILY_REWARDS = [
    { day: 1, type: 'coins',  value: 500,      emoji: '💰', labelKey: 'daily_r1' },
    { day: 2, type: 'coins',  value: 1500,     emoji: '💰', labelKey: 'daily_r2' },
    { day: 3, type: 'boost',  value: 'magnet', emoji: '🧲', labelKey: 'daily_r3' },
    { day: 4, type: 'coins',  value: 3000,     emoji: '💰', labelKey: 'daily_r4' },
    { day: 5, type: 'boost',  value: 'slow',   emoji: '🐢', labelKey: 'daily_r5' },
    { day: 6, type: 'coins',  value: 6000,     emoji: '💰', labelKey: 'daily_r6' },
    { day: 7, type: 'coins',  value: 15000,    emoji: '🌟', labelKey: 'daily_r7' },
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// ---- מצב מתנה ----
function checkStreakReset() {
    // אם עברו יותר מ-48 שעות מהמתנה האחרונה — הרצף נשבר
    const last = userData.lastDailyGift || 0;
    if (last === 0) return false;
    if (Date.now() - last >= 2 * MS_PER_DAY && userData.dailyStreak > 0) {
        userData.dailyStreak = 0;
        save();
        return true;
    }
    return false;
}

function getDailyState() {
    const elapsed = Date.now() - (userData.lastDailyGift || 0);
    return elapsed >= MS_PER_DAY ? 'available' : 'claimed';
}

function getTimeUntilNextGift() {
    const remaining = MS_PER_DAY - (Date.now() - (userData.lastDailyGift || 0));
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function getTodayReward() {
    return DAILY_REWARDS[(userData.dailyStreak || 0) % DAILY_REWARDS.length];
}

// ---- עדכון כפתור הפינה ----
let _dailyTimerId = null;

function updateDailyBtn() {
    const btn   = document.getElementById('daily-gift-btn');
    const label = document.getElementById('daily-gift-label');
    if (!btn || !userData) return;

    checkStreakReset();

    if (getDailyState() === 'available') {
        btn.disabled = false;
        btn.classList.add('daily-available');
        btn.classList.remove('daily-claimed');
        label.textContent = t('daily_btn_available');
        if (_dailyTimerId) { clearInterval(_dailyTimerId); _dailyTimerId = null; }
    } else {
        btn.disabled = false;
        btn.classList.remove('daily-available');
        btn.classList.add('daily-claimed');
        label.textContent = getTimeUntilNextGift();
        if (!_dailyTimerId) {
            _dailyTimerId = setInterval(() => {
                if (!userData) { clearInterval(_dailyTimerId); _dailyTimerId = null; return; }
                if (getDailyState() === 'available') {
                    clearInterval(_dailyTimerId); _dailyTimerId = null;
                    updateDailyBtn();
                } else {
                    label.textContent = getTimeUntilNextGift();
                }
            }, 1000);
        }
    }
}

// ---- מסך מתנה יומית ----
function showDailyGift() {
    const wasReset = checkStreakReset();
    const streak   = userData.dailyStreak || 0;    // 0-based index
    const reward   = getTodayReward();
    const canClaim = getDailyState() === 'available';

    // כותרת
    document.getElementById('daily-day-label').textContent =
        wasReset ? t('daily_streak_reset') : t('daily_day', reward.day);

    // בנה את כרטיסי 7 הימים
    const grid = document.getElementById('daily-rewards-grid');
    grid.innerHTML = '';
    DAILY_REWARDS.forEach((r, i) => {
        const card = document.createElement('div');
        card.className = 'daily-reward-card';
        const isDone    = i < streak;
        const isToday   = i === streak;
        const isFuture  = i > streak;
        if (isDone)    card.classList.add('done');
        if (isToday)   card.classList.add('today', canClaim ? 'pulse' : '');
        if (isFuture)  card.classList.add('future');
        card.innerHTML =
            `<div class="drc-day">${t('daily_day_short', r.day)}</div>` +
            `<div class="drc-emoji">${r.emoji}</div>` +
            `<div class="drc-label">${t(r.labelKey)}</div>`;
        grid.appendChild(card);
    });

    // כפתור / ספירה לאחור
    const claimBtn  = document.getElementById('daily-claim-btn');
    const countdown = document.getElementById('daily-countdown');
    if (canClaim) {
        claimBtn.style.display  = 'block';
        countdown.style.display = 'none';
        claimBtn.textContent    = t('daily_claim_btn');
        claimBtn.disabled       = false;
    } else {
        claimBtn.style.display  = 'none';
        countdown.style.display = 'block';
        countdown.textContent   = t('daily_next_label') + ' ' + getTimeUntilNextGift();
    }

    hideAll();
    document.getElementById('daily-screen').style.display = 'flex';

    // ספירה לאחור בתוך המסך
    if (!canClaim) {
        const cd = setInterval(() => {
            if (!document.getElementById('daily-screen') ||
                document.getElementById('daily-screen').style.display === 'none') {
                clearInterval(cd); return;
            }
            if (getDailyState() === 'available') {
                clearInterval(cd);
                claimBtn.style.display  = 'block';
                countdown.style.display = 'none';
                claimBtn.textContent    = t('daily_claim_btn');
                claimBtn.disabled       = false;
                // update today card to pulse
                const cards = document.querySelectorAll('.daily-reward-card');
                if (cards[streak]) cards[streak].classList.add('pulse');
            } else {
                countdown.textContent = t('daily_next_label') + ' ' + getTimeUntilNextGift();
            }
        }, 1000);
    }
}

// ---- קבלת המתנה ----
function claimDailyGift() {
    if (getDailyState() !== 'available') return;

    const reward = getTodayReward();
    const streak = userData.dailyStreak || 0;

    if (reward.type === 'coins') {
        userData.money += reward.value;
    } else if (reward.type === 'boost') {
        if (reward.value === 'magnet') userData.magnetCount++;
        if (reward.value === 'slow')   userData.slowCount++;
    }

    userData.lastDailyGift = Date.now();
    userData.dailyStreak   = (streak + 1) % DAILY_REWARDS.length;
    save(); updateUI();

    // אנימציית קבלה — סמן כרטיס כ-done
    const cards = document.querySelectorAll('.daily-reward-card');
    if (cards[streak]) {
        cards[streak].classList.remove('pulse', 'today');
        cards[streak].classList.add('done');
    }

    const claimBtn  = document.getElementById('daily-claim-btn');
    const countdown = document.getElementById('daily-countdown');
    claimBtn.textContent = '✅ ' + t('daily_claimed');
    claimBtn.disabled    = true;

    setTimeout(() => {
        claimBtn.style.display  = 'none';
        countdown.style.display = 'block';
        countdown.textContent   = t('daily_next_label') + ' 23:59:59';
        updateDailyBtn();
    }, 1400);
}
