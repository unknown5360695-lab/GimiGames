// ===== shop.js =====
// רכישות בחנות: VIP, בוסטים, סקינים, שדרוגים וקודי מתנה

function buyUltraCard() {
    if (!userData.hasVIP)   { alert(t('alert_need_vip'));   return; }
    if (userData.hasUltra)  { alert(t('alert_already_ultra')); return; }
    if (userData.money < 100000) { alert(t('alert_no_money')); return; }
    userData.money  -= 100000;
    userData.hasUltra = true;
    save(); updateUI();
    alert(t('alert_ultra_welcome'));
}

function buyUltraUpgrade(type) {
    if (!userData.hasUltra) { alert(t('alert_need_ultra')); return; }
    if (type === 'triple' && !userData.hasTriple) {
        if (userData.money < 50000) { alert(t('alert_no_money')); return; }
        userData.money -= 50000; userData.hasTriple = true;
    } else if (type === 'phoenix' && !userData.hasPhoenix) {
        if (userData.money < 80000) { alert(t('alert_no_money')); return; }
        userData.money -= 80000; userData.hasPhoenix = true;
    } else if (type === 'permaMagnet' && !userData.hasPermaMagnet) {
        if (userData.money < 35000) { alert(t('alert_no_money')); return; }
        userData.money -= 35000; userData.hasPermaMagnet = true;
    } else if (type === 'doubleShield' && !userData.hasDoubleShield) {
        if (userData.money < 50000) { alert(t('alert_no_money')); return; }
        userData.money -= 50000; userData.hasDoubleShield = true;
    } else if (type === 'headStart' && !userData.hasHeadStart) {
        if (userData.money < 20000) { alert(t('alert_no_money')); return; }
        userData.money -= 20000; userData.hasHeadStart = true;
    } else if (type === 'luck' && !userData.hasLuck) {
        if (userData.money < 45000) { alert(t('alert_no_money')); return; }
        userData.money -= 45000; userData.hasLuck = true;
    } else {
        alert(t('alert_upgrade_got')); return;
    }
    save(); updateUI();
    alert(t('alert_upgrade_got'));
}

function buyVIPCard() {
    if (userData.hasVIP) { alert(t('alert_already_vip')); return; }
    if (userData.money >= 40000) {
        userData.money  -= 40000;
        userData.hasVIP  = true;
        save(); updateUI();
        alert(t('alert_vip_welcome'));
    } else {
        alert(t('alert_no_money'));
    }
}

function buyBoost(type) {
    if (type === 'magnet' && userData.money >= 4000) {
        userData.money -= 4000;
        userData.magnetCount++;
        save(); updateUI();
        alert(t('alert_magnet_got'));
    } else if (type === 'slow' && userData.money >= 3000) {
        userData.money -= 3000;
        userData.slowCount++;
        save(); updateUI();
        alert(t('alert_slow_got'));
    } else {
        alert(t('alert_no_money'));
    }
}

function buySkin(name) {
    const skin = SKINS[name];
    if (!skin) return;
    if (userData.ownedSkins.includes(name)) {
        if (userData.skin === name) return;
        userData.skin = name; save(); alert(t('alert_skin_changed'));
    } else if (skin.exclusive) {
        alert(t('alert_skin_locked'));
        return;
    } else if (userData.money >= skin.price) {
        userData.money -= skin.price;
        userData.ownedSkins.push(name);
        userData.skin = name;
        save(); alert(t('alert_skin_new'));
    } else {
        alert(t('alert_no_money')); return;
    }
    updateUI(); updateShopSkins();
}

function buyUpgrade(type) {
    if      (type === 'god'    && userData.money >= 10000) { userData.money -= 10000; userData.hasGod    = true; }
    else if (type === 'double' && userData.money >= 4000)  { userData.money -= 4000;  userData.hasDouble = true; }
    else if (type === 'shrink' && userData.money >= 10000) { userData.money -= 10000; userData.hasShrink = true; }
    else { alert(t('alert_no_money')); return; }
    save(); updateUI();
    alert(t('alert_upgrade_got'));
}

function redeemCode() {
    const code  = document.getElementById('gift-code').value.toUpperCase();
    const coins = {
        "FREE500": 500,
        "GALAXY":  5000,
        "SNAKE":   1000,
        "VIPER":   2500,
        "COBRA":   3000,
        "PYTHON":  7500,
        "LEGEND":  15000,
        "DIAMOND": 8000,
        "RAINBOW": 4000,
        "STUDIO":  1500,
    };

    if (code === 'FU') {
        if (userData.hasUltra) { alert(t('alert_already_ultra')); return; }
        if (!userData.hasVIP) { userData.hasVIP = true; }
        userData.hasUltra = true;
        save(); updateUI();
        alert('👑 ' + t('alert_ultra_welcome'));
        showMenu();
    } else if (code === 'DM2') {
        tempDoubleUntil = Date.now() + 2 * 60 * 1000; // 2 דקות
        const mins = 2;
        addStatus('temp_double', `💸 ×2 כסף ל-${mins} דק'`, '#ffd700');
        setTimeout(() => removeStatus('temp_double'), 2 * 60 * 1000);
        alert(`💸 כפל כסף פעיל ל-2 דקות!`);
        showMenu();
    } else if (coins[code]) {
        userData.money += coins[code];
        alert('🎁 ' + t('loot_coins', coins[code]));
        save(); updateUI(); showMenu();
    } else {
        alert(t('alert_code_invalid'));
    }
}

