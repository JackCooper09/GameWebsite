// Admin Login Logic
const ADMIN_PASSWORD = 'admin123'; // Change this to your desired password
const SESSION_KEY = 'adminSession';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

function isAdminLoggedIn() {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    
    if (!session) {
        return false;
    }

    const now = Date.now();
    
    // Check if session has expired
    if (now > session.expiresAt) {
        logout();
        return false;
    }

    return true;
}

function login(password) {
    if (password === ADMIN_PASSWORD) {
        const session = {
            loggedIn: true,
            loginTime: Date.now(),
            expiresAt: Date.now() + SESSION_DURATION
        };
        
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return true;
    }
    return false;
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
}

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    // If already logged in, redirect to admin panel
    if (isAdminLoggedIn()) {
        window.location.href = 'admin.html';
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const password = document.getElementById('adminPassword').value;

            if (login(password)) {
                // Successful login - redirect to admin panel
                window.location.href = 'admin.html';
            } else {
                // Failed login
                errorMessage.textContent = '❌ Incorrect password. Please try again.';
                errorMessage.style.display = 'block';
                document.getElementById('adminPassword').value = '';
                document.getElementById('adminPassword').focus();

                // Hide error message after 5 seconds
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                }, 5000);
            }
        });
    }
});
