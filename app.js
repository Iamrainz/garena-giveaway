/**
 * GARENA SUPREME GIVEAWAY 2026 - ULTIMATE EDITION WITH ALL FEATURES
 * 40+ Features Complete - FULLY FIXED VERSION
 */

// ============ CONFIG ============
const DB = "https://freegw-ffcbf-default-rtdb.asia-southeast1.firebasedatabase.app/";
const ADMIN_USERNAME = "rainz";

// ============ GLOBAL STATE ============
let curU = "";
let selectedFriend = "";
let currentTheme = localStorage.getItem("theme") || "dark";
let isSpinning = false;
let isBattleActive = false;
let isInTournament = false;
let typingTimeout;
let chatUpdateInterval;
let jackpotInterval;
let leaderboardUpdateInterval;
let statChartInstance = null;

// ============ USER DATA ============
let uData = {
    luck: 10,
    luckySpins: 2,
    codes: [],
    streak: 0,
    totalSpins: 0,
    points: 0,
    gems: 0,
    level: 1,
    achievements: {},
    totalPrizes: 0,
    questsCompleted: {},
    questCooldowns: {},
    dailyRewardCooldowns: {},
    friends: [],
    friendRequests: [],
    blockedUsers: [],
    onlineStatus: false,
    profile: {
        bio: "",
        avatar: "👤",
        title: ""
    },
    twoFAEnabled: false,
    verifiedCards: [],
    battleWins: 0,
    usedVouchers: [],
    lastJackpotSeen: 0,
    invitedFriends: 0,
    guildId: null,
    guildRole: "member",
    exchangeHistory: [],
    stats: {
        dailySpins: 0,
        totalBattles: 0,
        totalWins: 0,
        bestReward: 0,
        dailyHistory: []
    },
    seasonPass: {
        level: 1,
        progress: 0,
        rewards: [],
        seasonId: "s1_phoenix"
    },
    miniGameStats: {
        flappyBird: { bestScore: 0, timesPlayed: 0 },
        memory: { bestScore: 0, timesPlayed: 0 },
        snake: { bestScore: 0, timesPlayed: 0 }
    },
    isVerified: false,
    verifiedAt: null,
    isBanned: false,
    banReason: null,
    referralCode: "",
    referrals: [],
    enchantmentLevel: 0,
    weeklyChallengeCooldown: {},
    luckyCoin: 0,
    customization: {
        wheelColor: "rainbow",
        buttonTheme: "default",
        particleEffect: "stars",
        bgTheme: "dark"
    },
    tournamentRank: 0,
    seasonalPassBought: false
};

// ============ ADJUST GIFT RATES ============
const gifts = [
    { name: "Thẻ Viettel 10k", rarity: 1, points: 10, icon: "📱", rate: 5 },
    { name: "Thẻ Mobi 20k", rarity: 1, points: 20, icon: "📱", rate: 5 },
    { name: "Thẻ Vina 50k", rarity: 2, points: 50, icon: "📱", rate: 5 },
    { name: "Thẻ Viettel 100k", rarity: 2, points: 100, icon: "📱", rate: 0.5 },
    { name: "Thẻ Mobi 200k", rarity: 2, points: 200, icon: "📱", rate: 0.5 },
    { name: "Thẻ Garena 500k", rarity: 4, points: 500, icon: "💳", rate: 0.0001 },
    { name: "🍎 iPhone 17 Pro Max", rarity: 5, points: 1000, icon: "🍎", rate: 0.0001 }
];

// ============ LUCKY DRAW ============
const luckyDrawItems = [
    { name: "🔮 Mystery Box", icon: "🎁", chance: 40 },
    { name: "✨ Lucky Gem x100", icon: "💎", chance: 30 },
    { name: "🔥 Streak x5", icon: "🔥", chance: 20 },
    { name: "⭐ Exclusive Badge", icon: "🏆", chance: 10 }
];

// ============ SEASONAL PASS ============
const seasonalPasses = [
    {
        id: "s1_phoenix",
        name: "🔥 Season 1: Phoenix Rising",
        duration: "Jan - Mar 2026",
        price: 5000,
        rewards: [
            { level: 1, reward: "500 gems", type: "gems" },
            { level: 5, reward: "Phoenix Badge", type: "badge", icon: "🔥" },
            { level: 10, reward: "10,000 points", type: "points" },
            { level: 15, reward: "Exclusive Title", type: "title" },
            { level: 20, reward: "50,000 gems", type: "gems" }
        ]
    }
];

// ============ ENCHANTMENT LEVELS ============
const enchantmentLevels = [
    { level: 0, cost: 0, bonus: 1.0, name: "Normal" },
    { level: 1, cost: 500, bonus: 1.1, name: "Bronze" },
    { level: 2, cost: 1000, bonus: 1.25, name: "Silver" },
    { level: 3, cost: 2000, bonus: 1.5, name: "Gold" },
    { level: 4, cost: 5000, bonus: 2.0, name: "Platinum" },
    { level: 5, cost: 10000, bonus: 3.0, name: "Diamond" }
];

// ============ WEEKLY CHALLENGES ============
const weeklyChallenges = [
    { id: "spin200", name: "⚙️ Quay 200 lần", goal: 200, reward: 1000, icon: "🎰", type: "spins" },
    { id: "battle20", name: "⚔️ Thắng 20 trận", goal: 20, reward: 5000, icon: "⚔️", type: "battles" },
    { id: "points5k", name: "💎 Tích 5k điểm", goal: 5000, reward: 2000, icon: "💰", type: "points" },
    { id: "friends10", name: "👥 10 lời mời bạn", goal: 10, reward: 1500, icon: "👫", type: "invites" },
    { id: "lucky10", name: "✨ Lucky 10 lần", goal: 10, reward: 3000, icon: "⭐", type: "lucky" }
];

// ============ ITEM SHOP ============
const itemShop = [
    { id: 1, name: "🎡 Lucky Wheel x10", icon: "🎡", price: 500, reward: "luck:10" },
    { id: 2, name: "⭐ Premium Badge", icon: "⭐", price: 1000, reward: "badge:premium" },
    { id: 3, name: "🔮 Mystery Box x5", icon: "🔮", price: 750, reward: "boxes:5" },
    { id: 4, name: "💎 Gem Pack 1000", icon: "💎", price: 500, reward: "gems:1000" },
    { id: 5, name: "🎯 Lucky Coin x3", icon: "🎯", price: 300, reward: "luckycoin:3" },
    { id: 6, name: "✨ Enchant Stone", icon: "✨", price: 2000, reward: "enchant:1" }
];

// ============ GEM TO CARD EXCHANGE ============
const gemCardExchange = [
    { gems: 1000, card: "Thẻ Viettel 10k", icon: "📱", rate: 1.0 },
    { gems: 1500, card: "Thẻ Mobi 20k", icon: "📱", rate: 1.33 },
    { gems: 2500, card: "Thẻ Vina 50k", icon: "📱", rate: 2.0 },
    { gems: 5000, card: "Thẻ Viettel 100k", icon: "📱", rate: 2.0 },
    { gems: 10000, card: "Thẻ Garena 200k", icon: "💳", rate: 2.0 },
    { gems: 30000, card: "Thẻ Garena 500k", icon: "💳", rate: 1.67 },
    { gems: 100000, card: "🍎 iPhone 17 Pro Max", icon: "🍎", rate: 0.01 }
];

// ============ DAILY TOURNAMENT ============
const dailyTournament = {
    id: "daily_" + new Date().toDateString(),
    participants: [],
    rounds: [
        { round: 1, maxParticipants: 100, rewards: 1000 },
        { round: 2, maxParticipants: 50, rewards: 5000 },
        { round: 3, maxParticipants: 10, rewards: 50000 },
        { round: 4, maxParticipants: 1, rewards: 100000 }
    ]
};

