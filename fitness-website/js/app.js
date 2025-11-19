// Main Application Module

let weeklyChart = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    initializeDashboard();
    setupNavigation();
    loadUserProfile();
    loadCommunityFeed();

    // Check for notification permission
    if (user.notificationsEnabled) {
        requestNotificationPermission();
        startNotificationSchedule();
    }
});

function initializeDashboard() {
    updateCalorieDisplay();
    updateWaterDisplay();
    updateMacroDisplay();
    createWeeklyChart();
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.add('hidden');
            });

            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            }

            // Update active nav
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Close mobile nav
            document.getElementById('navMenu').classList.remove('active');
        });
    });
}

function toggleNav() {
    document.getElementById('navMenu').classList.toggle('active');
}

function createWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;

    const calorieData = getWeeklyCalorieData();
    const waterData = getWeeklyWaterData();

    if (weeklyChart) {
        weeklyChart.destroy();
    }

    weeklyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: calorieData.map(d => d.date),
            datasets: [
                {
                    label: 'Calories',
                    data: calorieData.map(d => d.value),
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.3,
                    fill: true,
                    yAxisID: 'y'
                },
                {
                    label: 'Water (ml)',
                    data: waterData.map(d => d.value),
                    borderColor: '#03A9F4',
                    backgroundColor: 'rgba(3, 169, 244, 0.1)',
                    tension: 0.3,
                    fill: true,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Calories'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Water (ml)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

function loadUserProfile() {
    const user = getCurrentUser();
    if (!user) return;

    // Profile section
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const userAvatar = document.getElementById('userAvatar');

    if (userName) userName.textContent = user.name;
    if (userEmail) userEmail.textContent = user.email;
    if (userAvatar) userAvatar.textContent = user.name.charAt(0).toUpperCase();

    // Stats
    const createdDate = new Date(user.createdAt);
    const today = new Date();
    const daysActive = Math.ceil((today - createdDate) / (1000 * 60 * 60 * 24));

    const daysActiveEl = document.getElementById('daysActive');
    if (daysActiveEl) daysActiveEl.textContent = daysActive;

    // Load goals reached count
    const goalsReached = calculateGoalsReached();
    const goalsReachedEl = document.getElementById('goalsReached');
    if (goalsReachedEl) goalsReachedEl.textContent = goalsReached;

    // Settings form
    const settingCalories = document.getElementById('settingCalories');
    const settingWater = document.getElementById('settingWater');
    const settingCarbs = document.getElementById('settingCarbs');
    const settingProteins = document.getElementById('settingProteins');
    const settingFats = document.getElementById('settingFats');
    const enableNotifications = document.getElementById('enableNotifications');

    if (settingCalories) settingCalories.value = user.goals.calories;
    if (settingWater) settingWater.value = user.goals.water;
    if (settingCarbs) settingCarbs.value = user.goals.carbs;
    if (settingProteins) settingProteins.value = user.goals.proteins;
    if (settingFats) settingFats.value = user.goals.fats;
    if (enableNotifications) enableNotifications.checked = user.notificationsEnabled;
}

function calculateGoalsReached() {
    const user = getCurrentUser();
    if (!user) return 0;

    let count = 0;
    for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();

        const mealsKey = `fittrack_meals_${user.id}_${dateStr}`;
        const waterKey = `fittrack_water_${user.id}_${dateStr}`;

        const meals = JSON.parse(localStorage.getItem(mealsKey) || '[]');
        const waterData = JSON.parse(localStorage.getItem(waterKey) || '{"total": 0}');

        const calories = meals.reduce((sum, m) => sum + m.calories, 0);

        if (calories >= user.goals.calories) count++;
        if (waterData.total >= user.goals.water) count++;
    }

    return count;
}

function saveSettings(event) {
    event.preventDefault();

    const user = getCurrentUser();
    if (!user) return false;

    const goals = {
        calories: parseInt(document.getElementById('settingCalories').value),
        water: parseInt(document.getElementById('settingWater').value),
        carbs: parseInt(document.getElementById('settingCarbs').value),
        proteins: parseInt(document.getElementById('settingProteins').value),
        fats: parseInt(document.getElementById('settingFats').value)
    };

    const notificationsEnabled = document.getElementById('enableNotifications').checked;

    updateCurrentUser({
        goals,
        notificationsEnabled
    });

    // Update displays
    updateCalorieDisplay();
    updateWaterDisplay();
    updateMacroDisplay();

    showToast('Settings saved successfully!', 'success');
    return false;
}

// Community Features
function createPost() {
    const content = document.getElementById('postContent').value.trim();
    if (!content) {
        showToast('Please write something to post', 'error');
        return;
    }

    const user = getCurrentUser();
    if (!user) return;

    const posts = JSON.parse(localStorage.getItem('fittrack_posts') || '[]');

    const newPost = {
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        content,
        timestamp: new Date().toISOString()
    };

    posts.unshift(newPost);
    localStorage.setItem('fittrack_posts', JSON.stringify(posts));

    document.getElementById('postContent').value = '';
    loadCommunityFeed();
    showToast('Post shared with community!', 'success');
}

function loadCommunityFeed() {
    const feedContainer = document.getElementById('communityFeed');
    if (!feedContainer) return;

    const posts = JSON.parse(localStorage.getItem('fittrack_posts') || '[]');

    if (posts.length === 0) {
        feedContainer.innerHTML = '<p>No posts yet. Be the first to share!</p>';
        return;
    }

    feedContainer.innerHTML = posts.slice(0, 20).map(post => {
        const date = new Date(post.timestamp);
        const timeAgo = getTimeAgo(date);

        return `
            <div class="post">
                <div class="post-header">
                    <div class="post-avatar">${post.userName.charAt(0).toUpperCase()}</div>
                    <div>
                        <span class="post-author">${post.userName}</span>
                        <span class="post-time">${timeAgo}</span>
                    </div>
                </div>
                <div class="post-content">${escapeHtml(post.content)}</div>
            </div>
        `;
    }).join('');
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('foodModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
