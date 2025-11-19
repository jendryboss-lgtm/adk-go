// Macronutrient Tracking Module

function updateMacroDisplay() {
    const user = getCurrentUser();
    if (!user) return;

    const meals = getMealsData();
    const totals = {
        carbs: meals.reduce((sum, m) => sum + m.carbs, 0),
        proteins: meals.reduce((sum, m) => sum + m.proteins, 0),
        fats: meals.reduce((sum, m) => sum + m.fats, 0)
    };

    // Update values
    const carbsValue = document.getElementById('carbsValue');
    const proteinsValue = document.getElementById('proteinsValue');
    const fatsValue = document.getElementById('fatsValue');

    if (carbsValue) carbsValue.textContent = totals.carbs;
    if (proteinsValue) proteinsValue.textContent = totals.proteins;
    if (fatsValue) fatsValue.textContent = totals.fats;

    // Update goals display
    const carbsGoal = document.getElementById('carbsGoal');
    const proteinsGoal = document.getElementById('proteinsGoal');
    const fatsGoal = document.getElementById('fatsGoal');

    if (carbsGoal) carbsGoal.textContent = user.goals.carbs;
    if (proteinsGoal) proteinsGoal.textContent = user.goals.proteins;
    if (fatsGoal) fatsGoal.textContent = user.goals.fats;

    // Update progress bars
    const carbsProgress = document.getElementById('carbsProgress');
    const proteinsProgress = document.getElementById('proteinsProgress');
    const fatsProgress = document.getElementById('fatsProgress');

    if (carbsProgress) {
        carbsProgress.style.width = `${Math.min((totals.carbs / user.goals.carbs) * 100, 100)}%`;
    }
    if (proteinsProgress) {
        proteinsProgress.style.width = `${Math.min((totals.proteins / user.goals.proteins) * 100, 100)}%`;
    }
    if (fatsProgress) {
        fatsProgress.style.width = `${Math.min((totals.fats / user.goals.fats) * 100, 100)}%`;
    }

    // Update charts
    updateMacroChart(totals);
    updateMacroDistChart(totals);
}

let macroChart = null;
let macroDistChart = null;

function updateMacroChart(totals) {
    const ctx = document.getElementById('macroChart');
    if (!ctx) return;

    const data = [totals.carbs, totals.proteins, totals.fats];
    const total = data.reduce((a, b) => a + b, 0) || 1;

    if (macroChart) {
        macroChart.data.datasets[0].data = data;
        macroChart.update();
        return;
    }

    macroChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Carbs', 'Proteins', 'Fats'],
            datasets: [{
                data: data,
                backgroundColor: ['#FF9800', '#4CAF50', '#2196F3'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            cutout: '70%'
        }
    });
}

function updateMacroDistChart(totals) {
    const ctx = document.getElementById('macroDistChart');
    if (!ctx) return;

    const user = getCurrentUser();
    if (!user) return;

    if (macroDistChart) {
        macroDistChart.data.datasets[0].data = [totals.carbs, totals.proteins, totals.fats];
        macroDistChart.data.datasets[1].data = [user.goals.carbs, user.goals.proteins, user.goals.fats];
        macroDistChart.update();
        return;
    }

    macroDistChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Carbs', 'Proteins', 'Fats'],
            datasets: [
                {
                    label: 'Current',
                    data: [totals.carbs, totals.proteins, totals.fats],
                    backgroundColor: ['#FF9800', '#4CAF50', '#2196F3']
                },
                {
                    label: 'Goal',
                    data: [user.goals.carbs, user.goals.proteins, user.goals.fats],
                    backgroundColor: ['rgba(255, 152, 0, 0.3)', 'rgba(76, 175, 80, 0.3)', 'rgba(33, 150, 243, 0.3)'],
                    borderColor: ['#FF9800', '#4CAF50', '#2196F3'],
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}