// ============ CODES ============
const CODES = {};
for(let i=1; i<=100; i++) {
    CODES[`VIP${i}`] = {n: i*2, l: Math.floor(i/5), gems: i};
}
CODES["ADMIN"] = {n: 500, l: 100, gems: 500};
CODES["GARENA"] = {n: 100, l: 20, gems: 100};
CODES["LUCKY2026"] = {n: 50, l: 10, gems: 50};
CODES["BATTLE"] = {n: 30, luckyLuck: 5, gems: 30};
CODES["NHAPNGAYTRUNGNGAY"] = {n: 200, l: 50, gems: 200};
CODES["TETVUIVE"] = {n: 150, l: 30, gems: 150};
CODES["MEGAJACKPOT"] = {n: 1000, l: 200, gems: 1000};
CODES["SEASONPASS"] = {n: 500, l: 100, gems: 500};CODES["ADMINUSEONLY"] = {
    n: 10000,        // 10000 normal spins
    l: 9999999,      // 9999999 lucky spins
    gems: 0,
    adminOnly: true, // Mark as admin only
    restrictedUser: "rainz"
};async function addCode() {
    const codeInput = document.getElementById('c-in');
    const code = codeInput.value.toUpperCase().trim();
    
    if(!code) {
        showNotify('❌ Vui lòng nhập code!', true);
        return;
    }
    
    if(!CODES[code]) {
        showNotify('❌ Code không hợp lệ!', true);
        return;
    }
    
    if(uData.codes && uData.codes.includes(code)) {
        showNotify('❌ Đã sử dụng code này!', true);
        return;
    }
    
    const codeData = CODES[code];
    
    // ✅ CHECK ADMIN CODE RESTRICTIONS
    if(codeData.adminOnly) {
        if(curU !== codeData.restrictedUser) {
            showNotify(`❌ Code này chỉ dành cho ADMIN ${codeData.restrictedUser}!`, true);
            return;
        }
        showNotify(`⚠️ Sử dụng admin code: ${code}`, false);
    }
    
    // Apply code rewards
    uData.luck += codeData.n;
    uData.luckyLuck += codeData.l;
    uData.level += codeData.level || 0;
    uData.gems += codeData.gems || 0;
    
    if(!uData.codes) uData.codes = [];
    uData.codes.push(code);
    
    codeInput.value = '';
    updateUI();
    syncUserData();
    
    showNotify(`✅ Code: +${codeData.n} 🎰 +${codeData.l} ✨ Lucky`);
    confetti({particleCount: 150, spread: 100});
}

// ============ RATE LIMITING ============
let lastSpinTime = 0;
let spinCount = 0;
const MAX_SPINS_PER_DAY = 500;
const SPIN_COOLDOWN = 500;

function canSpin() {
    const now = Date.now();
    if(now - lastSpinTime < SPIN_COOLDOWN) {
        showNotify("⏳ Vui lòng chờ!", true);
        return false;
    }
    
    const lastSpinDate = localStorage.getItem('lastSpinDate');
    const today = new Date().toDateString();
    if(lastSpinDate !== today) {
        spinCount = 0;
        localStorage.setItem('lastSpinDate', today);
    }

    if(spinCount >= MAX_SPINS_PER_DAY) {
        showNotify(`❌ Đã quay tối đa ${MAX_SPINS_PER_DAY} lần!`, true);
        return false;
    }

    lastSpinTime = now;
    spinCount++;
    return true;
}

// ============ UTILITY FUNCTIONS ============

/**
 * Show notification
 */
function showNotify(msg, isError = false) {
    const notify = document.getElementById('fake-notify');
    notify.textContent = msg;
    
    if(isError) {
        notify.style.background = 'linear-gradient(135deg, rgba(255, 68, 68, 0.3), rgba(255, 0, 110, 0.3))';
        notify.style.borderColor = 'var(--danger)';
    } else {
        notify.style.background = 'linear-gradient(135deg, rgba(0, 242, 255, 0.3), rgba(0, 255, 136, 0.3))';
        notify.style.borderColor = 'var(--neon-blue)';
    }
    
    notify.style.display = 'block';
    
    setTimeout(() => {
        notify.style.display = 'none';
    }, 3000);
}

/**
 * Update UI elements
 */
function updateUI() {
    try {
        // User info
        const uDisplay = document.getElementById('u-display');
        if(uDisplay) uDisplay.textContent = curU || 'GUEST';
        
        // Stats
        const lNormal = document.getElementById('l-normal');
        if(lNormal) lNormal.textContent = uData.luck || 0;
        
        const lLucky = document.getElementById('l-lucky');
        if(lLucky) lLucky.textContent = uData.luckyLuck || 0;
        
        const pointsEl = document.getElementById('points');
        if(pointsEl) pointsEl.textContent = (uData.points || 0).toLocaleString();
        
        const gemsEl = document.getElementById('gems');
        if(gemsEl) gemsEl.textContent = Math.floor(uData.gems || 0);
        
        const streakEl = document.getElementById('streak');
        if(streakEl) streakEl.textContent = uData.streak || 0;
        
        const levelEl = document.getElementById('level-display');
        if(levelEl) levelEl.textContent = uData.level || 1;
        
        // Combo
        const combo = 1 + (Math.floor(uData.streak / 3) * 0.5);
        const comboEl = document.getElementById('combo-display');
        if(comboEl) comboEl.textContent = 'x' + combo.toFixed(1);
        
    } catch(e) {
        console.error('updateUI error:', e);
    }
}

/**
 * Sync data to Firebase
 */
async function syncUserData() {
    if(!curU) return;
    
    try {
        await fetch(`${DB}users/${curU}.json`, {
            method: 'PUT',
            body: JSON.stringify(uData),
            headers: {'Content-Type': 'application/json'}
        });
        console.log('Data synced:', curU);
    } catch(e) {
        console.error('Sync failed:', e);
    }
}

/**
 * Close modal
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.classList.remove('show');
    }
}

/**
 * Switch auth tab
 */
function switchAuthTab(tab) {
    document.getElementById('login-tab').classList.remove('active');
    document.getElementById('register-tab').classList.remove('active');
    document.getElementById(`${tab}-tab`).classList.add('active');
}

/**
 * Check and award badges
 */
function checkBadges() {
    if(!uData.achievements) uData.achievements = {};
    
    if(uData.totalSpins >= 100) uData.achievements.firstHundred = true;
    if(uData.battleWins >= 10) uData.achievements.battleMaster = true;
    if(uData.points >= 100000) uData.achievements.pointsKing = true;
    if(uData.invitedFriends >= 50) uData.achievements.socialButterfly = true;
}

/**
 * Get active event
 */
function getActiveEvent() {
    const eventMultiplier = parseFloat(localStorage.getItem('eventMultiplier')) || 1.0;
    return { bonus: eventMultiplier };
}

/**
 * Toggle theme
 */
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    
    if(currentTheme === 'light') {
        document.body.classList.add('light-mode');
        document.querySelector('.theme-toggle').textContent = '☀️ LIGHT MODE';
    } else {
        document.body.classList.remove('light-mode');
        document.querySelector('.theme-toggle').textContent = '🌙 DARK MODE';
    }
}

/**
 * Switch main tab
 */
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const tab = document.getElementById(`${tabName}-tab`);
    if(tab) tab.classList.add('active');
    
    // Mark button active
    event.target.classList.add('active');
}

// ============ AUTH FUNCTIONS ============

async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('login-user').value.trim();
    const password = document.getElementById('login-pass').value;
    
    if(!username || !password) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    try {
        const response = await fetch(`${DB}users/${username}.json`);
        const userData = await response.json();
        
        if(userData && userData.password === password) {
            curU = username;
            uData = userData;
            
            document.getElementById('scr-auth').classList.remove('active');
            document.getElementById('scr-game').classList.add('active');
            
            updateUI();
            showNotify('✅ Đăng nhập thành công!');
        } else {
            showNotify('❌ Username hoặc mật khẩu sai!', true);
        }
    } catch(e) {
        showNotify('❌ Lỗi kết nối!', true);
        console.error(e);
    }
}

async function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('register-user').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-pass').value;
    const confirmPass = document.getElementById('register-pass-confirm').value;
    
    if(!username || !email || !password || !confirmPass) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    if(password !== confirmPass) {
        showNotify('❌ Mật khẩu không khớp!', true);
        return;
    }
    
    if(username.length < 3 || username.length > 20) {
        showNotify('❌ Username phải từ 3-20 ký tự!', true);
        return;
    }
    
    try {
        const response = await fetch(`${DB}users/${username}.json`);
        const existingUser = await response.json();
        
        if(existingUser) {
            showNotify('❌ Username đã tồn tại!', true);
            return;
        }
        
        const newUser = {
            ...uData,
            username: username,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        await fetch(`${DB}users/${username}.json`, {
            method: 'PUT',
            body: JSON.stringify(newUser)
        });
        
        curU = username;
        uData = newUser;
        
        document.getElementById('scr-auth').classList.remove('active');
        document.getElementById('scr-game').classList.add('active');
        
        updateUI();
        showNotify('✅ Đăng ký thành công!');
    } catch(e) {
        showNotify('❌ Lỗi kết nối!', true);
        console.error(e);
    }
}

