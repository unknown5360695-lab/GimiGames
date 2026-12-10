// ===== lang.js =====
// מערכת שפות: עברית / אנגלית

let currentLang = localStorage.getItem('snk_lang') || 'he';

const STRINGS = {
    he: {
        // auth
        auth_enter_user:     'הזן שם משתמש',
        auth_enter_pass:     u => `הכנס סיסמה עבור ${u}`,
        auth_new_user:       u => `משתמש חדש "${u}" — קבע סיסמה`,
        auth_wrong_pass:     'סיסמה שגויה!',
        auth_btn:            'המשך',

        greeting:            name => `שלום, ${name}`,

        // menu
        menu_play:           '▶️ PLAY',
        menu_shop:           '🛒 חנות סקינים ותוספים',
        menu_shop_short:     '🛒 חנות',
        menu_vip:            '💎 חנות VIP אגדית',
        menu_ultra:          '👑 חנות ULTRA',
        menu_redeem:         '🎁 מימוש קוד מתנה',
        menu_redeem_short:   '🎟️ קוד מתנה',
        menu_logout:         'התנתק',
        menu_lang:           '🌐 English',

        // modes
        modes_title:         'בחר מצב משחק',
        mode_classic:        '🟢 קלאסי (חופשי)',
        mode_classic_name:   'קלאסי',
        mode_classic_desc:   'קירות עוטפים',
        mode_survival:       '💀 השרדות',
        mode_survival_name:  'השרדות',
        mode_survival_desc:  'קירות הורגים · מהיר',
        mode_stages:         '🏆 מצב שלבים',
        mode_stages_name:    'שלבים',
        mode_stages_desc:    'מהירות עולה · מכשולים',
        mode_pvp:            '⚔️ קרב PVP',
        mode_pvp_name:       'PVP',
        mode_pvp_desc:       'שני שחקנים · קרב',
        mode_zen_name:       'זן',
        mode_zen_desc:       'הנחש לא מתארך · אוסף מטבעות',
        mode_multi_name:     'טריו',
        mode_multi_desc:     'שלושה תפוחים · אכול אחד, נוצר אחד',
        mode_power_name:     'כוח',
        mode_power_desc:     'כל 15 תפוחים — בוסט אקראי על המפה',

        // maps
        maps_title:          'בחר מפה',
        map_empty:           'ריק',      map_empty_desc:     'שדה פתוח',
        map_corridors:       'מסדרונות', map_corridors_desc: 'שני מחיצות אופקיות',
        map_ring:            'טבעת',     map_ring_desc:      'מסגרת ריקה במרכז',
        map_cross:           'פלוס',     map_cross_desc:     'צלב במרכז המפה',
        map_pillars:         'עמודים',   map_pillars_desc:   'עמודים פזורים',
        map_x:               'X',        map_x_desc:         'אלכסונות מפינה לפינה',
        map_fortress:        'מבצר',     map_fortress_desc:  'מסגרת חיצונית עם פרצות',

        btn_back:            'חזור',
        btn_cancel:          'ביטול',
        btn_back_menu:       'חזור לתפריט',
        btn_continue_shop:   '🛒 המשך קניות',

        // shop
        shop_title:          'חנות הציוד',
        shop_money_label:    'הכסף שלך:',
        shop_vip_card_title: '🎫 כרטיס כניסה ל-VIP',
        shop_vip_card_desc:  'פותח את חנות ה-VIP האגדית',
        shop_vip_card_btn:   'קנה ב-💰40,000',
        shop_vip_active:     '✅ VIP פעיל — כפתור נוסף לתפריט הבית',
        shop_boosts_title:   '⚡ בוסטים',
        shop_boosts_desc:    'מופעלים אוטומטית בתחילת משחק — שימוש חד פעמי',
        shop_magnet_label:   '🧲 מגנט תפוחים — 💰4,000',
        shop_slow_label:     '🐢 נחש איטי — 💰3,000',
        shop_owned:          'יש:',
        shop_loot_title:     '🎰 תיבות מזל',
        shop_loot_desc:      'פרסים בלעדיים שלא ניתן לקנות! כל פתיחה — הפתעה חדשה.',
        shop_colors:         '🎨 צבעים',
        shop_faces:          '😊 פרצופים',
        shop_exclusive:      '✨ בלעדיים',
        shop_exclusive_sub:  '(מתיבות מזל ו-VIP בלבד)',

        // vip shop
        vip_title:           'חנות ה-VIP האגדית',
        vip_god_btn:         '🛡️ מצב אלוהים (חסינות קירות) - 💰10,000',
        vip_double_btn:      '💰 מכפיל כסף פי 2 - 💰4,000',
        vip_shrink_btn:      '📏 קיצור נחש ב-50% - 💰10,000',
        vip_box_title:       '💠 תיבת VIP',
        vip_box_desc:        'סקינים יוקרתיים שלא קיימים בשום מקום אחר',
        vip_box_btn:         '💠 פתח תיבת VIP — 💰50,000',

        // redeem
        redeem_title:        'מימוש קוד מתנה',
        redeem_placeholder:  'הכנס קוד (למשל: FREE500)',
        redeem_btn:          'אשר קוד',

        // gamepad
        gp_title:            '🎮 הגדרת שלט',
        gp_question:         'איזה שחקן ישחק עם השלט?',
        gp_red_btn:          '🔴 שחקן אדום (חצים)',
        gp_blue_btn:         '🔵 שחקן כחול (WASD) — PVP בלבד',
        gp_label_red:        'שחקן אדום 🔴',
        gp_label_blue:       'שחקן כחול 🔵',

        // in-game
        score_label:         'ניקוד:',
        stage_label:         s => `🏆 שלב ${s}`,
        p1_pvp:              n => `🔴 שחקן אדום: ${n}`,
        p2_pvp:              n => `🔵 שחקן כחול: ${n}`,
        win_red:             '🏆 שחקן אדום ניצח!',
        win_blue:            '🏆 שחקן כחול ניצח!',
        status_magnet:       '🧲 מגנט פעיל',
        status_slow:         '🐢 איטי פעיל',

        // loot box UI labels
        lbox_basic_name:     'תיבת מזל',
        lbox_silver_name:    'תיבת כסף',
        lbox_gold_name:      'תיבת זהב',
        lbox_legendary_name: 'תיבת אגדה',
        lbox_coins:          'מטבעות',
        lbox_bonus:          'בונוס',
        lbox_two_boosts:     'שני בוסטים',
        lbox_vip_card:       'כרטיס VIP',
        lbox_jackpot:        "ג'קפוט",
        shop_magnet_label_short: 'מגנט',
        shop_slow_label_short:   'איטי',

        // alerts – shop
        alert_already_vip:   'כבר יש לך VIP!',
        alert_vip_welcome:   '💎 ברוך הבא ל-VIP! כפתור החנות נוסף למסך הבית.',
        alert_need_vip:      'צריך VIP כדי לקנות כרטיס Ultra!',
        alert_already_ultra: 'כבר יש לך Ultra!',
        alert_ultra_welcome: '👑 ברוך הבא ל-ULTRA! חנות אולטרה נוספה למסך הבית.',
        alert_need_ultra:    'צריך Ultra כדי לקנות שדרוג זה!',
        ultra_title:         '👑 חנות ULTRA',
        ultra_card_title:    '👑 כרטיס ULTRA',
        ultra_card_desc:     'פותח את חנות ה-ULTRA — שדרוגים שלא קיימים בשום מקום אחר',
        ultra_card_btn:      '👑 קנה ב-💰100,000',
        ultra_triple_btn:    '💰×3 מכפיל ×3 — 💰50,000',
        ultra_triple_desc:   'כל מטבע שמרוויחים שווה פי 3 (מחליף ×2)',
        ultra_triple_active:        '✅ מכפיל ×3 פעיל',
        ultra_phoenix_btn:          '🔥 פניקס — 💰80,000',
        ultra_phoenix_desc:         'פעם אחת בכל משחק — במקום למות קמים לתחיה עם חצי אורך ו-3 שניות חסינות',
        ultra_phoenix_active:       '✅ פניקס פעיל',
        ultra_perma_magnet_btn:     '🧲 מגנט נצחי — 💰35,000',
        ultra_perma_magnet_desc:    'המגנט פעיל בכל משחק ללא צורך לקנות',
        ultra_perma_magnet_active:  '✅ מגנט נצחי פעיל',
        ultra_double_shield_btn:    '🛡️🛡️ מגן כפול — 💰50,000',
        ultra_double_shield_desc:   'יהלומים נותנים מגן שסופג 2 פגיעות במקום 1',
        ultra_double_shield_active: '✅ מגן כפול פעיל',
        ultra_head_start_btn:       '🚀 זינוק — 💰20,000',
        ultra_head_start_desc:      'מתחיל כל משחק עם נחש באורך 10 במקום 3',
        ultra_head_start_active:    '✅ זינוק פעיל',
        ultra_luck_btn:             '🍀 מזל — 💰45,000',
        ultra_luck_desc:            'הכפלת הסיכוי לאוכל זהב ויהלומים',
        ultra_luck_active:          '✅ מזל פעיל',
        alert_no_money:      'אין מספיק כסף!',
        alert_magnet_got:    '🧲 מגנט נרכש! יופעל אוטומטית במשחק הבא.',
        alert_slow_got:      '🐢 נחש איטי נרכש! יופעל אוטומטית במשחק הבא.',
        alert_skin_changed:  'סקין שונה!',
        alert_skin_new:      'תתחדש על הסקין!',
        alert_skin_locked:   '🔒 סקין זה זמין רק דרך תיבות מזל!',
        alert_upgrade_got:   'שדרוג נרכש בהצלחה!',
        alert_code_invalid:  'קוד לא תקין',
        alert_vip_only:      'תיבה זו זמינה לחברי VIP בלבד!',

        // daily gift
        daily_title:         '🎁 מתנה יומית',
        daily_btn_available: 'מתנה יומית!',
        daily_day:           d => `יום ${d} מתוך 7`,
        daily_claim_btn:     'פתח מתנה!',
        daily_claimed:       'נדרשה!',
        daily_next_label:    'מתנה הבאה בעוד:',
        daily_r1:            '💰 500 מטבעות',
        daily_r2:            '💰 1,500 מטבעות',
        daily_r3:            '🧲 מגנט תפוחים',
        daily_r4:            '💰 3,000 מטבעות',
        daily_r5:            '🐢 נחש איטי',
        daily_r6:            '💰 6,000 מטבעות',
        daily_r7:            '🌟 15,000 מטבעות!',
        daily_day_short:     d => `יום ${d}`,
        daily_streak_reset:  '💔 הרצף נשבר — מתחילים מיום 1',

        // gift to friend
        menu_gift:           '🎁 קנה מתנה לחבר',
        menu_gift_short:     '🎁 מתנה לחבר',
        gift_title:          'קנה מתנה לחבר',
        gift_subtitle:       'הפריט יורד מהכסף שלך ומגיע לחבר',
        gift_recipient_ph:   'שם שחקן',
        gift_type_coins:     'מטבעות',
        gift_type_magnet:    'מגנט',
        gift_type_slow:      'איטי',
        gift_type_god:       'מצב אלוהים',
        gift_type_double:    'כפל כסף',
        gift_type_shrink:    'קיצור נחש',
        gift_type_vip:       'כרטיס VIP',
        gift_type_skin:      'סקין',
        gift_amount:         'כמות:',
        gift_send_btn:       'קנה מתנה 🎁',
        gift_pick_skin:      'בחר סקין לפני השליחה',
        gift_enter_recipient:'הזן שם שחקן',
        gift_cant_self:      'לא ניתן לשלוח מתנה לעצמך!',
        gift_user_not_found: u => `שחקן "${u}" לא נמצא`,
        gift_min_coins:      'מינימום 100 מטבעות',
        gift_already_has:    u => `לשחקן ${u} כבר יש פריט זה!`,
        gift_sent_coins:     ({n, u}) => `שלחת 💰${n.toLocaleString()} מטבעות ל-${u}!`,
        gift_sent_magnet:    u => `שלחת מגנט ל-${u}! 🧲`,
        gift_sent_slow:      u => `שלחת נחש איטי ל-${u}! 🐢`,
        gift_sent_upgrade:   ({item, u}) => `שלחת ${item} ל-${u}!`,
        gift_sent_skin:      ({skin, u}) => `שלחת את הסקין ${skin} ל-${u}! 🎨`,

        // skin names
        skin_lime:      '🟢 ליים',       skin_cyan:      '🔵 טורקיז',
        skin_orange:    '🟠 כתום',       skin_purple:    '🟣 סגול',
        skin_pink:      '🩷 ורוד',       skin_crimson:   '🔴 אדום',
        skin_golden:    '🟡 זהב',        skin_white:     '⚪ לבן-כסף',
        skin_teal:      '🩵 ירוק-ים',   skin_rainbow:   '🌈 רינבו',
        skin_happy:     '😊 שמח',        skin_cool:      '😎 מגניב',
        skin_angry:     '😠 כועס',       skin_tongue:    '😛 לשון',
        skin_wink:      '😉 עין עצומה',
        skin_lava:      '🌋 לבה',        skin_neon:      '🟩 ניאון',
        skin_coral:     '🪸 אלמוג',      skin_mint:      '🌿 מנטה',
        skin_sand:      '🏜️ חול',
        skin_ice:       '🧊 קרח',        skin_chrome:    '🪙 כרום',
        skin_midnight:  '🌃 חצות',       skin_dusk:      '🌅 דמדומים',
        skin_ocean:     '🌊 אוקיינוס',
        skin_void:      '🌑 ריק',        skin_toxic:     '☢️ רעיל',
        skin_shadow:    '👤 צל',         skin_electric:  '🔵 חשמל',
        skin_blood:     '🩸 דם',
        skin_fire:      '🔥 אש',         skin_plasma:    '⚡ פלזמה',
        skin_galaxy:    '🌌 גלקסי',      skin_aurora:    '🌌 זוהר צפוני',
        skin_lightning: '⚡ ברק',
        skin_crown:     '👑 כתר',        skin_prism:     '🔮 פריזמה',
        skin_obsidian:  '🖤 אובסידיאן',  skin_inferno:   '💥 אינפרנו',
        skin_celestial: '✨ שמימי',

        // skin status & tier labels
        skin_active:         'פעיל',
        skin_owned:          'נקנה',
        skin_free:           'חינם',
        tier_legendary:      'אגדי — 💎 תיבת אגדה',
        tier_epic:           'אפי — 🥇 תיבת זהב',
        tier_rare:           'נדיר — 🥈 תיבת כסף',
        tier_common:         'נפוץ — 📦 תיבת מזל',
        lbox_vip_box_label:  'תיבת VIP בלבד',

        // loot results
        loot_jackpot:        "ג'קפוט!",
        loot_not_bad:        'לא רע!',
        loot_boost_both:     'מגנט + נחש איטי!',
        loot_boost_magnet:   'מגנט תפוחים!',
        loot_boost_slow:     'נחש איטי!',
        loot_boost_desc:     'יופעל אוטומטית במשחק הבא',
        loot_skin_owned:     'כבר יש לך סקין זה',
        loot_skin_comp:      'קיבלת 500 מטבעות במקום',
        loot_skin_new:       name => `סקין בלעדי: ${name}`,
        loot_skin_desc:      'הסקין נוסף לאוסף שלך!',
        loot_vip_got:        'כרטיס VIP!',
        loot_vip_desc:       'חנות ה-VIP נפתחה!',
        loot_vip_already:    '5,000 מטבעות!',
        loot_vip_comp:       'כבר יש לך VIP — קיבלת מטבעות במקום',
        loot_coins:          n => `${n.toLocaleString()} מטבעות!`,
    },
    en: {
        // auth
        auth_enter_user:     'Enter username',
        auth_enter_pass:     u => `Enter password for ${u}`,
        auth_new_user:       u => `New user "${u}" — set a password`,
        auth_wrong_pass:     'Wrong password!',
        auth_btn:            'Continue',

        greeting:            name => `Hello, ${name}`,

        // menu
        menu_play:           '▶️ PLAY',
        menu_shop:           '🛒 Skins & Items Shop',
        menu_shop_short:     '🛒 Shop',
        menu_vip:            '💎 Legendary VIP Shop',
        menu_ultra:          '👑 ULTRA Shop',
        menu_redeem:         '🎁 Redeem Gift Code',
        menu_redeem_short:   '🎟️ Gift Code',
        menu_logout:         'Logout',
        menu_lang:           '🌐 עברית',

        // modes
        modes_title:         'Choose Game Mode',
        mode_classic:        '🟢 Classic (Free)',
        mode_classic_name:   'Classic',
        mode_classic_desc:   'Wrapping walls',
        mode_survival:       '💀 Survival',
        mode_survival_name:  'Survival',
        mode_survival_desc:  'Walls kill · Fast',
        mode_stages:         '🏆 Stages Mode',
        mode_stages_name:    'Stages',
        mode_stages_desc:    'Speed rises · Obstacles',
        mode_pvp:            '⚔️ PVP Battle',
        mode_pvp_name:       'PVP',
        mode_pvp_desc:       'Two players · Battle',
        mode_zen_name:       'Zen',
        mode_zen_desc:       'Snake never grows · collect coins',
        mode_multi_name:     'Trio',
        mode_multi_desc:     'Three apples · eat one, a new one spawns',
        mode_power_name:     'Power',
        mode_power_desc:     'Every 15 apples — random power-up on the map',

        // maps
        maps_title:          'Choose Map',
        map_empty:           'Empty',       map_empty_desc:     'Open field',
        map_corridors:       'Corridors',   map_corridors_desc: 'Two horizontal dividers',
        map_ring:            'Ring',        map_ring_desc:      'Hollow frame in center',
        map_cross:           'Cross',       map_cross_desc:     'Plus shape in center',
        map_pillars:         'Pillars',     map_pillars_desc:   'Scattered pillars',
        map_x:               'X',          map_x_desc:         'Diagonals corner to corner',
        map_fortress:        'Fortress',    map_fortress_desc:  'Outer frame with gaps',

        btn_back:            'Back',
        btn_cancel:          'Cancel',
        btn_back_menu:       'Back to Menu',
        btn_continue_shop:   '🛒 Continue Shopping',

        // shop
        shop_title:          'Item Shop',
        shop_money_label:    'Your money:',
        shop_vip_card_title: '🎫 VIP Access Card',
        shop_vip_card_desc:  'Unlocks the Legendary VIP Shop',
        shop_vip_card_btn:   'Buy for 💰40,000',
        shop_vip_active:     '✅ VIP Active — button added to home screen',
        shop_boosts_title:   '⚡ Boosts',
        shop_boosts_desc:    'Auto-activated at game start — single use',
        shop_magnet_label:   '🧲 Apple Magnet — 💰4,000',
        shop_slow_label:     '🐢 Slow Snake — 💰3,000',
        shop_owned:          'Owned:',
        shop_loot_title:     '🎰 Loot Boxes',
        shop_loot_desc:      "Exclusive prizes you can't buy! Every opening — a new surprise.",
        shop_colors:         '🎨 Colors',
        shop_faces:          '😊 Faces',
        shop_exclusive:      '✨ Exclusives',
        shop_exclusive_sub:  '(from Loot Boxes & VIP only)',

        // vip shop
        vip_title:           'Legendary VIP Shop',
        vip_god_btn:         '🛡️ God Mode (Wall Immunity) - 💰10,000',
        vip_double_btn:      '💰 2x Money Multiplier - 💰4,000',
        vip_shrink_btn:      '📏 Shrink Snake 50% - 💰10,000',
        vip_box_title:       '💠 VIP Box',
        vip_box_desc:        'Luxury skins that exist nowhere else',
        vip_box_btn:         '💠 Open VIP Box — 💰50,000',

        // redeem
        redeem_title:        'Redeem Gift Code',
        redeem_placeholder:  'Enter code (e.g. FREE500)',
        redeem_btn:          'Confirm Code',

        // gamepad
        gp_title:            '🎮 Controller Setup',
        gp_question:         'Which player uses the controller?',
        gp_red_btn:          '🔴 Red Player (Arrow Keys)',
        gp_blue_btn:         '🔵 Blue Player (WASD) — PVP only',
        gp_label_red:        'Red Player 🔴',
        gp_label_blue:       'Blue Player 🔵',

        // in-game
        score_label:         'Score:',
        stage_label:         s => `🏆 Stage ${s}`,
        p1_pvp:              n => `🔴 Red: ${n}`,
        p2_pvp:              n => `🔵 Blue: ${n}`,
        win_red:             '🏆 Red Player wins!',
        win_blue:            '🏆 Blue Player wins!',
        status_magnet:       '🧲 Magnet Active',
        status_slow:         '🐢 Slow Active',

        // loot box UI labels
        lbox_basic_name:     'Loot Box',
        lbox_silver_name:    'Silver Box',
        lbox_gold_name:      'Gold Box',
        lbox_legendary_name: 'Legendary Box',
        lbox_coins:          'Coins',
        lbox_bonus:          'Bonus',
        lbox_two_boosts:     'Two Boosts',
        lbox_vip_card:       'VIP Card',
        lbox_jackpot:        'Jackpot',
        shop_magnet_label_short: 'Magnet',
        shop_slow_label_short:   'Slow',

        // alerts – shop
        alert_already_vip:   'You already have VIP!',
        alert_vip_welcome:   '💎 Welcome to VIP! Shop button added to the home screen.',
        alert_need_vip:      'You need VIP to buy an Ultra card!',
        alert_already_ultra: 'You already have Ultra!',
        alert_ultra_welcome: '👑 Welcome to ULTRA! Ultra shop added to the home screen.',
        alert_need_ultra:    'You need Ultra to buy this upgrade!',
        ultra_title:         '👑 ULTRA Shop',
        ultra_card_title:    '👑 ULTRA Card',
        ultra_card_desc:     'Unlocks the ULTRA shop — upgrades that exist nowhere else',
        ultra_card_btn:      '👑 Buy for 💰100,000',
        ultra_triple_btn:    '💰×3 Triple Multiplier — 💰50,000',
        ultra_triple_desc:   'Every coin earned is worth ×3 (replaces ×2)',
        ultra_triple_active:        '✅ Triple ×3 Active',
        ultra_phoenix_btn:          '🔥 Phoenix — 💰80,000',
        ultra_phoenix_desc:         'Once per game — instead of dying, respawn with half length and 3s invincibility',
        ultra_phoenix_active:       '✅ Phoenix Active',
        ultra_perma_magnet_btn:     '🧲 Perma Magnet — 💰35,000',
        ultra_perma_magnet_desc:    'Magnet is active every game without spending boosts',
        ultra_perma_magnet_active:  '✅ Perma Magnet Active',
        ultra_double_shield_btn:    '🛡️🛡️ Double Shield — 💰50,000',
        ultra_double_shield_desc:   'Diamonds give a shield that absorbs 2 hits instead of 1',
        ultra_double_shield_active: '✅ Double Shield Active',
        ultra_head_start_btn:       '🚀 Head Start — 💰20,000',
        ultra_head_start_desc:      'Every game starts with snake length 10 instead of 3',
        ultra_head_start_active:    '✅ Head Start Active',
        ultra_luck_btn:             '🍀 Lucky — 💰45,000',
        ultra_luck_desc:            'Doubles the chance for gold and diamond food',
        ultra_luck_active:          '✅ Lucky Active',
        alert_no_money:             'Not enough money!',
        alert_magnet_got:    '🧲 Magnet purchased! Will auto-activate next game.',
        alert_slow_got:      '🐢 Slow Snake purchased! Will auto-activate next game.',
        alert_skin_changed:  'Skin changed!',
        alert_skin_new:      'Enjoy your new skin!',
        alert_skin_locked:   '🔒 This skin is only available through Loot Boxes!',
        alert_upgrade_got:   'Upgrade purchased successfully!',
        alert_code_invalid:  'Invalid code',
        alert_vip_only:      'This box is available to VIP members only!',

        // daily gift
        daily_title:         '🎁 Daily Gift',
        daily_btn_available: 'Daily Gift!',
        daily_day:           d => `Day ${d} of 7`,
        daily_claim_btn:     'Claim Gift!',
        daily_claimed:       'Claimed!',
        daily_next_label:    'Next gift in:',
        daily_r1:            '💰 500 Coins',
        daily_r2:            '💰 1,500 Coins',
        daily_r3:            '🧲 Apple Magnet',
        daily_r4:            '💰 3,000 Coins',
        daily_r5:            '🐢 Slow Snake',
        daily_r6:            '💰 6,000 Coins',
        daily_r7:            '🌟 15,000 Coins!',
        daily_day_short:     d => `Day ${d}`,
        daily_streak_reset:  '💔 Streak broken — starting from Day 1',

        // gift to friend
        menu_gift:           '🎁 Buy Gift for Friend',
        menu_gift_short:     '🎁 Gift Friend',
        gift_title:          'Buy Gift for Friend',
        gift_subtitle:       'Cost comes from your coins — delivered to your friend',
        gift_recipient_ph:   'Player name',
        gift_type_coins:     'Coins',
        gift_type_magnet:    'Magnet',
        gift_type_slow:      'Slow',
        gift_type_god:       'God Mode',
        gift_type_double:    'Double Money',
        gift_type_shrink:    'Shrink Snake',
        gift_type_vip:       'VIP Card',
        gift_type_skin:      'Skin',
        gift_amount:         'Amount:',
        gift_send_btn:       'Buy Gift 🎁',
        gift_pick_skin:      'Pick a skin before sending',
        gift_enter_recipient:'Enter a player name',
        gift_cant_self:      "You can't send a gift to yourself!",
        gift_user_not_found: u => `Player "${u}" not found`,
        gift_min_coins:      'Minimum 100 coins',
        gift_already_has:    u => `Player ${u} already has this item!`,
        gift_sent_coins:     ({n, u}) => `You sent 💰${n.toLocaleString()} coins to ${u}!`,
        gift_sent_magnet:    u => `You sent a magnet to ${u}! 🧲`,
        gift_sent_slow:      u => `You sent a slow boost to ${u}! 🐢`,
        gift_sent_upgrade:   ({item, u}) => `You sent ${item} to ${u}!`,
        gift_sent_skin:      ({skin, u}) => `You sent the skin ${skin} to ${u}! 🎨`,

        // skin names
        skin_lime:      '🟢 Lime',        skin_cyan:      '🔵 Cyan',
        skin_orange:    '🟠 Orange',      skin_purple:    '🟣 Purple',
        skin_pink:      '🩷 Pink',        skin_crimson:   '🔴 Crimson',
        skin_golden:    '🟡 Gold',        skin_white:     '⚪ Silver-White',
        skin_teal:      '🩵 Teal',        skin_rainbow:   '🌈 Rainbow',
        skin_happy:     '😊 Happy',       skin_cool:      '😎 Cool',
        skin_angry:     '😠 Angry',       skin_tongue:    '😛 Tongue',
        skin_wink:      '😉 Wink',
        skin_lava:      '🌋 Lava',        skin_neon:      '🟩 Neon',
        skin_coral:     '🪸 Coral',       skin_mint:      '🌿 Mint',
        skin_sand:      '🏜️ Sand',
        skin_ice:       '🧊 Ice',         skin_chrome:    '🪙 Chrome',
        skin_midnight:  '🌃 Midnight',    skin_dusk:      '🌅 Dusk',
        skin_ocean:     '🌊 Ocean',
        skin_void:      '🌑 Void',        skin_toxic:     '☢️ Toxic',
        skin_shadow:    '👤 Shadow',      skin_electric:  '🔵 Electric',
        skin_blood:     '🩸 Blood',
        skin_fire:      '🔥 Fire',        skin_plasma:    '⚡ Plasma',
        skin_galaxy:    '🌌 Galaxy',      skin_aurora:    '🌌 Aurora',
        skin_lightning: '⚡ Lightning',
        skin_crown:     '👑 Crown',       skin_prism:     '🔮 Prism',
        skin_obsidian:  '🖤 Obsidian',    skin_inferno:   '💥 Inferno',
        skin_celestial: '✨ Celestial',

        // skin status & tier labels
        skin_active:         'Active',
        skin_owned:          'Owned',
        skin_free:           'Free',
        tier_legendary:      'Legendary — 💎 Legendary Box',
        tier_epic:           'Epic — 🥇 Gold Box',
        tier_rare:           'Rare — 🥈 Silver Box',
        tier_common:         'Common — 📦 Loot Box',
        lbox_vip_box_label:  'VIP Box only',

        // loot results
        loot_jackpot:        'Jackpot!',
        loot_not_bad:        'Not bad!',
        loot_boost_both:     'Magnet + Slow Snake!',
        loot_boost_magnet:   'Apple Magnet!',
        loot_boost_slow:     'Slow Snake!',
        loot_boost_desc:     'Will auto-activate next game',
        loot_skin_owned:     'You already own this skin',
        loot_skin_comp:      'You received 500 coins instead',
        loot_skin_new:       name => `Exclusive Skin: ${name}`,
        loot_skin_desc:      'Skin added to your collection!',
        loot_vip_got:        'VIP Card!',
        loot_vip_desc:       'VIP Shop is now unlocked!',
        loot_vip_already:    '5,000 coins!',
        loot_vip_comp:       'You already have VIP — received coins instead',
        loot_coins:          n => `${n.toLocaleString()} coins!`,
    },
};

function t(key, arg) {
    const str = STRINGS[currentLang]?.[key] ?? STRINGS.he?.[key] ?? key;
    return typeof str === 'function' ? str(arg) : str;
}

function toggleLang() {
    currentLang = currentLang === 'he' ? 'en' : 'he';
    localStorage.setItem('snk_lang', currentLang);
    applyLang();
}

function applyLang() {
    const isHe = currentLang === 'he';
    document.documentElement.lang = currentLang;
    document.documentElement.dir  = isHe ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPh);
    });

    // refresh welcome message if logged in
    if (typeof currentUser !== 'undefined' && currentUser) {
        document.getElementById('welcome').innerText = t('greeting', currentUser);
    }
    // refresh shop skins if shop is open
    if (typeof updateShopSkins === 'function' && typeof userData !== 'undefined' && userData) {
        updateShopSkins();
    }
}

// apply saved language on page load
document.addEventListener('DOMContentLoaded', applyLang);
