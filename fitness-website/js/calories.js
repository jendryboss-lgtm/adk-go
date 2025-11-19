// Calorie Tracking Module

let selectedFood = null;
let searchTimeout = null;

function searchFood(query) {
    clearTimeout(searchTimeout);

    if (query.length < 2) {
        document.getElementById('searchResults').classList.add('hidden');
        return;
    }

    searchTimeout = setTimeout(() => {
        const results = foodDatabase.filter(food =>
            food.name.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 10);

        displaySearchResults(results);
    }, 300); // Debounce
}

function displaySearchResults(results) {
    const container = document.getElementById('searchResults');

    if (results.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.innerHTML = results.map(food => `
        <div class="search-item" onclick="selectFood(${food.id})">
            <strong>${food.name}</strong>
            <span>${food.calories} cal</span>
        </div>
    `).join('');

    container.classList.remove('hidden');
}

function selectFood(foodId) {
    selectedFood = foodDatabase.find(f => f.id === foodId);
    if (!selectedFood) return;

    document.getElementById('modalFoodName').textContent = selectedFood.name;
    document.getElementById('modalCalories').textContent = selectedFood.calories;
    document.getElementById('modalCarbs').textContent = selectedFood.carbs;
    document.getElementById('modalProteins').textContent = selectedFood.proteins;
    document.getElementById('modalFats').textContent = selectedFood.fats;
    document.getElementById('servingSize').value = 1;

    document.getElementById('foodModal').classList.remove('hidden');
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('foodSearch').value = '';
}

function closeModal() {
    document.getElementById('foodModal').classList.add('hidden');
    selectedFood = null;
}

function confirmAddFood() {
    if (!selectedFood) return;

    const servings = parseFloat(document.getElementById('servingSize').value);
    const mealType = document.getElementById('mealType').value;

    const foodEntry = {
        id: Date.now(),
        foodId: selectedFood.id,
        name: selectedFood.name,
        calories: Math.round(selectedFood.calories * servings),
        carbs: Math.round(selectedFood.carbs * servings),
        proteins: Math.round(selectedFood.proteins * servings),
        fats: Math.round(selectedFood.fats * servings),
        servings,
        mealType,
        time: new Date().toLocaleTimeString()
    };

    addFoodToLog(foodEntry);
    closeModal();
    showToast(`Added ${selectedFood.name} to ${mealType}`, 'success');
}

function addFoodToLog(foodEntry) {
    const user = getCurrentUser();
    if (!user) return;

    const today = new Date().toDateString();
    const key = `fittrack_meals_${user.id}_${today}`;

    let meals = JSON.parse(localStorage.getItem(key) || '[]');
    meals.push(foodEntry);
    localStorage.setItem(key, JSON.stringify(meals));

    updateCalorieDisplay();
    updateMacroDisplay();
    checkGoalProgress();
}

function deleteFoodEntry(entryId) {
    const user = getCurrentUser();
    if (!user) return;

    const today = new Date().toDateString();
    const key = `fittrack_meals_${user.id}_${today}`;

    let meals = JSON.parse(localStorage.getItem(key) || '[]');
    meals = meals.filter(m => m.id !== entryId);
    localStorage.setItem(key, JSON.stringify(meals));

    updateCalorieDisplay();
    updateMacroDisplay();
    showToast('Food entry deleted', 'info');
}

function getMealsData() {
    const user = getCurrentUser();
    if (!user) return [];

    const today = new Date().toDateString();
    const key = `fittrack_meals_${user.id}_${today}`;

    return JSON.parse(localStorage.getItem(key) || '[]');
}

function updateCalorieDisplay() {
    const user = getCurrentUser();
    if (!user) return;

    const meals = getMealsData();
    const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
    const goal = user.goals.calories;
    const percentage = Math.min((totalCalories / goal) * 100, 100);

    // Dashboard
    const calorieValue = document.getElementById('calorieValue');
    const calorieGoalDisplay = document.getElementById('calorieGoalDisplay');
    const calorieProgress = document.getElementById('calorieProgress');

    if (calorieValue) calorieValue.textContent = totalCalories;
    if (calorieGoalDisplay) calorieGoalDisplay.textContent = goal;
    if (calorieProgress) calorieProgress.style.width = `${percentage}%`;

    // Meal log
    updateMealLog(meals);
}

function updateMealLog(meals) {
    const mealLog = document.getElementById('mealLog');
    if (!mealLog) return;

    const categories = {
        breakfast: [],
        lunch: [],
        dinner: [],
        snacks: []
    };

    meals.forEach(meal => {
        categories[meal.mealType].push(meal);
    });

    let html = '';
    for (const [category, items] of Object.entries(categories)) {
        if (items.length > 0) {
            html += `
                <div class="meal-category">
                    <h4>${category.charAt(0).toUpperCase() + category.slice(1)}</h4>
                    ${items.map(item => `
                        <div class="meal-item">
                            <div class="meal-item-info">
                                <strong>${item.name}</strong>
                                <small>${item.servings} serving(s)</small>
                            </div>
                            <span class="meal-item-calories">${item.calories} cal</span>
                            <button class="meal-item-delete" onclick="deleteFoodEntry(${item.id})">×</button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }

    mealLog.innerHTML = html || '<p>No meals logged today. Start adding food!</p>';
}

function getTodayData() {
    const meals = getMealsData();
    const waterData = getWaterData();

    return {
        calories: meals.reduce((sum, m) => sum + m.calories, 0),
        carbs: meals.reduce((sum, m) => sum + m.carbs, 0),
        proteins: meals.reduce((sum, m) => sum + m.proteins, 0),
        fats: meals.reduce((sum, m) => sum + m.fats, 0),
        water: waterData.total
    };
}

function getWeeklyCalorieData() {
    const user = getCurrentUser();
    if (!user) return [];

    const data = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        const key = `fittrack_meals_${user.id}_${dateStr}`;
        const meals = JSON.parse(localStorage.getItem(key) || '[]');
        const total = meals.reduce((sum, m) => sum + m.calories, 0);
        data.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short' }),
            value: total
        });
    }
    return data;
}