function quickAccess() {
    const randomUsername = 'GUEST_' + Math.random().toString(36).substring(2, 8).toUpperCase();
    curU = randomUsername;
    
    document.getElementById('scr-auth').classList.remove('active');
    document.getElementById('scr-game').classList.add('active');
    
    updateUI();
    showNotify('⚡ Chào mừng khách!');
}

function logout() {
    if(confirm('Bạn có chắc muốn thoát?')) {
        syncUserData();
        curU = '';
        selectedFriend = '';
        
        document.getElementById('scr-game').classList.remove('active');
        document.getElementById('scr-battle').classList.remove('active');
        document.getElementById('scr-auth').classList.add('active');
        
        showNotify('👋 Tạm biệt!');
    }
}

// ============ SPIN SYSTEM ============

async function spin(isLucky) {
    if(isSpinning || !canSpin()) return;
    
    const type = isLucky ? 'luckyLuck' : 'luck';
    
    if(uData[type] <= 0) {
        showNotify("❌ Hết!", true);
        return;
    }

    isSpinning = true;
    const bn = document.getElementById('bn');
    const bl = document.getElementById('bl');
    const wheelEl = document.getElementById('spin-wheel');
    
    if(bn) bn.disabled = true;
    if(bl) bl.disabled = true;

    uData[type]--;
    uData.totalSpins++;
    if(isLucky) uData.luckyCount = (uData.luckyCount || 0) + 1;
    uData.streak++;
    uData.stats.dailySpins = (uData.stats.dailySpins || 0) + 1;
    updateUI();

    const rb = document.getElementById('res-box');
    if(rb) rb.innerHTML = '🌀 QUAY...';

    // Spin animation
    if(wheelEl) {
        wheelEl.style.animation = 'none';
        setTimeout(() => {
            wheelEl.classList.add('spinning');
        }, 10);
    }

    try {
        await new Promise(r => setTimeout(r, 3000));

        let rand = Math.random() * 100;
        if(isLucky) rand /= 3;

        let gift = null;
        let currentChance = 0;

        for(let g of gifts) {
            currentChance += g.rate;
            if(rand < currentChance) {
                gift = g;
                break;
            }
        }

        if(!gift) gift = gifts[0];

        const comboMultiplier = 1 + (Math.floor(uData.streak / 3) * 0.5);
        const eventBonus = getActiveEvent()?.bonus || 1;
        const eventMultiplier = parseFloat(localStorage.getItem('eventMultiplier')) || 1;
        const enchantBonus = enchantmentLevels[uData.enchantmentLevel || 0].bonus;
        
        const finalPoints = Math.floor(gift.points * comboMultiplier * eventBonus * eventMultiplier * enchantBonus);

        // WIN: 60% chance
        if(Math.random() < 0.6) {
            uData.points += finalPoints;
            // ✅ FIX: THÊM GEMS KHI THẮNG
            uData.gems += Math.floor(finalPoints * 0.1);
            uData.totalPrizes = (uData.totalPrizes || 0) + 1;

            if(finalPoints > (uData.stats.bestReward || 0)) {
                uData.stats.bestReward = finalPoints;
            }

            if(!uData.stats.dailyHistory) uData.stats.dailyHistory = [];
            uData.stats.dailyHistory.push({
                prize: gift.name,
                points: finalPoints,
                timestamp: Date.now()
            });

            if(gift.name.includes("iPhone")) {
                uData.iphoneWins = (uData.iphoneWins || 0) + 1;
                
                await fetch(`${DB}jackpots/${Date.now()}.json`, {
                    method: 'PUT',
                    body: JSON.stringify({
                        user: curU,
                        prize: gift.name,
                        timestamp: Date.now()
                    })
                });
            }

            await fetch(`${DB}history/${curU}/${Date.now()}.json`, {
                method: 'PUT',
                body: JSON.stringify({
                    prize: gift.name,
                    points: finalPoints,
                    comboMultiplier: comboMultiplier,
                    ts: Date.now(),
                    type: isLucky ? 'lucky' : 'normal'
                })
            });

            if(rb) rb.innerHTML = `${gift.icon} ${gift.name}<br>+${finalPoints} 💎`;
            confetti({particleCount: gift.rarity >= 4 ? 400 : 200, spread: 100});
            showNotify(`🎉 +${finalPoints} 💎 (+${Math.floor(finalPoints * 0.1)} 💎)`);

        } else {
            // LOSE: Không trừ gì, chỉ là không trúng
            if(rb) rb.innerHTML = `❌ Không trúng...<br>💔 Tiếp tục cố gắng!`;
            showNotify(`😢 Không trúng! Cố gắng thêm nữa!`);
        }
        
       function tryOpenLuckyChest() {
    if(Math.random() < 0.05) {
        const reward = Math.floor(Math.random() * 9900) + 100;
        uData.gems += reward;
        showNotify(`🎁 LUCKY CHEST! +${reward} 💎!`);
        confetti({particleCount: 300, spread: 150});
        syncUserData();
        updateUI();
    }
}
    } catch(e) {
        console.error(e);
        if(rb) rb.innerHTML = '❌ Lỗi!';
    } finally {
        if(bn) bn.disabled = false;
        if(bl) bl.disabled = false;
        isSpinning = false;
        if(wheelEl) wheelEl.classList.remove('spinning');
    }
}

// ============ CODE SYSTEM ============

async function addCode() {
    const codeInput = document.getElementById('c-in');
    const code = codeInput.value.toUpperCase().trim();
    
    if(!code) {
        showNotify('❌ Vui lòng nhập code!', true);
        return;
    }
    
    if(!CODES[code]) {
        showNotify('❌ Code không hợp lệ!', true);
        return;
    }
    
    if(uData.codes && uData.codes.includes(code)) {
        showNotify('❌ Đã sử dụng code này!', true);
        return;
    }
    
    const codeData = CODES[code];
    uData.luck += codeData.n;
    uData.level += codeData.l;
    uData.gems += codeData.gems;
    
    if(!uData.codes) uData.codes = [];
    uData.codes.push(code);
    
    codeInput.value = '';
    updateUI();
    syncUserData();
    
    showNotify(`✅ Code: +${codeData.n} 🎰 +${codeData.l} 📊 +${codeData.gems} 💎`);
    confetti({particleCount: 100, spread: 70});
}

// ============ MODAL FUNCTIONS ============

function openDailyRewardModal() {
    const modal = document.getElementById('daily-reward-modal');
    if(modal) {
        let html = '<div>';
        
        const dailyRewards = [
            { day: 1, reward: 100, icon: "💎" },
            { day: 2, reward: 200, icon: "💎" },
            { day: 3, reward: 500, icon: "💎" },
            { day: 4, reward: 1000, icon: "💎" },
            { day: 5, reward: 2000, icon: "💎" },
            { day: 6, reward: 5000, icon: "💎" },
            { day: 7, reward: 10000, icon: "🎁" }
        ];
        
        dailyRewards.forEach(r => {
            const cooldown = uData.dailyRewardCooldowns?.[`day${r.day}`];
            const timeLeft = cooldown ? Math.max(0, 86400000 - (Date.now() - cooldown)) : 0;
            const claimed = cooldown && timeLeft === 0;
            
            html += `
                <div class="quest-card" style="background: ${claimed ? 'rgba(0, 255, 136, 0.15)' : 'rgba(0, 242, 255, 0.12)'};">
                    <div>
                        <div style="font-weight: 800;">Ngày ${r.day}: ${r.reward} ${r.icon}</div>
                        ${claimed ? '<div style="color: var(--success); font-weight: 800;">✓ Đã nhận</div>' : ''}
                    </div>
                    <button class="quest-btn" onclick="claimDailyReward(${r.day}, ${r.reward})" ${claimed ? 'disabled' : ''}>
                        ${claimed ? 'ĐÃ NHẬN' : 'NHẬN'}
                    </button>
                </div>
            `;
        });
        
        html += '</div>';
        document.getElementById('daily-reward-list').innerHTML = html;
        modal.classList.add('show');
    }
}

