// Main JavaScript for ExploreEase Website
// Global functions and utilities

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateActiveNavLink();
    initializeLoginState();
});

// Initialize navigation functionality
function initializeNavigation() {
    const navMenu = document.querySelector('.nav-menu');
    const navContainer = document.querySelector('.nav-container');

    // Create hamburger menu for mobile
    if (window.innerWidth <= 768) {
        createHamburgerMenu();
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            createHamburgerMenu();
        }
    });
}

// Create and manage hamburger menu
function createHamburgerMenu() {
    if (document.querySelector('.hamburger')) return;

    const nav = document.querySelector('.nav-container');
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    hamburger.setAttribute('aria-label', 'Toggle menu');

    hamburger.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    nav.appendChild(hamburger);
}

// Update active navigation link
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Format currency for INR
function formatCurrency(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .hamburger {
        display: none;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #333;
    }
    
    @media (max-width: 768px) {
        .hamburger {
            display: block;
        }
        
        .nav-menu {
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            background-color: white;
            flex-direction: column;
            width: 100%;
            display: none;
            padding: 20px 0;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .nav-menu.active {
            display: flex;
        }
    }
`;

// ===== LOGIN STATE & SETTINGS ICON =====

// Check if user is logged in and add settings icon
function initializeLoginState() {
    const currentUser = localStorage.getItem('currentLoggedInUser');
    const loginBtn = document.querySelector('.login-btn');

    if (currentUser && loginBtn) {
        // User is logged in, replace login button with settings icon
        const navMenu = loginBtn.parentElement;
        loginBtn.remove();

        // Create settings icon
        createSettingsIcon(navMenu, currentUser);
    }
}

// Create settings icon and dropdown menu
function createSettingsIcon(navMenu, userName) {
    const settingsContainer = document.createElement('div');
    settingsContainer.className = 'settings-container';
    settingsContainer.style.cssText = `
        position: relative;
        display: inline-block;
    `;

    const settingsBtn = document.createElement('button');
    settingsBtn.className = 'settings-btn';
    settingsBtn.innerHTML = '⚙️';
    settingsBtn.setAttribute('title', 'Settings');
    settingsBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        padding: 5px 10px;
        border-radius: 50%;
        transition: all 0.3s ease;
    `;

    settingsBtn.addEventListener('hover', function() {
        this.style.backgroundColor = '#f0f0f0';
    });

    settingsBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleSettingsMenu();
    });

    // Create dropdown menu
    const dropdownMenu = document.createElement('div');
    dropdownMenu.className = 'settings-dropdown';
    dropdownMenu.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        min-width: 220px;
        z-index: 1000;
        display: none;
        margin-top: 10px;
        animation: dropdownSlideIn 0.3s ease;
    `;

    const userInfo = document.createElement('div');
    userInfo.style.cssText = `
        padding: 15px;
        border-bottom: 1px solid #eee;
        font-size: 13px;
        color: #666;
    `;
    userInfo.innerHTML = `
        <div style="font-weight: 500; color: #333; margin-bottom: 3px;">Logged in as:</div>
        <div style="word-break: break-all;">${userName}</div>
    `;

    const menuItems = document.createElement('div');
    menuItems.style.cssText = `
        padding: 10px 0;
    `;

    // Profile option
    const profileItem = createSettingsMenuItem('👤 View Profile', function() {
        showNotification('Profile page feature coming soon!', 'success');
        closeSettingsMenu();
    });

    // Change password option
    const passwordItem = createSettingsMenuItem('🔐 Change Password', function() {
        showChangePasswordModal();
        closeSettingsMenu();
    });

    // Preferences option
    const preferencesItem = createSettingsMenuItem('⚙️ Preferences', function() {
        showPreferencesModal();
        closeSettingsMenu();
    });

    // Logout option
    const logoutItem = createSettingsMenuItem('🚪 Logout', function() {
        handleLogout();
    }, true);

    menuItems.appendChild(profileItem);
    menuItems.appendChild(passwordItem);
    menuItems.appendChild(preferencesItem);
    menuItems.appendChild(logoutItem);

    dropdownMenu.appendChild(userInfo);
    dropdownMenu.appendChild(menuItems);

    settingsContainer.appendChild(settingsBtn);
    settingsContainer.appendChild(dropdownMenu);
    navMenu.appendChild(settingsContainer);

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!settingsContainer.contains(e.target)) {
            closeSettingsMenu();
        }
    });
}

// Create individual settings menu item
function createSettingsMenuItem(text, callback, isLogout = false) {
    const item = document.createElement('button');
    item.innerHTML = text;
    item.style.cssText = `
        width: 100%;
        padding: 12px 15px;
        background: none;
        border: none;
        text-align: left;
        cursor: pointer;
        font-size: 14px;
        color: ${isLogout ? '#e74c3c' : '#333'};
        transition: all 0.2s ease;
        border-bottom: 1px solid #f0f0f0;
    `;

    item.addEventListener('mouseover', function() {
        this.style.backgroundColor = isLogout ? '#ffe6e6' : '#f5f5f5';
    });

    item.addEventListener('mouseout', function() {
        this.style.backgroundColor = 'transparent';
    });

    item.addEventListener('click', callback);

    return item;
}

// Toggle settings menu
function toggleSettingsMenu() {
    const menu = document.querySelector('.settings-dropdown');
    if (menu) {
        if (menu.style.display === 'none') {
            menu.style.display = 'block';
        } else {
            menu.style.display = 'none';
        }
    }
}

// Close settings menu
function closeSettingsMenu() {
    const menu = document.querySelector('.settings-dropdown');
    if (menu) {
        menu.style.display = 'none';
    }
}

// Show change password modal
function showChangePasswordModal() {
    const modal = document.createElement('div');
    modal.className = 'password-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        max-width: 400px;
        width: 90%;
    `;

    content.innerHTML = `
        <h3 style="margin-top: 0; color: #333; margin-bottom: 20px;">🔐 Change Password</h3>
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; color: #666; font-size: 14px;">Current Password</label>
            <input type="password" id="currentPass" placeholder="Enter current password" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
        </div>
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; color: #666; font-size: 14px;">New Password</label>
            <input type="password" id="newPass" placeholder="Enter new password" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
        </div>
        <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 5px; color: #666; font-size: 14px;">Confirm Password</label>
            <input type="password" id="confirmPass" placeholder="Confirm new password" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
        </div>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="cancelBtn" style="padding: 10px 20px; border: 1px solid #ddd; background: #f5f5f5; border-radius: 5px; cursor: pointer; font-weight: 500;">Cancel</button>
            <button id="updateBtn" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">Update</button>
        </div>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    document.getElementById('cancelBtn').addEventListener('click', function() {
        modal.remove();
    });

    document.getElementById('updateBtn').addEventListener('click', function() {
        const currentPass = document.getElementById('currentPass').value;
        const newPass = document.getElementById('newPass').value;
        const confirmPass = document.getElementById('confirmPass').value;

        if (!currentPass || !newPass || !confirmPass) {
            showNotification('All fields are required', 'error');
            return;
        }

        if (newPass !== confirmPass) {
            showNotification('New passwords do not match', 'error');
            return;
        }

        if (newPass.length < 8) {
            showNotification('New password must be at least 8 characters', 'error');
            return;
        }

        modal.remove();
        showNotification('Password updated successfully!', 'success');
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Show preferences modal
function showPreferencesModal() {
    const modal = document.createElement('div');
    modal.className = 'preferences-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        overflow-y: auto;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        max-width: 450px;
        width: 90%;
        margin: 20px 0;
    `;

    content.innerHTML = `
        <h3 style="margin-top: 0; color: #333; margin-bottom: 20px;">⚙️ Preferences</h3>
        
        <div style="margin-bottom: 20px;">
            <label style="display: flex; align-items: center; cursor: pointer;">
                <input type="checkbox" id="emailNotif" style="margin-right: 10px; cursor: pointer;" checked>
                <span style="color: #333; font-size: 14px;">Email Notifications</span>
            </label>
            <p style="margin: 5px 0 0 30px; color: #888; font-size: 12px;">Receive updates about your trips and offers</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <label style="display: flex; align-items: center; cursor: pointer;">
                <input type="checkbox" id="smsNotif" style="margin-right: 10px; cursor: pointer;">
                <span style="color: #333; font-size: 14px;">SMS Notifications</span>
            </label>
            <p style="margin: 5px 0 0 30px; color: #888; font-size: 12px;">Get SMS updates for important travel info</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <label style="display: flex; align-items: center; cursor: pointer;">
                <input type="checkbox" id="newsletter" style="margin-right: 10px; cursor: pointer;" checked>
                <span style="color: #333; font-size: 14px;">Subscribe to Newsletter</span>
            </label>
            <p style="margin: 5px 0 0 30px; color: #888; font-size: 12px;">Weekly travel tips and destination guides</p>
        </div>
        
        <div style="margin-bottom: 20px; padding-top: 15px; border-top: 1px solid #eee;">
            <label style="display: block; margin-bottom: 8px; color: #666; font-size: 14px; font-weight: 500;">Default Currency</label>
            <select id="currency" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px;">
                <option selected>Indian Rupee (₹)</option>
                <option>US Dollar ($)</option>
                <option>Euro (€)</option>
                <option>British Pound (£)</option>
            </select>
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 25px;">
            <button id="prefCancelBtn" style="padding: 10px 20px; border: 1px solid #ddd; background: #f5f5f5; border-radius: 5px; cursor: pointer; font-weight: 500;">Cancel</button>
            <button id="prefSaveBtn" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">Save</button>
        </div>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    // Load saved preferences
    const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{"emailNotif":true,"smsNotif":false,"newsletter":true,"currency":"INR"}');
    document.getElementById('emailNotif').checked = preferences.emailNotif;
    document.getElementById('smsNotif').checked = preferences.smsNotif;
    document.getElementById('newsletter').checked = preferences.newsletter;

    document.getElementById('prefCancelBtn').addEventListener('click', function() {
        modal.remove();
    });

    document.getElementById('prefSaveBtn').addEventListener('click', function() {
        const preferences = {
            emailNotif: document.getElementById('emailNotif').checked,
            smsNotif: document.getElementById('smsNotif').checked,
            newsletter: document.getElementById('newsletter').checked,
            currency: document.getElementById('currency').value
        };

        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        modal.remove();
        showNotification('Preferences saved successfully!', 'success');
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentLoggedInUser');
        showNotification('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Add dropdown animation
const dropdownStyle = document.createElement('style');
dropdownStyle.textContent = `
    @keyframes dropdownSlideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .settings-btn:hover {
        background-color: #f0f0f0 !important;
        transform: scale(1.1);
    }
`;
document.head.appendChild(dropdownStyle)
document.head.appendChild(style);