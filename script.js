// 遊戲狀態
let gameState = {
    money: 1000,
    reputation: 50,
    customers: 10,
    beans: 50,
    shopLevel: 1,
    totalActions: 0,
};

// 更新顯示
function updateDisplay() {
    document.getElementById('money').textContent = '$' + gameState.money;
    document.getElementById('reputation').textContent = gameState.reputation;
    document.getElementById('customers').textContent = gameState.customers;
    document.getElementById('beans').textContent = gameState.beans;
    
    // 更新商店等級
    const maxLevel = 10;
    const progressPercent = (gameState.shopLevel / maxLevel) * 100;
    document.getElementById('shopLevel').style.width = progressPercent + '%';
    document.getElementById('levelText').textContent = '等級 ' + gameState.shopLevel;
}

// 添加事件日誌
function addEvent(message, type = '') {
    const log = document.getElementById('eventLog');
    const messageDiv = document.createElement('p');
    messageDiv.className = 'event-message ' + type;
    messageDiv.textContent = message;
    
    // 添加到日誌頂部
    log.insertBefore(messageDiv, log.firstChild);
    
    // 只保留最近10條消息
    while (log.children.length > 10) {
        log.removeChild(log.lastChild);
    }
}

// 製作咖啡
function serveCoffee() {
    if (gameState.beans < 1) {
        addEvent('❌ 沒有咖啡豆！請先購買。', 'error');
        return;
    }
    
    gameState.money += 50;
    gameState.beans -= 1;
    gameState.totalActions += 1;
    
    // 隨機事件
    const random = Math.random();
    if (random > 0.7) {
        gameState.reputation += 5;
        gameState.customers += 1;
        addEvent('⭐ 顧客非常滿意！聲譽 +5，客戶 +1', 'success');
    } else if (random > 0.4) {
        gameState.reputation += 2;
        addEvent('☕ 成功製作咖啡！聲譽 +2', 'success');
    } else {
        addEvent('☕ 製作了一杯咖啡。', 'success');
    }
    
    checkLevelUp();
    updateDisplay();
}

// 購買咖啡豆
function buyCoffeeBeans() {
    if (gameState.money < 200) {
        addEvent('❌ 金錢不足！需要 $200', 'error');
        return;
    }
    
    gameState.money -= 200;
    gameState.beans += 30;
    gameState.totalActions += 1;
    
    addEvent('📦 購買了 30 包咖啡豆。', 'success');
    updateDisplay();
}

// 升級店鋪
function improveShop() {
    if (gameState.money < 500) {
        addEvent('❌ 金錢不足！需要 $500', 'error');
        return;
    }
    
    gameState.money -= 500;
    gameState.reputation += 10;
    gameState.customers += 5;
    gameState.totalActions += 1;
    
    addEvent('🏗️ 店鋪升級！聲譽 +10，客戶 +5', 'success');
    checkLevelUp();
    updateDisplay();
}

// 廣告宣傳
function advertise() {
    if (gameState.money < 300) {
        addEvent('❌ 金錢不足！需要 $300', 'error');
        return;
    }
    
    gameState.money -= 300;
    gameState.reputation += 15;
    gameState.customers += 8;
    gameState.totalActions += 1;
    
    addEvent('📢 廣告宣傳成功！聲譽 +15，客戶 +8', 'success');
    checkLevelUp();
    updateDisplay();
}

// 檢查升級
function checkLevelUp() {
    const newLevel = Math.floor(gameState.totalActions / 10) + 1;
    if (newLevel > gameState.shopLevel && newLevel <= 10) {
        gameState.shopLevel = newLevel;
        addEvent('🎉 升級到等級 ' + newLevel + '！', 'success');
    }
}

// 重新開始
function resetGame() {
    if (confirm('確定要重新開始遊戲嗎？所有進度將丟失。')) {
        gameState = {
            money: 1000,
            reputation: 50,
            customers: 10,
            beans: 50,
            shopLevel: 1,
            totalActions: 0,
        };
        document.getElementById('eventLog').innerHTML = '<p class="event-message">遊戲重新開始！</p>';
        updateDisplay();
    }
}

// 初始化遊戲
window.addEventListener('load', function() {
    updateDisplay();
    addEvent('遊戲開始！開始製作咖啡吧！', 'success');
});
