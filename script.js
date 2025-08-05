// Tab Switching
const userTab = document.getElementById('user-tab');
const adminTab = document.getElementById('admin-tab');
const formSlider = document.getElementById('form-slider');

userTab.addEventListener('click', () => {
    formSlider.style.transform = 'translateX(0)';
    userTab.classList.add('active');
    adminTab.classList.remove('active');
});

adminTab.addEventListener('click', () => {
    formSlider.style.transform = 'translateX(-50%)';
    adminTab.classList.add('active');
    userTab.classList.remove('active');
});

// Form Validation
function validateForm(email, password, emailError, passwordError, isAdmin = false) {
    let valid = true;

    // Email Validation
    const userEmailRegex = /^po[a-zA-Z0-9._%+-]*@gmail\.com$/; // User email: Starts with "po"
    const adminEmailRegex = /^ad[a-zA-Z0-9._%+-]*@gmail\.com$/; // Admin email: Starts with "ad"

    if (isAdmin ? !adminEmailRegex.test(email.value) : !userEmailRegex.test(email.value)) {
        emailError.style.display = 'block';
        emailError.textContent = isAdmin
            ? 'Invalid email. Admin email must start with "ad" and end with "@gmail.com".'
            : 'Invalid email. User email must start with "po" and end with "@gmail.com".';
        valid = false;
    } else {
        emailError.style.display = 'none';
    }

    // Password Validation
    if (password.value.length < 6) {
        passwordError.style.display = 'block';
        passwordError.textContent = 'Password must be at least 6 characters long.';
        valid = false;
    } else {
        passwordError.style.display = 'none';
    }

    return valid;
}

// User Login
const userLoginForm = document.getElementById('user-login');
userLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('user-email');
    const password = document.getElementById('user-password');
    const emailError = document.getElementById('user-email-error');
    const passwordError = document.getElementById('user-password-error');

    if (validateForm(email, password, emailError, passwordError, false)) {
        alert('User logged in successfully!');
        window.location.href = 'homepage.html'; // Redirect to user homepage
    }
});

// Admin Login
const adminLoginForm = document.getElementById('admin-login');
adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-email');
    const password = document.getElementById('admin-password');
    const emailError = document.getElementById('admin-email-error');
    const passwordError = document.getElementById('admin-password-error');

    if (validateForm(email, password, emailError, passwordError, true)) {
        alert('Admin logged in successfully!');
        window.location.href = 'admin_dashboard.html'; // Redirect to admin dashboard
    }
});