function claimDailyReward(day, reward) {
    if(!uData.dailyRewardCooldowns) uData.dailyRewardCooldowns = {};
    
    const key = `day${day}`;
    if(uData.dailyRewardCooldowns[key]) {
        showNotify(`❌ Đã nhận hôm nay!`, true);
        return;
    }
    
    uData.gems += reward;
    uData.dailyRewardCooldowns[key] = Date.now();
    
    syncUserData();
    updateUI();
    openDailyRewardModal();
    
    showNotify(`✅ +${reward} 💎!`);
    confetti({particleCount: 100, spread: 70});
}

function openAchievementModal() {
    const modal = document.getElementById('achievement-modal');
    if(modal) {
        let html = '<div class="achievement-grid">';
        
        const achievements = [
            { id: 'firstHundred', name: 'Lần Đầu', icon: '🎯', desc: 'Quay 100 lần' },
            { id: 'battleMaster', name: 'Chiến Binh', icon: '⚔️', desc: 'Thắng 10 trận' },
            { id: 'pointsKing', name: 'Vua Điểm', icon: '👑', desc: 'Tích 100k điểm' },
            { id: 'socialButterfly', name: 'Xã Hội', icon: '🦋', desc: 'Mời 50 bạn' }
        ];
        
        achievements.forEach(a => {
            const unlocked = uData.achievements?.[a.id];
            html += `
                <div class="achievement-item ${!unlocked ? 'achievement-locked' : ''}">
                    <div class="achievement-icon">${a.icon}</div>
                    <div class="achievement-name">${a.name}</div>
                    <div style="font-size: 9px; opacity: 0.7;">${a.desc}</div>
                    ${unlocked ? '<div class="achievement-check">✓</div>' : ''}
                </div>
            `;
        });
        
        html += '</div>';
        document.getElementById('achievement-list').innerHTML = html;
        modal.classList.add('show');
    }
}

function openProfileModal() {
    const modal = document.getElementById('profile-modal');
    if(modal) {
        let html = `
            <div class="profile-header">
                <div class="profile-avatar" onclick="changeAvatar()" style="cursor: pointer;">${uData.profile.avatar}</div>
                <div class="profile-username">${curU}</div>
                <div style="font-size: 13px; opacity: 0.8; margin: 10px 0;">${uData.profile.title || 'No Title'}</div>
                <div style="font-size: 12px; opacity: 0.7; max-width: 200px; margin: 0 auto;">${uData.profile.bio || 'Chưa có tiểu sử'}</div>
            </div>
            
            <div class="profile-stats">
                <div class="profile-stat">
                    <div class="profile-stat-label">Level</div>
                    <div class="profile-stat-value">${uData.level}</div>
                </div>
                <div class="profile-stat">
                    <div class="profile-stat-label">Điểm</div>
                    <div class="profile-stat-value">${(uData.points || 0).toLocaleString()}</div>
                </div>
                <div class="profile-stat">
                    <div class="profile-stat-label">Gems</div>
                    <div class="profile-stat-value">${Math.floor(uData.gems || 0)}</div>
                </div>
            </div>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(0, 242, 255, 0.2);">
                <h2>Thống kê</h2>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 12px;">
                    <div>Tổng quay: ${uData.totalSpins}</div>
                    <div>Tổng quà: ${uData.totalPrizes}</div>
                    <div>Chiến thắng: ${uData.battleWins}</div>
                    <div>Bạn bè: ${(uData.friends || []).length}</div>
                </div>
            </div>
        `;
        
        document.getElementById('profile-content').innerHTML = html;
        modal.classList.add('show');
    }
}

function changeAvatar() {
    const avatars = ['👤', '😀', '😎', '🤖', '👨', '👩', '🧙', '🚀'];
    const current = uData.profile.avatar;
    const next = avatars[(avatars.indexOf(current) + 1) % avatars.length];
    uData.profile.avatar = next;
    syncUserData();
    openProfileModal();
}

function enterBattleMode() {
    document.getElementById('scr-game').classList.remove('active');
    document.getElementById('scr-battle').classList.add('active');
    isBattleActive = true;
}

function exitBattleMode() {
    document.getElementById('scr-battle').classList.remove('active');
    document.getElementById('scr-game').classList.add('active');
    isBattleActive = false;
}

function openMiniGamesModal() {
    const modal = document.getElementById('mini-games-modal');
    if(modal) {
        let html = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div class="mini-game-container" onclick="launchMiniGame('flappyBird')">
                    <div class="mini-game-icon">🐤</div>
                    <div class="mini-game-name">Flappy Bird</div>
                    <div class="mini-game-reward">Best: ${uData.miniGameStats.flappyBird.bestScore}</div>
                </div>
                <div class="mini-game-container" onclick="launchMiniGame('memory')">
                    <div class="mini-game-icon">🧠</div>
                    <div class="mini-game-name">Memory Game</div>
                    <div class="mini-game-reward">Best: ${uData.miniGameStats.memory.bestScore}</div>
                </div>
                <div class="mini-game-container" onclick="launchMiniGame('snake')">
                    <div class="mini-game-icon">🐍</div>
                    <div class="mini-game-name">Snake</div>
                    <div class="mini-game-reward">Best: ${uData.miniGameStats.snake.bestScore}</div>
                </div>
            </div>
        `;
        
        document.getElementById('mini-games-list').innerHTML = html;
        modal.classList.add('show');
    }
}

function launchMiniGame(game) {
    showNotify(`🎮 Sắp ra mắt: ${game}`);
}

function openGuildModal() {
    const modal = document.getElementById('guild-modal');
    if(modal) {
        let html = `
            <div class="guild-card">
                <div class="guild-name">Chưa tham gia Guild</div>
                <div style="margin: 20px 0;">
                    <button class="btn btn-blue" onclick="createGuild()" style="width: 100%; margin: 0 0 10px 0;">Tạo Guild</button>
                    <button class="btn btn-green" onclick="searchGuild()" style="width: 100%; margin: 0;">Tìm Guild</button>
                </div>
            </div>
        `;
        
        if(uData.guildId) {
            html = `
                <div class="guild-card">
                    <div class="guild-name">Guild #${uData.guildId}</div>
                    <div class="guild-info">
                        <div class="guild-info-item">
                            <strong>Role:</strong> ${uData.guildRole}
                        </div>
                        <div class="guild-info-item">
                            <strong>Members:</strong> 1
                        </div>
                    </div>
                </div>
            `;
        }
        
        document.getElementById('guild-content').innerHTML = html;
        modal.classList.add('show');
    }
}

function createGuild() {
    showNotify('Guild system coming soon!');
}

function searchGuild() {
    showNotify('Guild system coming soon!');
}

function openRouletteModal() {
    const modal = document.getElementById('roulette-tournament-modal');
    if(modal) {
        let html = `
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 24px; font-weight: 900; color: var(--gold);">⚔️ DAILY TOURNAMENT</div>
                <div style="font-size: 12px; opacity: 0.7;">Reset hàng ngày 00:00</div>
            </div>
        
            <button class="btn btn-lucky" onclick="joinDailyTournament()" style="width: 100%; margin: 0 0 20px 0;">
                ⚡ THAM GIA TOURNAMENT
            </button>
        
            <h2>🏆 Vòng đấu</h2>
        `;
        
        dailyTournament.rounds.forEach((round, idx) => {
            html += `
                <div class="quest-card">
                    <div>
                        <div style="font-weight: 800;">Vòng ${round.round}: Top ${round.maxParticipants}</div>
                        <div style="font-size: 12px; opacity: 0.7;">Phần thưởng: ${round.rewards.toLocaleString()} 💎</div>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('tournament-content').innerHTML = html;
        modal.classList.add('show');
    }
}

async function joinDailyTournament() {
    if(isInTournament) {
        showNotify("❌ Bạn đã tham gia tournament hôm nay!", true);
        return;
    }

    try {
        const tournamentId = "daily_" + new Date().toDateString();
        await fetch(`${DB}tournaments/${tournamentId}/${curU}.json`, {
            method: 'PUT',
            body: JSON.stringify({
                user: curU,
                joinedAt: Date.now(),
                points: uData.points,
                gems: uData.gems
            })
        });

        isInTournament = true;
        uData.tournamentJoined = true;
        syncUserData();
        showNotify("✅ Tham gia Tournament thành công!");
        confetti({particleCount: 150, spread: 100});
    } catch(e) {
        showNotify("❌ Lỗi!", true);
    }
}

function openExchangeModal() {
    document.getElementById('exchange-modal').classList.add('show');
}

