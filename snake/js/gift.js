// ===== gift.js =====
// קניית מתנות לשחקנים אחרים

let selectedGiftType = 'coins';
let selectedGiftSkin = null;

// ── פריטים הניתנים לשליחה ──
const GIFT_ITEMS = [
    { id: 'coins',   emoji: '💰', labelKey: 'gift_type_coins',   price: null,   hasInput: true  },
    { id: 'magnet',  emoji: '🧲', labelKey: 'gift_type_magnet',  price: 4000,   hasInput: false },
    { id: 'slow',    emoji: '🐢', labelKey: 'gift_type_slow',    price: 3000,   hasInput: false },
    { id: 'god',     emoji: '🛡️', labelKey: 'gift_type_god',     price: 10000,  hasInput: false },
    { id: 'double',  emoji: '💸', labelKey: 'gift_type_double',  price: 4000,   hasInput: false },
    { id: 'shrink',  emoji: '📏', labelKey: 'gift_type_shrink',  price: 10000,  hasInput: false },
    { id: 'vip',     emoji: '💎', labelKey: 'gift_type_vip',     price: 40000,  hasInput: false },
    { id: 'skin',    emoji: '🎨', labelKey: 'gift_type_skin',    price: null,   hasInput: false, hasSkinPicker: true },
];

function buildGiftItems() {
    const grid = document.getElementById('gift-items-grid');
    if (!grid) return;
    grid.innerHTML = '';
    GIFT_ITEMS.forEach(item => {
        const btn = document.createElement('button');
        btn.id = 'gift-item-' + item.id;
        btn.className = 'gift-type-btn';
        const label = t(item.labelKey);
        const priceStr = item.price ? `💰${item.price.toLocaleString()}` : '';
        btn.innerHTML = `${item.emoji} ${label}${priceStr ? '<br><small>' + priceStr + '</small>' : ''}`;
        btn.onclick = () => selectGiftType(item.id);
        grid.appendChild(btn);
    });
    buildGiftSkinPicker();
}

function buildGiftSkinPicker() {
    const picker = document.getElementById('gift-skin-picker');
    if (!picker) return;
    picker.innerHTML = '';
    Object.entries(SKINS).forEach(([id, skin]) => {
        if (skin.exclusive) return; // לא ניתן לקנות בלעדיים
        const btn = document.createElement('button');
        btn.dataset.skinId = id;
        btn.className = 'gift-skin-btn';
        const col = skin.displayColor || skin.color || '#666';
        btn.style.borderTop = `3px solid ${col}`;
        btn.style.fontSize = '0.78rem';
        btn.style.padding = '8px 4px';
        btn.innerHTML = `${t(skin.labelKey)}<br><small>💰${skin.price.toLocaleString()}</small>`;
        btn.onclick = () => selectGiftSkin(id, btn);
        picker.appendChild(btn);
    });
}

function selectGiftType(type) {
    selectedGiftType = type;
    document.querySelectorAll('.gift-type-btn').forEach(b => b.classList.remove('gift-type-selected'));
    const sel = document.getElementById('gift-item-' + type);
    if (sel) sel.classList.add('gift-type-selected');

    document.getElementById('gift-coins-row').style.display   = type === 'coins' ? 'flex' : 'none';
    document.getElementById('gift-skin-row').style.display    = type === 'skin'  ? 'block' : 'none';
}

function selectGiftSkin(id, btn) {
    selectedGiftSkin = id;
    document.querySelectorAll('.gift-skin-btn').forEach(b => b.style.outline = '');
    btn.style.outline = '2px solid var(--blue)';
}

function sendGift() {
    const recipientName = document.getElementById('gift-recipient').value.trim();
    if (!recipientName) { alert(t('gift_enter_recipient')); return; }
    if (recipientName === currentUser) { alert(t('gift_cant_self')); return; }

    const recipientKey = STORAGE_KEY_PREFIX + recipientName;
    const recipientRaw = localStorage.getItem(recipientKey);
    if (!recipientRaw) { alert(t('gift_user_not_found', recipientName)); return; }

    const rd = JSON.parse(recipientRaw); // recipient data
    let cost = 0, msg = '';

    if (selectedGiftType === 'coins') {
        const amount = parseInt(document.getElementById('gift-coins-amount').value);
        if (!amount || amount < 100) { alert(t('gift_min_coins')); return; }
        cost = amount;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        userData.money -= cost;
        rd.money = (rd.money || 0) + amount;
        msg = t('gift_sent_coins', { n: amount, u: recipientName });

    } else if (selectedGiftType === 'magnet') {
        cost = 4000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        userData.money -= cost;
        rd.magnetCount = (rd.magnetCount || 0) + 1;
        msg = t('gift_sent_magnet', recipientName);

    } else if (selectedGiftType === 'slow') {
        cost = 3000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        userData.money -= cost;
        rd.slowCount = (rd.slowCount || 0) + 1;
        msg = t('gift_sent_slow', recipientName);

    } else if (selectedGiftType === 'god') {
        cost = 10000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        if (rd.hasGod) { alert(t('gift_already_has', recipientName)); return; }
        userData.money -= cost;
        rd.hasGod = true;
        msg = t('gift_sent_upgrade', { item: '🛡️ ' + t('gift_type_god'), u: recipientName });

    } else if (selectedGiftType === 'double') {
        cost = 4000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        if (rd.hasDouble) { alert(t('gift_already_has', recipientName)); return; }
        userData.money -= cost;
        rd.hasDouble = true;
        msg = t('gift_sent_upgrade', { item: '💸 ' + t('gift_type_double'), u: recipientName });

    } else if (selectedGiftType === 'shrink') {
        cost = 10000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        if (rd.hasShrink) { alert(t('gift_already_has', recipientName)); return; }
        userData.money -= cost;
        rd.hasShrink = true;
        msg = t('gift_sent_upgrade', { item: '📏 ' + t('gift_type_shrink'), u: recipientName });

    } else if (selectedGiftType === 'vip') {
        cost = 40000;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        if (rd.hasVIP) { alert(t('gift_already_has', recipientName)); return; }
        userData.money -= cost;
        rd.hasVIP = true;
        msg = t('gift_sent_upgrade', { item: '💎 VIP', u: recipientName });

    } else if (selectedGiftType === 'skin') {
        if (!selectedGiftSkin) { alert(t('gift_pick_skin')); return; }
        const skin = SKINS[selectedGiftSkin];
        cost = skin.price;
        if (userData.money < cost) { alert(t('alert_no_money')); return; }
        if (!rd.ownedSkins) rd.ownedSkins = ['lime'];
        if (rd.ownedSkins.includes(selectedGiftSkin)) { alert(t('gift_already_has', recipientName)); return; }
        userData.money -= cost;
        rd.ownedSkins.push(selectedGiftSkin);
        msg = t('gift_sent_skin', { skin: t(skin.labelKey), u: recipientName });
    }

    save();
    localStorage.setItem(recipientKey, JSON.stringify(rd));
    updateUI();
    alert(msg);
    showMenu();
}
