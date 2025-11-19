// Authentication Module

function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
}

function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('fittrack_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('fittrack_currentUser', JSON.stringify(user));
        showToast('Login successful!', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showToast('Invalid email or password', 'error');
    }

    return false;
}

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const calorieGoal = document.getElementById('calorieGoal').value;
    const waterGoal = document.getElementById('waterGoal').value;

    if (password !== confirm) {
        showToast('Passwords do not match', 'error');
        return false;
    }

    if (password.length < 8) {
        showToast('Password must be at least 8 characters', 'error');
        return false;
    }

    const users = JSON.parse(localStorage.getItem('fittrack_users') || '[]');

    if (users.find(u => u.email === email)) {
        showToast('Email already registered', 'error');
        return false;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        goals: {
            calories: parseInt(calorieGoal),
            water: parseInt(waterGoal),
            carbs: 250,
            proteins: 150,
            fats: 65
        },
        createdAt: new Date().toISOString(),
        notificationsEnabled: false
    };

    users.push(newUser);
    localStorage.setItem('fittrack_users', JSON.stringify(users));
    localStorage.setItem('fittrack_currentUser', JSON.stringify(newUser));

    showToast('Account created successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);

    return false;
}

function logout() {
    localStorage.removeItem('fittrack_currentUser');
    window.location.href = 'index.html';
}

function getCurrentUser() {
    const user = localStorage.getItem('fittrack_currentUser');
    return user ? JSON.parse(user) : null;
}

function updateCurrentUser(updates) {
    const user = getCurrentUser();
    if (user) {
        const updatedUser = { ...user, ...updates };
        localStorage.setItem('fittrack_currentUser', JSON.stringify(updatedUser));

        // Update in users array
        const users = JSON.parse(localStorage.getItem('fittrack_users') || '[]');
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem('fittrack_users', JSON.stringify(users));
        }

        return updatedUser;
    }
    return null;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Check auth on dashboard page
if (window.location.pathname.includes('dashboard')) {
    if (!getCurrentUser()) {
        window.location.href = 'index.html';
    }
}