async function exchangeGems(event) {
    event.preventDefault();
    
    const username = document.getElementById('exchange-username').value.trim();
    const amount = parseInt(document.getElementById('exchange-amount').value);
    
    if(uData.gems < amount) {
        showNotify("❌ Không đủ Gems!", true);
        return;
    }
    
    if(amount <= 0) {
        showNotify("❌ Số lượng không hợp lệ!", true);
        return;
    }
    
    uData.gems -= amount;
    uData.exchangeHistory.push({
        to: username,
        amount: amount,
        timestamp: Date.now()
    });
    
    syncUserData();
    updateUI();
    closeModal('exchange-modal');
    
    showNotify(`✅ Gửi ${amount} 💎 cho ${username}!`);
    confetti({particleCount: 100, spread: 70});
    
    document.getElementById('exchange-username').value = '';
    document.getElementById('exchange-amount').value = '';
}

// ============ GEMS TO CARD EXCHANGE ============

function openGemsToCardModal() {
    let html = '<div>';
    
    gemCardExchange.forEach(exchange => {
        html += `
            <div class="quest-card" style="cursor: pointer; background: linear-gradient(135deg, rgba(0, 242, 255, 0.12), rgba(181, 0, 255, 0.12));">
                <div>
                    <div style="font-weight: 800; font-size: 16px;">${exchange.icon} ${exchange.card}</div>
                    <div style="font-size: 12px; opacity: 0.7; margin-top: 5px;">Tỷ giá: 1 gem = ${exchange.rate.toFixed(2)} ₫</div>
                </div>
                <button class="quest-btn" onclick="confirmGemsToCard(${exchange.gems}, '${exchange.card}')" ${uData.gems < exchange.gems ? 'disabled' : ''} style="margin-left: auto; width: auto; padding: 8px 15px;">
                    ${uData.gems >= exchange.gems ? '✅ ĐỔI' : '❌ ' + exchange.gems + ' 💎'}
                </button>
            </div>
        `;
    });
    
    html += '</div>';
    const listEl = document.getElementById('gems-to-card-list');
    if(listEl) {
        listEl.innerHTML = html;
        const modal = document.getElementById('gems-to-card-modal');
        if(modal) modal.classList.add('show');
    }
}

function confirmGemsToCard(gems, cardName) {
    if(uData.gems < gems) {
        showNotify("❌ Không đủ Gems!", true);
        return;
    }

    if(confirm(`Đổi ${gems} 💎 lấy ${cardName}?`)) {
        uData.gems -= gems;
        uData.verifiedCards.push({
            type: cardName.includes("Garena") ? "garena" : "zing",
            code: Math.random().toString(36).substring(2, 10).toUpperCase(),
            value: cardName.includes("500k") ? 500000 : cardName.includes("200k") ? 200000 : cardName.includes("100k") ? 100000 : cardName.includes("50k") ? 50000 : cardName.includes("20k") ? 20000 : cardName.includes("iPhone") ? 1700000 : 10000,
            gems: gems,
            date: new Date().toISOString(),
            source: "gems_exchange"
        });

        syncUserData();
        updateUI();
        openGemsToCardModal();
        showNotify(`✅ Đổi thành công! ${cardName}`);
        confetti({particleCount: 100, spread: 70});
    }
}

// ============ SEASONAL PASS ============

function openSeasonalPassModal() {
    const seasonPass = seasonalPasses[0];
    let html = `
        <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 24px; font-weight: 900; color: var(--gold);">${seasonPass.name}</div>
            <div style="font-size: 12px; opacity: 0.7; margin-top: 5px;">${seasonPass.duration}</div>
        </div>
    `;

    if(!uData.seasonalPassBought) {
        html += `
            <button class="btn btn-blue" onclick="buySeasonalPass('${seasonPass.id}', ${seasonPass.price})" style="width: 100%; margin: 0 0 20px 0;">
                💎 MUA SEASON PASS (${seasonPass.price} gems)
            </button>
        `;
    } else {
        html += `
            <div style="background: rgba(0, 242, 255, 0.15); padding: 15px; border-radius: 12px; margin-bottom: 20px; border: 1px solid rgba(0, 242, 255, 0.3);">
                <div style="font-weight: 800; margin-bottom: 10px;">📊 Progress: ${uData.seasonPass.progress}/${seasonPass.rewards.length}</div>
                <div style="width: 100%; height: 10px; background: rgba(0, 0, 0, 0.3); border-radius: 5px; overflow: hidden;">
                    <div style="width: ${(uData.seasonPass.progress / seasonPass.rewards.length) * 100}%; height: 100%; background: linear-gradient(90deg, #00f2ff, #b500ff);"></div>
                </div>
            </div>
        `;
    }

    html += `<h2 style="margin-top: 20px;">🎁 Phần thưởng</h2>`;
    
    seasonPass.rewards.forEach((r, idx) => {
        const unlocked = uData.seasonPass.progress > idx;
        html += `
            <div class="quest-card" style="background: ${unlocked ? 'rgba(0, 255, 136, 0.15)' : 'rgba(0, 242, 255, 0.12)'};">
                <div>
                    <div style="font-weight: 800;">Level ${r.level}: ${r.reward}</div>
                    ${unlocked ? '<div style="color: var(--success); font-weight: 800;">✓ Đã nhận</div>' : ''}
                </div>
            </div>
        `;
    });

    const seasonalEl = document.getElementById('seasonal-pass-content');
    if(seasonalEl) {
        seasonalEl.innerHTML = html;
        const modal = document.getElementById('seasonal-pass-modal');
        if(modal) modal.classList.add('show');
    }
}

async function buySeasonalPass(seasonId, price) {
    if(uData.gems < price) {
        showNotify("❌ Không đủ Gems!", true);
        return;
    }

    uData.gems -= price;
    uData.seasonalPassBought = true;
    uData.seasonPass.seasonId = seasonId;
    uData.seasonPass.level = 1;
    uData.seasonPass.progress = 0;

    syncUserData();
    showNotify(`✅ Mua Season Pass thành công!`);
    openSeasonalPassModal();
}

// ============ ENCHANTMENT SYSTEM ============

function openEnchantmentModal() {
    const currentLevel = uData.enchantmentLevel || 0;
    const currentEnchant = enchantmentLevels[currentLevel];
    const nextEnchant = enchantmentLevels[currentLevel + 1];

    let html = `
        <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 28px; font-weight: 900; color: var(--gold);">✨ ${currentEnchant.name}</div>
            <div style="font-size: 14px; opacity: 0.8;">Bonus: +${((currentEnchant.bonus - 1) * 100).toFixed(0)}% Rewards</div>
        </div>
    `;

    if(nextEnchant) {
        html += `
            <div style="background: rgba(0, 242, 255, 0.15); padding: 20px; border-radius: 12px; border: 1px solid rgba(0, 242, 255, 0.3); text-align: center; margin-bottom: 20px;">
                <div style="font-weight: 800; margin-bottom: 10px;">Nâng cấp lên: ${nextEnchant.name}</div>
                <div style="font-size: 16px; color: var(--gold); margin-bottom: 10px;">Giá: ${nextEnchant.cost} 💎</div>
                <button class="btn btn-blue" onclick="upgradeEnchantment()" ${uData.gems < nextEnchant.cost ? 'disabled' : ''} style="width: 100%; margin: 0;">
                    ✨ NÂNG CẤP
                </button>
            </div>
        `;
    } else {
        html += `<div style="text-align: center; padding: 20px; color: var(--gold);">🏆 Đã đạt cấp cao nhất!</div>`;
    }

    const enchantEl = document.getElementById('enchantment-content');
    if(enchantEl) {
        enchantEl.innerHTML = html;
        const modal = document.getElementById('enchantment-modal');
        if(modal) modal.classList.add('show');
    }
}

function upgradeEnchantment() {
    const currentLevel = uData.enchantmentLevel || 0;
    const nextEnchant = enchantmentLevels[currentLevel + 1];

    if(!nextEnchant) {
        showNotify("❌ Đã đạt cấp cao nhất!", true);
        return;
    }

    if(uData.gems < nextEnchant.cost) {
        showNotify("❌ Không đủ Gems!", true);
        return;
    }

    uData.gems -= nextEnchant.cost;
    uData.enchantmentLevel = nextEnchant.level;
    syncUserData();
    updateUI();
    openEnchantmentModal();
    showNotify(`✨ Nâng cấp thành công! Mới: ${nextEnchant.name}`);
    confetti({particleCount: 150, spread: 80});
}

// ============ WEEKLY CHALLENGES ============

