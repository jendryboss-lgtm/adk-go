// Water Tracking Module

function addWater(amount) {
    const user = getCurrentUser();
    if (!user) return;

    const today = new Date().toDateString();
    const key = `fittrack_water_${user.id}_${today}`;

    let waterData = JSON.parse(localStorage.getItem(key) || '{"total": 0, "log": []}');

    waterData.total += amount;
    waterData.log.push({
        amount,
        time: new Date().toLocaleTimeString()
    });

    localStorage.setItem(key, JSON.stringify(waterData));

    updateWaterDisplay();
    checkGoalProgress();
    showToast(`Added ${amount}ml of water`, 'success');
}

function resetWater() {
    const user = getCurrentUser();
    if (!user) return;

    const today = new Date().toDateString();
    const key = `fittrack_water_${user.id}_${today}`;

    localStorage.setItem(key, JSON.stringify({ total: 0, log: [] }));

    updateWaterDisplay();
    showToast('Water intake reset', 'info');
}

function getWaterData() {
    const user = getCurrentUser();
    if (!user) return { total: 0, log: [] };

    const today = new Date().toDateString();
    const key = `fittrack_water_${user.id}_${today}`;

    return JSON.parse(localStorage.getItem(key) || '{"total": 0, "log": []}');
}

function updateWaterDisplay() {
    const user = getCurrentUser();
    if (!user) return;

    const waterData = getWaterData();
    const goal = user.goals.water;
    const percentage = Math.min((waterData.total / goal) * 100, 100);

    // Dashboard summary
    const waterValue = document.getElementById('waterValue');
    const waterGoalDisplay = document.getElementById('waterGoalDisplay');
    const waterProgress = document.getElementById('waterProgress');

    if (waterValue) waterValue.textContent = waterData.total;
    if (waterGoalDisplay) waterGoalDisplay.textContent = goal;
    if (waterProgress) waterProgress.style.width = `${percentage}%`;

    // Water section
    const currentWater = document.getElementById('currentWater');
    const targetWater = document.getElementById('targetWater');
    const waterLevel = document.getElementById('waterLevel');
    const waterLog = document.getElementById('waterLog');

    if (currentWater) currentWater.textContent = waterData.total;
    if (targetWater) targetWater.textContent = goal;
    if (waterLevel) waterLevel.style.height = `${percentage}%`;

    if (waterLog) {
        waterLog.innerHTML = waterData.log.map(entry =>
            `<li>${entry.time} - ${entry.amount}ml</li>`
        ).reverse().join('');
    }
}

function getWeeklyWaterData() {
    const user = getCurrentUser();
    if (!user) return [];

    const data = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        const key = `fittrack_water_${user.id}_${dateStr}`;
        const dayData = JSON.parse(localStorage.getItem(key) || '{"total": 0}');
        data.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short' }),
            value: dayData.total
        });
    }
    return data;
}
