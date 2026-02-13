/* ===== AUTH FUNCTIONALITY ===== */

// DOM Elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotForm = document.getElementById('forgotForm');

const loginCard = document.getElementById('loginCard');
const registerCard = document.getElementById('registerCard');
const forgotCard = document.getElementById('forgotCard');

const createAccountBtn = document.getElementById('createAccountBtn');
const backToLoginBtn = document.getElementById('backToLoginBtn');
const backToLoginBtn2 = document.getElementById('backToLoginBtn2');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const togglePasswordBtn = document.getElementById('togglePassword');

const errorMessage = document.getElementById('errorMessage');
const registerError = document.getElementById('registerError');
const forgotMessage = document.getElementById('forgotMessage');
const forgotPasswordSection = document.getElementById('forgotPasswordSection');

const inputPassword = document.getElementById('password');

// ===== SHOW/HIDE FORMS =====
createAccountBtn.addEventListener('click', () => {
    loginCard.style.display = 'none';
    registerCard.style.display = 'block';
});

backToLoginBtn.addEventListener('click', () => {
    registerCard.style.display = 'none';
    loginCard.style.display = 'block';
    loginForm.reset();
    errorMessage.style.display = 'none';
    forgotPasswordSection.style.display = 'none';
});

backToLoginBtn2.addEventListener('click', () => {
    forgotCard.style.display = 'none';
    loginCard.style.display = 'block';
    forgotForm.reset();
    forgotMessage.style.display = 'none';
});

forgotPasswordBtn.addEventListener('click', () => {
    loginCard.style.display = 'none';
    forgotCard.style.display = 'block';
});

// ===== TOGGLE PASSWORD VISIBILITY =====
togglePasswordBtn.addEventListener('click', () => {
    const type = inputPassword.getAttribute('type') === 'password' ? 'text' : 'password';
    inputPassword.setAttribute('type', type);
    togglePasswordBtn.innerHTML = type === 'password' ? '<span class="eye-icon">👁️</span>' : '<span class="eye-icon">🙈</span>';
});

// ===== LOGIN FORM SUBMISSION =====
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailOrUsername = document.getElementById('emailOrUsername').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Validation
    if (!emailOrUsername || !password) {
        let details = '';
        if (!emailOrUsername) details += '<p>❌ Email or Username is empty</p>';
        if (!password) details += '<p>❌ Password is empty</p>';
        showErrorModal('Missing Information', 'Please fill in all required fields:', details);
        return;
    }
    
    // Admin credentials
    const adminEmail = 'MHCS_Alumni';
    const adminPassword = 'MHCS0010010';
    
    // Simulate login check (in real app, validate with backend)
    if (emailOrUsername === adminEmail && password === adminPassword) {
        // Login successful - redirect to admin dashboard
        showSuccessModal('Login Successful! Redirecting...');
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
    } else {
        // Login failed - identify which field is wrong
        let details = '';
        if (emailOrUsername !== adminEmail) {
            details += '<p>❌ Invalid Email/Username</p>';
        }
        if (password !== adminPassword) {
            details += '<p>❌ Invalid Password</p>';
        }
        showErrorModal('Login Failed', 'The credentials you entered are incorrect:', details);
    }
});

// ===== REGISTER FORM SUBMISSION =====
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const regEmail = document.getElementById('regEmail').value.trim();
    const batch = document.getElementById('batch').value;
    const regPassword = document.getElementById('regPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    
    // Validation
    if (!firstName || !lastName || !regEmail || !batch || !regPassword || !confirmPassword) {
        showRegisterError('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(regEmail)) {
        showRegisterError('Please enter a valid email address');
        return;
    }
    
    if (regPassword.length < 6) {
        showRegisterError('Password must be at least 6 characters long');
        return;
    }
    
    if (regPassword !== confirmPassword) {
        showRegisterError('Passwords do not match');
        return;
    }
    
    // Registration successful
    showRegisterSuccess('Account created successfully! Redirecting to login...');
    setTimeout(() => {
        registerCard.style.display = 'none';
        loginCard.style.display = 'block';
        registerForm.reset();
        registerError.style.display = 'none';
    }, 1500);
});