function updateShopSkins() {
    if (!userData) return;
    const colorDiv     = document.getElementById('skins-colors');
    const faceDiv      = document.getElementById('skins-faces');
    const exclusiveDiv = document.getElementById('skins-exclusive');
    if (!colorDiv || !faceDiv || !exclusiveDiv) return;

    function renderGrid(container, entries, isExclusive = false) {
        container.innerHTML = '';
        entries.forEach(([id, skin]) => {
            const owned  = userData.ownedSkins.includes(id);
            const active = userData.skin === id;
            const btn    = document.createElement('button');
            btn.id       = 'skin-' + id;

            let statusText;
            if (owned)            statusText = active ? '✅ ' + t('skin_active') : '✓ ' + t('skin_owned');
            else if (isExclusive) statusText = tierLabel(skin.tier);
            else                  statusText = skin.price === 0 ? t('skin_free') : '💰' + skin.price.toLocaleString();

            const borderCol = skin.displayColor || skin.color || '#666';
            btn.innerHTML = `<span style="font-size:1.05em">${t(skin.labelKey)}</span><br>
                             <span style="font-size:0.75em;opacity:0.85">${statusText}</span>`;
            btn.style.borderTop = `3px solid ${borderCol}`;
            if (active) btn.style.outline = '2px solid var(--blue)';
            if (owned)  btn.style.opacity = '0.75';
            if (isExclusive && !owned) btn.style.opacity = '0.45';
            btn.onclick = () => buySkin(id);
            container.appendChild(btn);
        });
    }

    const colors     = Object.entries(SKINS).filter(([, s]) => !s.face && !s.exclusive);
    const faces      = Object.entries(SKINS).filter(([, s]) =>  s.face && !s.exclusive);
    const exclusives = Object.entries(SKINS).filter(([, s]) =>  s.exclusive);
    renderGrid(colorDiv,     colors);
    renderGrid(faceDiv,      faces);
    renderGrid(exclusiveDiv, exclusives, true);
}

function tierLabel(tier) {
    if (tier === 'vip')       return '💠 VIP — ' + t('lbox_vip_box_label');
    if (tier === 'legendary') return '🔥 ' + t('tier_legendary');
    if (tier === 'epic')      return '🌑 ' + t('tier_epic');
    if (tier === 'rare')      return '⭐ ' + t('tier_rare');
    return '🎰 ' + t('tier_common');
}

// ===== תיבות מזל =====
function openLootBox(tier) {
    const box = LOOT_BOXES[tier];
    if (!box) return;
    if (tier === 'vip_box' && !userData.hasVIP) { alert(t('alert_vip_only')); return; }
    if (userData.money < box.price) { alert(t('alert_no_money')); return; }

    // הגרלה לפי משקולות
    const total = box.table.reduce((s, e) => s + e.weight, 0);
    let roll = Math.random() * total;
    let entry = box.table[box.table.length - 1];
    for (const e of box.table) { roll -= e.weight; if (roll <= 0) { entry = e; break; } }

    userData.money -= box.price;

    let emoji = '', title = '', desc = '';

    if (entry.type === 'coins') {
        const [lo, hi] = entry.value;
        const amount = Math.floor(Math.random() * (hi - lo + 1)) + lo;
        userData.money += amount;
        emoji = amount >= 5000 ? '🤑' : '💰';
        title = t('loot_coins', amount);
        desc  = amount >= 5000 ? t('loot_jackpot') : t('loot_not_bad');

    } else if (entry.type === 'boost') {
        if (entry.value === 'magnet' || entry.value === 'both') userData.magnetCount++;
        if (entry.value === 'slow'   || entry.value === 'both') userData.slowCount++;
        emoji = entry.value === 'both' ? '🎁' : (entry.value === 'magnet' ? '🧲' : '🐢');
        title = entry.value === 'both' ? t('loot_boost_both') : (entry.value === 'magnet' ? t('loot_boost_magnet') : t('loot_boost_slow'));
        desc  = t('loot_boost_desc');

    } else if (entry.type === 'skin') {
        const opts = entry.value.filter(s => !userData.ownedSkins.includes(s));
        const pool = opts.length > 0 ? opts : entry.value;
        const skinId      = pool[Math.floor(Math.random() * pool.length)];
        const skinDef     = SKINS[skinId];
        const alreadyOwned = userData.ownedSkins.includes(skinId);
        if (!alreadyOwned) userData.ownedSkins.push(skinId);
        if (alreadyOwned) {
            userData.money += 500;
            emoji = '💰'; title = t('loot_skin_owned'); desc = t('loot_skin_comp');
        } else {
            emoji = '🎨'; title = t('loot_skin_new', t(skinDef.labelKey)); desc = t('loot_skin_desc');
        }

    } else if (entry.type === 'vip') {
        if (!userData.hasVIP) {
            userData.hasVIP = true;
            emoji = '💎'; title = t('loot_vip_got'); desc = t('loot_vip_desc');
        } else {
            userData.money += 5000;
            emoji = '💰'; title = t('loot_vip_already'); desc = t('loot_vip_comp');
        }
    }

    save(); updateUI();
    showLootResult(box.label, emoji, title, desc);
}

function showLootResult(boxLabel, emoji, title, desc) {
    document.getElementById('loot-source').innerText = boxLabel;
    document.getElementById('loot-emoji').innerText  = emoji;
    document.getElementById('loot-title').innerText  = title;
    document.getElementById('loot-desc').innerText   = desc;
    hideAll();
    document.getElementById('lootbox-result-screen').style.display = 'flex';
}
