// Notifications Module

let notificationPermission = false;

async function requestNotificationPermission() {
    if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        notificationPermission = permission === 'granted';
        return notificationPermission;
    }
    return false;
}

function sendNotification(title, body, icon = null) {
    if (notificationPermission && 'Notification' in window) {
        new Notification(title, { body, icon });
    } else {
        showToast(body, 'info');
    }
}

function toggleNotifications() {
    const checkbox = document.getElementById('enableNotifications');
    if (checkbox.checked) {
        requestNotificationPermission().then(granted => {
            if (granted) {
                startNotificationSchedule();
                showToast('Notifications enabled!', 'success');
            } else {
                checkbox.checked = false;
                showToast('Notification permission denied', 'error');
            }
        });
    } else {
        stopNotificationSchedule();
        showToast('Notifications disabled', 'info');
    }
}

let notificationIntervals = [];

function startNotificationSchedule() {
    // Water reminder every 2 hours
    const waterReminder = setInterval(() => {
        const user = getCurrentUser();
        if (user && user.notificationsEnabled) {
            const todayData = getTodayData();
            if (todayData.water < user.goals.water) {
                sendNotification('Hydration Reminder', 'Time to drink some water! Stay hydrated.');
            }
        }
    }, 2 * 60 * 60 * 1000); // 2 hours

    // Meal logging reminder at meal times
    const mealTimes = [8, 12, 18]; // 8 AM, 12 PM, 6 PM
    const now = new Date();

    mealTimes.forEach(hour => {
        const mealTime = new Date(now);
        mealTime.setHours(hour, 0, 0, 0);

        if (mealTime > now) {
            const delay = mealTime - now;
            setTimeout(() => {
                const user = getCurrentUser();
                if (user && user.notificationsEnabled) {
                    sendNotification('Meal Time', 'Don\'t forget to log your meal!');
                }
            }, delay);
        }
    });

    notificationIntervals.push(waterReminder);
}

function stopNotificationSchedule() {
    notificationIntervals.forEach(interval => clearInterval(interval));
    notificationIntervals = [];
}

// Check goals and notify
function checkGoalProgress() {
    const user = getCurrentUser();
    if (!user || !user.notificationsEnabled) return;

    const todayData = getTodayData();

    // Check if goals reached
    if (todayData.calories >= user.goals.calories && !todayData.calorieGoalNotified) {
        sendNotification('Goal Reached!', 'You\'ve reached your calorie goal for today!');
        markGoalNotified('calories');
    }

    if (todayData.water >= user.goals.water && !todayData.waterGoalNotified) {
        sendNotification('Goal Reached!', 'You\'ve reached your water intake goal for today!');
        markGoalNotified('water');
    }
}

function markGoalNotified(goal) {
    const today = new Date().toDateString();
    const key = `fittrack_notified_${today}`;
    const notified = JSON.parse(localStorage.getItem(key) || '{}');
    notified[goal] = true;
    localStorage.setItem(key, JSON.stringify(notified));
}