// ===== FORGOT PASSWORD FORM SUBMISSION =====
forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const resetEmail = document.getElementById('resetEmail').value.trim();
    
    if (!resetEmail) {
        showForgotError('Please enter your email address');
        return;
    }
    
    if (!isValidEmail(resetEmail)) {
        showForgotError('Please enter a valid email address');
        return;
    }
    
    // Simulate sending reset link
    showForgotSuccess('Reset link has been sent to your email. Check your inbox!');
    setTimeout(() => {
        forgotForm.reset();
        forgotCard.style.display = 'none';
        loginCard.style.display = 'block';
        forgotMessage.style.display = 'none';
    }, 2000);
});

// ===== ERROR/SUCCESS MESSAGES =====
function showLoginError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.style.background = '#ffe5e5';
    errorMessage.style.color = '#e74c3c';
}

function showLoginSuccess(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.style.background = '#e5f5e5';
    errorMessage.style.color = '#27ae60';
}

function hideForgotPassword() {
    forgotPasswordSection.style.display = 'none';
}

function showForgotPassword() {
    forgotPasswordSection.style.display = 'block';
}

function showRegisterError(message) {
    registerError.textContent = message;
    registerError.style.display = 'block';
}

function showRegisterSuccess(message) {
    registerError.textContent = message;
    registerError.style.display = 'block';
    registerError.style.background = '#e5f5e5';
    registerError.style.color = '#27ae60';
}

function showForgotError(message) {
    forgotMessage.textContent = message;
    forgotMessage.style.display = 'block';
    forgotMessage.style.background = '#ffe5e5';
    forgotMessage.style.color = '#e74c3c';
}

function showForgotSuccess(message) {
    forgotMessage.textContent = message;
    forgotMessage.style.display = 'block';
    forgotMessage.style.background = '#e5f5e5';
    forgotMessage.style.color = '#27ae60';
}

// ===== ERROR MODAL FUNCTIONS =====
function showErrorModal(title, message, details = '') {
    const modal = document.getElementById('errorModal');
    const titleEl = document.getElementById('errorModalTitle');
    const messageEl = document.getElementById('errorModalMessage');
    const detailsEl = document.getElementById('errorDetails');
    const forgotLink = document.getElementById('forgotLinkBtn');
    
    titleEl.textContent = '⚠️ ' + title;
    titleEl.style.color = '#ff3b30';
    messageEl.textContent = message;
    detailsEl.innerHTML = details;
    forgotLink.style.display = 'block';
    
    modal.style.display = 'flex';
    modal.style.animation = 'fadeIn 0.3s ease-out';
}

function showSuccessModal(message) {
    const modal = document.getElementById('errorModal');
    const titleEl = document.getElementById('errorModalTitle');
    const messageEl = document.getElementById('errorModalMessage');
    const detailsEl = document.getElementById('errorDetails');
    const forgotLink = document.getElementById('forgotLinkBtn');
    
    titleEl.textContent = '✅ Success';
    titleEl.style.color = '#00a84f';
    messageEl.textContent = message;
    detailsEl.innerHTML = '';
    forgotLink.style.display = 'none';
    
    modal.style.display = 'flex';
}

function closeErrorModal() {
    const modal = document.getElementById('errorModal');
    const titleEl = document.getElementById('errorModalTitle');
    
    modal.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => {
        modal.style.display = 'none';
        titleEl.style.color = '#ff3b30';
    }, 300);
}

function goToForgotPassword() {
    closeErrorModal();
    setTimeout(() => {
        loginCard.style.display = 'none';
        forgotCard.style.display = 'block';
    }, 300);
}

// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== PAGE TRANSITIONS =====
document.addEventListener('DOMContentLoaded', () => {
    // Fade in effect
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.8s ease-out';
    }, 50);
});