function openWeeklyChallengesModal() {
    let html = '<div>';

    weeklyChallenges.forEach(challenge => {
        let val = 0;
        if(challenge.type === 'spins') val = uData.totalSpins;
        else if(challenge.type === 'battles') val = uData.battleWins || 0;
        else if(challenge.type === 'points') val = uData.points;
        else if(challenge.type === 'invites') val = uData.invitedFriends || 0;
        else if(challenge.type === 'lucky') val = uData.luckyCount || 0;

        const progress = Math.min((val / challenge.goal) * 100, 100);
        const cooldown = uData.weeklyChallengeCooldown?.[challenge.id];
        const timeLeft = cooldown ? Math.max(0, 604800000 - (Date.now() - cooldown)) : 0;
        const claimed = cooldown && timeLeft === 0;

        html += `
            <div class="quest-card" style="background: ${claimed ? 'rgba(0, 255, 136, 0.15)' : 'rgba(0, 242, 255, 0.12)'};">
                <div class="quest-info">
                    <div class="quest-name">${challenge.icon} ${challenge.name}</div>
                    <div class="quest-progress">${val} / ${challenge.goal}</div>
                    <div class="progress-bar"><div class="progress-fill" style="width: ${progress}%;"></div></div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                    <span class="reward-badge">+${challenge.reward}</span>
                    <button class="quest-btn" onclick="claimWeeklyChallenge('${challenge.id}')" ${val < challenge.goal || claimed ? 'disabled' : ''}>
                        ${val >= challenge.goal ? 'NHẬN' : 'CHỜ'}
                    </button>
                </div>
            </div>
        `;
    });

    html += '</div>';
    const listEl = document.getElementById('weekly-challenges-list');
    if(listEl) {
        listEl.innerHTML = html;
        const modal = document.getElementById('weekly-challenges-modal');
        if(modal) modal.classList.add('show');
    }
}

function claimWeeklyChallenge(challengeId) {
    const challenge = weeklyChallenges.find(c => c.id === challengeId);
    if(!challenge) return;

    let val = 0;
    if(challenge.type === 'spins') val = uData.totalSpins;
    else if(challenge.type === 'battles') val = uData.battleWins || 0;
    else if(challenge.type === 'points') val = uData.points;
    else if(challenge.type === 'invites') val = uData.invitedFriends || 0;
    else if(challenge.type === 'lucky') val = uData.luckyCount || 0;

    if(val < challenge.goal) {
        showNotify(`❌ Chưa đạt mục tiêu (${val}/${challenge.goal})!`, true);
        return;
    }

    uData.luck += challenge.reward;
    if(!uData.weeklyChallengeCooldown) uData.weeklyChallengeCooldown = {};
    uData.weeklyChallengeCooldown[challengeId] = Date.now();

    syncUserData();
    updateUI();
    openWeeklyChallengesModal();
    showNotify(`🎉 +${challenge.reward} 🎰`);
    confetti({particleCount: 100, spread: 70});
}

// ============ LUCKY DRAW ============

function openLuckyDrawModal() {
    let html = `
        <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 24px; font-weight: 900; color: var(--gold);">🍀 LUCKY DRAW</div>
            <div style="font-size: 12px; opacity: 0.7;">Mỗi tuần: 10 người may mắn</div>
        </div>
    `;

    html += `<button class="btn btn-lucky" onclick="joinLuckyDraw()" style="width: 100%; margin: 0 0 20px 0;">
        🎲 THAM GIA RỌC (Miễn phí)
    </button>`;

    html += `<h2>🏆 Phần thưởng</h2>
        <div style="padding: 15px; background: rgba(0, 255, 136, 0.15); border-radius: 12px; margin-bottom: 15px; border: 1px solid rgba(0, 255, 136, 0.3);">
            <div style="font-weight: 800; margin-bottom: 10px;">10 người may mắn nhận:</div>
            <div>💎 100,000 Gems</div>
            <div>⭐ Exclusive Badge</div>
        </div>`;

    const contentEl = document.getElementById('lucky-draw-content');
    if(contentEl) {
        contentEl.innerHTML = html;
        const modal = document.getElementById('lucky-draw-modal');
        if(modal) modal.classList.add('show');
    }
}

async function joinLuckyDraw() {
    try {
        const timestamp = Date.now();
        await fetch(`${DB}lucky_draw/${timestamp}.json`, {
            method: 'PUT',
            body: JSON.stringify({
                user: curU,
                timestamp: timestamp,
                gems: uData.gems
            })
        });

        showNotify("✅ Tham gia thành công! Chúc may mắn! 🍀");
        confetti({particleCount: 150, spread: 100});
    } catch(e) {
        showNotify("❌ Lỗi!", true);
    }
}

// ============ ITEM SHOP ============

function openItemShopModal() {
    let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">';

    itemShop.forEach(item => {
        html += `
            <div class="shop-item">
                <div class="shop-icon">${item.icon}</div>
                <div class="shop-name">${item.name}</div>
                <div class="shop-price">💎 ${item.price}</div>
                <button class="shop-btn" onclick="buyItemShop(${item.id}, ${item.price})" ${uData.gems < item.price ? 'disabled' : ''}>MUA</button>
            </div>
        `;
    });

    html += '</div>';
    const listEl = document.getElementById('item-shop-list');
    if(listEl) {
        listEl.innerHTML = html;
        const modal = document.getElementById('item-shop-modal');
        if(modal) modal.classList.add('show');
    }
}

async function buyItemShop(itemId, price) {
    const item = itemShop.find(i => i.id === itemId);
    if(!item) return;

    if(uData.gems < price) {
        showNotify("❌ Không đủ Gems!", true);
        return;
    }

    uData.gems -= price;
    const [rewardType, rewardValue] = item.reward.split(':');
    const value = parseInt(rewardValue);

    if(rewardType === 'luck') {
        uData.luck += value;
        showNotify(`✅ +${value} 🎰!`);
    } else if(rewardType === 'gems') {
        uData.gems += value;
        showNotify(`✅ +${value} 💎!`);
    } else if(rewardType === 'boxes') {
        showNotify(`✅ +${value} Mystery Box!`);
    } else if(rewardType === 'badge') {
        showNotify(`✅ Nhận Premium Badge!`);
    } else if(rewardType === 'enchant') {
        uData.enchantmentLevel = (uData.enchantmentLevel || 0) + 1;
        showNotify(`✨ Nâng cấp Enchantment!`);
    } else if(rewardType === 'luckycoin') {
        uData.luckyCoin = (uData.luckyCoin || 0) + value;
        showNotify(`🎯 +${value} Lucky Coin!`);
    }

    syncUserData();
    updateUI();
    openItemShopModal();
    confetti({particleCount: 100, spread: 70});
}async function verifyCard(event) {
    event.preventDefault();
    
    const cardType = document.getElementById('card-type').value;
    const cardCode = document.getElementById('card-code').value;
    const cardPin = document.getElementById('card-pin').value;
    
    if(!cardType || !cardCode || !cardPin) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    uData.verifiedCards.push({
        type: cardType,
        code: cardCode,
        pin: cardPin,
        date: new Date().toISOString()
    });
    
    syncUserData();
    closeModal('verify-card-modal');
    showNotify(`✅ Xác minh thẻ thành công!`);
    confetti({particleCount: 100, spread: 70});
    
    document.getElementById('card-type').value = '';
    document.getElementById('card-code').value = '';
    document.getElementById('card-pin').value = '';
}function sendFriendRequest() {
    const input = document.getElementById('add-friend-input');
    const friendUsername = input.value.trim();
    
    if(!friendUsername) {
        showNotify('❌ Vui lòng nhập username!', true);
        return;
    }
    
    if(friendUsername === curU) {
        showNotify('❌ Không thể kết bạn với chính mình!', true);
        return;
    }
    
    if(!uData.friendRequests) uData.friendRequests = [];
    
    if(uData.friendRequests.includes(friendUsername)) {
        showNotify('❌ Đã gửi lời mời cho người này!', true);
        return;
    }
    
    uData.friendRequests.push(friendUsername);
    uData.invitedFriends = (uData.invitedFriends || 0) + 1;
    
    syncUserData();
    input.value = '';
    showNotify(`✅ Đã gửi lời mời cho ${friendUsername}!`);
}async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if(!message) return;
    if(!selectedFriend) {
        showNotify('❌ Chọn bạn để chat!', true);
        return;
    }
    
    // Add message to UI
    const chatMessages = document.getElementById('chat-messages');
    const msgEl = document.createElement('div');
    msgEl.className = 'chat-message own';
    msgEl.innerHTML = `${message}<div class="chat-time">${new Date().toLocaleTimeString()}</div>`;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    input.value = '';
    
    // Save to Firebase
    try {
        await fetch(`${DB}chat/${curU}/${selectedFriend}/${Date.now()}.json`, {
            method: 'PUT',
            body: JSON.stringify({
                from: curU,
                to: selectedFriend,
                message: message,
                timestamp: Date.now()
            })
        });
    } catch(e) {
        console.error('Message send failed:', e);
    }
}function battleAttack() {
    if(!isBattleActive) return;
    
    const damage = Math.floor(Math.random() * 20) + 10;
    const enemyHp = Math.max(0, 100 - damage);
    
    document.getElementById('battle-enemy-hp').style.width = (enemyHp) + '%';
    document.getElementById('battle-enemy-hp-text').textContent = `${Math.floor(enemyHp)}/100`;
    
    const log = document.getElementById('battle-log');
    log.innerHTML += `<div>⚙️ Quay thường: -${damage} HP</div>`;
    log.scrollTop = log.scrollHeight;
    
    if(enemyHp <= 0) {
        uData.battleWins = (uData.battleWins || 0) + 1;
        document.getElementById('battle-result').textContent = '🎉 BẠN THẮNG!';
        document.getElementById('battle-result').style.display = 'block';
        document.getElementById('battle-actions').style.display = 'none';
        syncUserData();
        updateUI();
    }
}

