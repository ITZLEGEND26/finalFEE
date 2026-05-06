// Form Validation and Handling for ExploreEase

document.addEventListener('DOMContentLoaded', function() {
    // Initialize login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        initializeLoginForm();
    }

    // Initialize register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        initializeRegisterForm();
    }

    // Initialize contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        initializeContactForm();
    }
});

// LOGIN FORM VALIDATION
function initializeLoginForm() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    // Real-time email validation
    emailInput.addEventListener('blur', function() {
        validateLoginEmail();
    });

    emailInput.addEventListener('input', function() {
        clearLoginEmailError();
    });

    // Password validation
    passwordInput.addEventListener('blur', function() {
        validateLoginPassword();
    });

    passwordInput.addEventListener('input', function() {
        clearLoginPasswordError();
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        const emailValid = validateLoginEmail();
        const passwordValid = validateLoginPassword();

        if (emailValid && passwordValid) {
            // Simulate successful login
            const email = emailInput.value;
            const rememberMe = rememberCheckbox.checked;

            // Store in localStorage if remember me is checked
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            // Store current logged in user
            localStorage.setItem('currentLoggedInUser', email);

            // Show success message
            showNotification('Login successful! Redirecting...', 'success');

            // Simulate redirect after 1.5 seconds
            setTimeout(() => {
                // In a real application, this would redirect to dashboard
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('Please fix the errors above', 'error');
        }
    });

    // Load remembered email if exists
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberCheckbox.checked = true;
    }
}

function validateLoginEmail() {
    const email = document.getElementById('email').value;
    const errorSpan = document.getElementById('emailError');

    if (!email) {
        errorSpan.textContent = 'Email is required';
        return false;
    }

    if (!validateEmail(email)) {
        errorSpan.textContent = 'Please enter a valid email address';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateLoginPassword() {
    const password = document.getElementById('password').value;
    const errorSpan = document.getElementById('passwordError');

    if (!password) {
        errorSpan.textContent = 'Password is required';
        return false;
    }

    if (password.length < 6) {
        errorSpan.textContent = 'Password must be at least 6 characters';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function clearLoginEmailError() {
    document.getElementById('emailError').textContent = '';
}

function clearLoginPasswordError() {
    document.getElementById('passwordError').textContent = '';
}

// REGISTER FORM VALIDATION
function initializeRegisterForm() {
    const form = document.getElementById('registerForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('regEmail');
    const passwordInput = document.getElementById('regPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    // Real-time validation
    nameInput.addEventListener('blur', validateRegisterName);
    nameInput.addEventListener('input', () => clearError('nameError'));

    emailInput.addEventListener('blur', validateRegisterEmail);
    emailInput.addEventListener('input', () => clearError('regEmailError'));

    passwordInput.addEventListener('blur', validateRegisterPassword);
    passwordInput.addEventListener('input', () => clearError('regPasswordError'));

    confirmPasswordInput.addEventListener('blur', validateRegisterConfirmPassword);
    confirmPasswordInput.addEventListener('input', () => clearError('confirmPasswordError'));

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nameValid = validateRegisterName();
        const emailValid = validateRegisterEmail();
        const passwordValid = validateRegisterPassword();
        const confirmPasswordValid = validateRegisterConfirmPassword();

        if (nameValid && emailValid && passwordValid && confirmPasswordValid) {
            // Store user data in localStorage (for demo purposes)
            const userData = {
                name: nameInput.value,
                email: emailInput.value,
                password: passwordInput.value,
                registeredDate: new Date().toISOString()
            };

            // In a real app, this would send to a backend
            localStorage.setItem('userData_' + emailInput.value, JSON.stringify(userData));

            showNotification('Account created successfully! Redirecting to login...', 'success');

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            showNotification('Please fix the errors above', 'error');
        }
    });
}

function validateRegisterName() {
    const name = document.getElementById('name').value.trim();
    const errorSpan = document.getElementById('nameError');

    if (!name) {
        errorSpan.textContent = 'Full name is required';
        return false;
    }

    if (name.length < 3) {
        errorSpan.textContent = 'Name must be at least 3 characters';
        return false;
    }

    if (!/^[a-zA-Z\s]+$/.test(name)) {
        errorSpan.textContent = 'Name can only contain letters and spaces';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateRegisterEmail() {
    const email = document.getElementById('regEmail').value;
    const errorSpan = document.getElementById('regEmailError');

    if (!email) {
        errorSpan.textContent = 'Email is required';
        return false;
    }

    if (!validateEmail(email)) {
        errorSpan.textContent = 'Please enter a valid email address';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateRegisterPassword() {
    const password = document.getElementById('regPassword').value;
    const errorSpan = document.getElementById('regPasswordError');

    if (!password) {
        errorSpan.textContent = 'Password is required';
        return false;
    }

    if (password.length < 8) {
        errorSpan.textContent = 'Password must be at least 8 characters';
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        errorSpan.textContent = 'Password must contain at least one uppercase letter';
        return false;
    }

    if (!/[0-9]/.test(password)) {
        errorSpan.textContent = 'Password must contain at least one number';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateRegisterConfirmPassword() {
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorSpan = document.getElementById('confirmPasswordError');

    if (!confirmPassword) {
        errorSpan.textContent = 'Please confirm your password';
        return false;
    }

    if (password !== confirmPassword) {
        errorSpan.textContent = 'Passwords do not match';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

// CONTACT FORM VALIDATION
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('message');

    // Real-time validation
    nameInput.addEventListener('blur', validateContactName);
    nameInput.addEventListener('input', () => clearError('contactNameError'));

    emailInput.addEventListener('blur', validateContactEmail);
    emailInput.addEventListener('input', () => clearError('contactEmailError'));

    messageInput.addEventListener('blur', validateContactMessage);
    messageInput.addEventListener('input', () => clearError('messageError'));

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nameValid = validateContactName();
        const emailValid = validateContactEmail();
        const messageValid = validateContactMessage();

        if (nameValid && emailValid && messageValid) {
            // Store contact message (in a real app, this would send to a backend)
            const contactData = {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value,
                sentDate: new Date().toISOString()
            };

            // Store in localStorage
            const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            existingMessages.push(contactData);
            localStorage.setItem('contactMessages', JSON.stringify(existingMessages));

            showNotification('Message sent successfully! We will contact you soon.', 'success');
            form.reset();
        } else {
            showNotification('Please fix the errors above', 'error');
        }
    });
}

function validateContactName() {
    const name = document.getElementById('contactName').value.trim();
    const errorSpan = document.getElementById('contactNameError');

    if (!name) {
        errorSpan.textContent = 'Name is required';
        return false;
    }

    if (name.length < 3) {
        errorSpan.textContent = 'Name must be at least 3 characters';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateContactEmail() {
    const email = document.getElementById('contactEmail').value;
    const errorSpan = document.getElementById('contactEmailError');

    if (!email) {
        errorSpan.textContent = 'Email is required';
        return false;
    }

    if (!validateEmail(email)) {
        errorSpan.textContent = 'Please enter a valid email address';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function validateContactMessage() {
    const message = document.getElementById('message').value.trim();
    const errorSpan = document.getElementById('messageError');

    if (!message) {
        errorSpan.textContent = 'Message is required';
        return false;
    }

    if (message.length < 10) {
        errorSpan.textContent = 'Message must be at least 10 characters';
        return false;
    }

    if (message.length > 1000) {
        errorSpan.textContent = 'Message cannot exceed 1000 characters';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function clearError(errorId) {
    document.getElementById(errorId).textContent = '';
}