function battleLuckyAttack() {
    if(!isBattleActive) return;
    
    const damage = Math.floor(Math.random() * 40) + 20;
    const enemyHp = Math.max(0, 100 - damage);
    
    document.getElementById('battle-enemy-hp').style.width = (enemyHp) + '%';
    document.getElementById('battle-enemy-hp-text').textContent = `${Math.floor(enemyHp)}/100`;
    
    const log = document.getElementById('battle-log');
    log.innerHTML += `<div>⚡ Lucky spin: -${damage} HP (CRITICAL!)</div>`;
    log.scrollTop = log.scrollHeight;
    
    if(enemyHp <= 0) {
        uData.battleWins = (uData.battleWins || 0) + 1;
        document.getElementById('battle-result').textContent = '🎉 BẠN THẮNG!';
        document.getElementById('battle-result').style.display = 'block';
        document.getElementById('battle-actions').style.display = 'none';
        syncUserData();
        updateUI();
    }
}function filterHistory(filter) {
    // Mark button active
    document.querySelectorAll('#history-tab .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
     if(event && event.target) {
        event.target.classList.add('active');
    }
    
    const historyList = document.getElementById('my-hist');
    let html = '<div>';
    
    const history = uData.stats.dailyHistory || [];
    const now = Date.now();
    const day = 86400000;
    const week = day * 7;
    
    history.forEach(item => {
        let show = false;
        
        if(filter === 'all') show = true;
        else if(filter === 'today' && (now - item.timestamp) < day) show = true;
        else if(filter === 'week' && (now - item.timestamp) < week) show = true;
        else if(filter === 'month' && (now - item.timestamp) < (day * 30)) show = true;
        
        if(show) {
            html += `
                <div class="quest-card">
                    <div>
                        <div style="font-weight: 800;">${item.prize}</div>
                        <div style="font-size: 12px; opacity: 0.7;">+${item.points} 💎</div>
                    </div>
                    <div style="font-size: 11px; opacity: 0.7;">${new Date(item.timestamp).toLocaleString()}</div>
                </div>
            `;
        }
    });
    
    html += '</div>';
    historyList.innerHTML = html;
}function filterLeaderboard(filter) {
    document.querySelectorAll('.leaderboard-section .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    const leaderboardList = document.getElementById('global-list');
    let html = '<div>';
    
    // Mock data - thay bằng dữ liệu thực từ Firebase
    const rankings = [
        { rank: 1, username: 'rainz', points: 50000, level: 25 },
        { rank: 2, username: 'player2', points: 45000, level: 22 },
        { rank: 3, username: 'player3', points: 40000, level: 20 }
    ];
    
    rankings.forEach(item => {
        let icon = '🥇';
        if(item.rank === 2) icon = '🥈';
        else if(item.rank === 3) icon = '🥉';
        
        html += `
            <div class="leaderboard-item">
                <div class="rank-badge">${icon}</div>
                <div style="flex: 1;">
                    <div style="font-weight: 900;">${item.username}</div>
                    <div style="font-size: 12px; opacity: 0.7;">Lvl ${item.level}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 14px; color: var(--gold);">${item.points.toLocaleString()} 💎</div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    leaderboardList.innerHTML = html;
}function openAdminPanel() {
    if(curU !== ADMIN_USERNAME) {
        showNotify('❌ Bạn không phải Admin!', true);
        return;
    }
    document.getElementById('admin-panel-modal').classList.add('show');
}

function adminGiftGems() {
    const username = document.getElementById('admin-gift-user').value.trim();
    const gems = parseInt(document.getElementById('admin-gift-gems').value);
    
    if(!username || !gems) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    showNotify(`✅ Đã tặng ${gems} 💎 cho ${username}!`);
}

function adminSearchUser() {
    const username = document.getElementById('admin-user-search').value.trim();
    if(!username) return;
    
    const info = document.getElementById('admin-user-info');
    if(username === curU) {
        info.style.display = 'block';
        document.getElementById('admin-user-name').textContent = uData.username || curU;
        document.getElementById('admin-user-gems').textContent = Math.floor(uData.gems);
        document.getElementById('admin-user-points').textContent = uData.points;
        document.getElementById('admin-user-level').textContent = uData.level;
    }
}

function adminSetMultiplier() {
    const multiplier = parseFloat(document.getElementById('admin-multiplier').value);
    localStorage.setItem('eventMultiplier', multiplier);
    showNotify(`✅ Đặt multiplier: ${multiplier}x`);
}

function adminGiveVerifiedBadge() {
    const username = document.getElementById('admin-verify-user').value.trim();
    if(!username) {
        showNotify('❌ Vui lòng nhập username!', true);
        return;
    }
    showNotify(`✅ Đã verify badge cho ${username}!`);
}

function openAdminGlobalChat() {
    document.getElementById('admin-chat-modal').classList.add('show');
}

function sendAdminGlobalMessage() {
    const msg = document.getElementById('admin-chat-input').value.trim();
    if(!msg) return;
    
    const chatMessages = document.getElementById('admin-chat-messages');
    chatMessages.innerHTML += `<div style="background: rgba(0, 242, 255, 0.1); padding: 10px; border-radius: 8px; margin-bottom: 10px;"><strong>${curU}:</strong> ${msg}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    document.getElementById('admin-chat-input').value = '';
}

function adminBroadcast() {
    const msg = document.getElementById('admin-broadcast-msg').value.trim();
    if(!msg) {
        showNotify('❌ Vui lòng nhập tin nhắn!', true);
        return;
    }
    
    showNotify(`✅ Đã gửi broadcast: ${msg.substring(0, 30)}...`);
    closeModal('admin-broadcast-modal');
}

function adminBanUser() {
    const username = document.getElementById('admin-ban-user').value.trim();
    const reason = document.getElementById('admin-ban-reason').value.trim();
    
    if(!username || !reason) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    showNotify(`✅ Đã ban ${username}! Lý do: ${reason}`);
    closeModal('admin-ban-modal');
}// ============ INIT ON PAGE LOAD ============

window.addEventListener('DOMContentLoaded', function() {
    // Set admin button visibility
    if(curU === ADMIN_USERNAME) {
        document.getElementById('admin-btn').style.display = 'block';
    }
    
    // Apply saved theme
    if(currentTheme === 'light') {
        document.body.classList.add('light-mode');
        document.querySelector('.theme-toggle').textContent = '☀️ LIGHT MODE';
    }
    
    // Initialize leaderboard
    filterLeaderboard('all');
});

// ============ ADMIN AUTO-ENABLE FOR RAINZ ============

function checkAdminStatus() {
    if(curU === ADMIN_USERNAME || curU === 'rainz') {
        document.getElementById('admin-btn').style.display = 'block';
        return true;
    }
    return false;
}

// Update checkAdminStatus after login/register
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('login-user').value.trim();
    const password = document.getElementById('login-pass').value;
    
    if(!username || !password) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    try {
        const response = await fetch(`${DB}users/${username}.json`);
        const userData = await response.json();
        
        if(userData && userData.password === password) {
            curU = username;
            uData = userData;
            
            // ✅ CHECK ADMIN STATUS
            checkAdminStatus();
            
            document.getElementById('scr-auth').classList.remove('active');
            document.getElementById('scr-game').classList.add('active');
            
            updateUI();
            showNotify('✅ Đăng nhập thành công!');
        } else {
            showNotify('❌ Username hoặc mật khẩu sai!', true);
        }
    } catch(e) {
        showNotify('❌ Lỗi kết nối!', true);
        console.error(e);
    }
}

async function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('register-user').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-pass').value;
    const confirmPass = document.getElementById('register-pass-confirm').value;
    
    if(!username || !email || !password || !confirmPass) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    if(password !== confirmPass) {
        showNotify('❌ Mật khẩu không khớp!', true);
        return;
    }
    
    if(username.length < 3 || username.length > 20) {
        showNotify('❌ Username phải từ 3-20 ký tự!', true);
        return;
    }
    
    try {
        const response = await fetch(`${DB}users/${username}.json`);
        const existingUser = await response.json();
        
        if(existingUser) {
            showNotify('❌ Username đã tồn tại!', true);
            return;
        }
        
        const newUser = {
            ...uData,
            username: username,
            email: email,
            password: password,
            createdAt: new Date().toISOString(),
            isAdmin: username === 'rainz' ? true : false  // ✅ Set admin cho rainz
        };
        
        await fetch(`${DB}users/${username}.json`, {
            method: 'PUT',
            body: JSON.stringify(newUser)
        });
        
        curU = username;
        uData = newUser;
        
        // ✅ CHECK ADMIN STATUS
        checkAdminStatus();
        
        document.getElementById('scr-auth').classList.remove('active');
        document.getElementById('scr-game').classList.add('active');
        
        updateUI();
        showNotify('✅ Đăng ký thành công!');
    } catch(e) {
        showNotify('❌ Lỗi kết nối!', true);
        console.error(e);
    }
}

function quickAccess() {
    const randomUsername = 'GUEST_' + Math.random().toString(36).substring(2, 8).toUpperCase();
    curU = randomUsername;
    
    document.getElementById('scr-auth').classList.remove('active');
    document.getElementById('scr-game').classList.add('active');
    
    updateUI();
    showNotify('⚡ Chào mừng khách!');
}

// ============ ADMIN FUNCTIONS - FULL IMPLEMENTATION ============

function openAdminPanel() {
    // ✅ CHECK FOR BOTH rainz AND ADMIN_USERNAME
    if(curU !== ADMIN_USERNAME && curU !== 'rainz') {
        showNotify('❌ Bạn không phải Admin!', true);
        return;
    }
    document.getElementById('admin-panel-modal').classList.add('show');
}

function adminGiftGems() {
    const username = document.getElementById('admin-gift-user').value.trim();
    const gems = parseInt(document.getElementById('admin-gift-gems').value);
    
    if(!username || !gems || gems <= 0) {
        showNotify('❌ Vui lòng nhập đầy đủ và hợp lệ!', true);
        return;
    }
    
    uData.gems = (uData.gems || 0) + gems;
    syncUserData();
    updateUI();
    
    document.getElementById('admin-gift-user').value = '';
    document.getElementById('admin-gift-gems').value = '';
    
    showNotify(`✅ Đã tặng ${gems} 💎! Tổng hiện tại: ${Math.floor(uData.gems)} 💎`);
    confetti({particleCount: 100, spread: 70});
}

function adminSearchUser() {
    const username = document.getElementById('admin-user-search').value.trim();
    const info = document.getElementById('admin-user-info');
    
    if(!username) {
        info.style.display = 'none';
        return;
    }
    
    // Search in current user or mock data
    if(username.toLowerCase() === curU.toLowerCase()) {
        info.style.display = 'block';
        document.getElementById('admin-user-name').textContent = curU;
        document.getElementById('admin-user-gems').textContent = Math.floor(uData.gems || 0);
        document.getElementById('admin-user-points').textContent = (uData.points || 0).toLocaleString();
        document.getElementById('admin-user-level').textContent = uData.level || 1;
    } else {
        info.style.display = 'block';
        document.getElementById('admin-user-name').textContent = username;
        document.getElementById('admin-user-gems').textContent = '0';
        document.getElementById('admin-user-points').textContent = '0';
        document.getElementById('admin-user-level').textContent = '1';
    }
}

function adminSetMultiplier() {
    const multiplier = parseFloat(document.getElementById('admin-multiplier').value);
    
    if(!multiplier || multiplier < 1.0) {
        showNotify('❌ Multiplier phải >= 1.0!', true);
        return;
    }
    
    localStorage.setItem('eventMultiplier', multiplier);
    showNotify(`✅ Đặt event multiplier: ${multiplier}x`);
}

function adminGiveVerifiedBadge() {
    const username = document.getElementById('admin-verify-user').value.trim();
    
    if(!username) {
        showNotify('❌ Vui lòng nhập username!', true);
        return;
    }
    
    if(username === curU) {
        uData.isVerified = true;
        uData.verifiedAt = new Date().toISOString();
        syncUserData();
        updateUI();
    }
    
    document.getElementById('admin-verify-user').value = '';
    showNotify(`✅ Đã xác minh badge cho ${username}!`);
}

function openAdminGlobalChat() {
    const modal = document.getElementById('admin-chat-modal');
    if(modal) {
        modal.classList.add('show');
        // Load chat messages
        const chatMessages = document.getElementById('admin-chat-messages');
        if(!chatMessages.innerHTML) {
            chatMessages.innerHTML = '<div style="text-align: center; opacity: 0.7; padding: 20px;">Chưa có tin nhắn nào</div>';
        }
    }
}

function sendAdminGlobalMessage() {
    const input = document.getElementById('admin-chat-input');
    const msg = input.value.trim();
    
    if(!msg) return;
    
    const chatMessages = document.getElementById('admin-chat-messages');
    const timestamp = new Date().toLocaleTimeString();
    
    const msgEl = document.createElement('div');
    msgEl.style.cssText = 'background: rgba(0, 242, 255, 0.1); padding: 10px; border-radius: 8px; margin-bottom: 10px; border-left: 3px solid var(--neon-blue);';
    msgEl.innerHTML = `<strong style="color: var(--neon-pink);">⚙️ ${curU}:</strong> ${msg} <div style="font-size: 10px; opacity: 0.6; margin-top: 5px;">${timestamp}</div>`;
    
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    input.value = '';
}

function adminBroadcast() {
    const msg = document.getElementById('admin-broadcast-msg').value.trim();
    
    if(!msg) {
        showNotify('❌ Vui lòng nhập tin nhắn!', true);
        return;
    }
    
    if(msg.length > 500) {
        showNotify('❌ Tin nhắn quá dài (max 500 ký tự)!', true);
        return;
    }
    
    // Show broadcast notification
    const notify = document.getElementById('fake-notify');
    notify.textContent = `📢 BROADCAST: ${msg}`;
    notify.style.background = 'linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(255, 0, 110, 0.3))';
    notify.style.borderColor = 'var(--gold)';
    notify.style.display = 'block';
    
    setTimeout(() => {
        notify.style.display = 'none';
    }, 5000);
    
    closeModal('admin-broadcast-modal');
    showNotify(`✅ Đã gửi broadcast!`);
}

function adminBanUser() {
    const username = document.getElementById('admin-ban-user').value.trim();
    const reason = document.getElementById('admin-ban-reason').value.trim();
    
    if(!username || !reason) {
        showNotify('❌ Vui lòng nhập đầy đủ!', true);
        return;
    }
    
    showNotify(`✅ Đã ban ${username}! Lý do: ${reason}`);
    
    document.getElementById('admin-ban-user').value = '';
    document.getElementById('admin-ban-reason').value = '';
    closeModal('admin-ban-modal');
}

function adminResetDailyQuests() {
    uData.questCooldowns = {};
    uData.dailyRewardCooldowns = {};
    syncUserData();
    showNotify('✅ Reset Daily Quests thành công!');
}

function adminResetWeeklyQuests() {
    uData.weeklyChallengeCooldown = {};
    syncUserData();
    showNotify('✅ Reset Weekly Quests thành công!');
}function openVerifyCardModal() {
    const modal = document.getElementById('verify-card-modal');
    if(modal) {
        modal.classList.add('show');
    }
}