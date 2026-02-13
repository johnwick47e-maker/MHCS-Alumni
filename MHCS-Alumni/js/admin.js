/* ===== MODERN ADMIN DASHBOARD FUNCTIONALITY ===== */

// DOM Elements
const sidebarToggle = document.querySelector('.sidebar-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const adminSidebar = document.getElementById('adminSidebar');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('pageTitle');
const logoutBtn = document.getElementById('logoutBtn');

// ===== MODAL SYSTEM =====
class ModalManager {
    constructor() {
        this.modals = {};
        this.createModals();
    }

    createModals() {
        // Add User Modal
        this.createModal('addUserModal', 'Add New User', `
            <form id="addUserForm">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="fullName" required>
                </div>
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" required>
                </div>
                <div class="form-group">
                    <label>Batch Year *</label>
                    <input type="number" name="batch" required>
                </div>
                <div class="form-group">
                    <label>Role *</label>
                    <select name="role" required>
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                        <option value="moderator">Moderator</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
                <div class="modal-actions">
                    <button type="submit" class="btn-primary">Add User</button>
                    <button type="button" class="btn-secondary" onclick="modalManager.closeModal('addUserModal')">Cancel</button>
                </div>
            </form>
        `);

        // Create Post Modal
        this.createModal('createPostModal', 'Create New Post', `
            <form id="createPostForm">
                <div class="form-group">
                    <label>Post Title *</label>
                    <input type="text" name="title" required placeholder="Enter post title">
                </div>
                <div class="form-group">
                    <label>Post Content *</label>
                    <textarea name="content" required placeholder="Write your post content here..." rows="8"></textarea>
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <select name="category">
                        <option value="news">News</option>
                        <option value="announcement">Announcement</option>
                        <option value="update">Update</option>
                        <option value="event">Event</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Featured Image URL</label>
                    <input type="text" name="image" placeholder="https://example.com/image.jpg">
                </div>
                <div class="form-group">
                    <label>
                        <input type="checkbox" name="publish" checked>
                        Publish Immediately
                    </label>
                </div>
                <div class="modal-actions">
                    <button type="submit" class="btn-primary">Create Post</button>
                    <button type="button" class="btn-secondary" onclick="modalManager.closeModal('createPostModal')">Cancel</button>
                </div>
            </form>
        `);

        // Create Event Modal
        this.createModal('createEventModal', 'Create New Event', `
            <form id="createEventForm">
                <div class="form-group">
                    <label>Event Name *</label>
                    <input type="text" name="eventName" required placeholder="Enter event name">
                </div>
                <div class="form-group">
                    <label>Event Date *</label>
                    <input type="date" name="eventDate" required>
                </div>
                <div class="form-group">
                    <label>Event Time *</label>
                    <input type="time" name="eventTime" required>
                </div>
                <div class="form-group">
                    <label>Location *</label>
                    <input type="text" name="location" required placeholder="Enter location">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea name="description" placeholder="Event description..." rows="6"></textarea>
                </div>
                <div class="form-group">
                    <label>Batch/Target Audience</label>
                    <input type="text" name="batch" placeholder="e.g., Class of 2020">
                </div>
                <div class="form-group">
                    <label>Max Attendees</label>
                    <input type="number" name="maxAttendees" placeholder="Leave empty for unlimited">
                </div>
                <div class="modal-actions">
                    <button type="submit" class="btn-primary">Create Event</button>
                    <button type="button" class="btn-secondary" onclick="modalManager.closeModal('createEventModal')">Cancel</button>
                </div>
            </form>
        `);

        // Upload Images Modal
        this.createModal('uploadImagesModal', 'Upload Gallery Images', `
            <div id="uploadImageForm">
                <div class="form-group">
                    <label>Select Category</label>
                    <select id="imageCategorySelect">
                        <option value="campus-life">Campus Life</option>
                        <option value="reunions">Reunions</option>
                        <option value="graduations">Graduations</option>
                        <option value="events">Events</option>
                        <option value="chapel">Chapel Moments</option>
                        <option value="sports">Sports Activities</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Upload Images *</label>
                    <div class="file-upload-area" id="fileUploadArea" style="border: 2px dashed #667eea; border-radius: 10px; padding: 2rem; text-align: center; cursor: pointer; background: #f8f9ff; transition: all 0.3s;">
                        <div style="font-size: 2rem; margin-bottom: 1rem;">📸</div>
                        <p style="margin: 0.5rem 0;">Drag and drop images here or click to browse</p>
                        <p style="font-size: 0.85rem; color: #999; margin: 0.5rem 0;">Supported: JPG, PNG, GIF (Max 5MB each)</p>
                        <input type="file" id="imageFileInput" multiple accept="image/*" style="display: none;">
                    </div>
                </div>
                <div id="uploadPreview" style="margin-top: 1rem;"></div>
                <div class="modal-actions">
                    <button type="button" class="btn-primary" id="submitUploadBtn">Upload Images</button>
                    <button type="button" class="btn-secondary" onclick="modalManager.closeModal('uploadImagesModal')">Cancel</button>
                </div>
            </div>
        `);

        // Reply to Message Modal
        this.createModal('replyMessageModal', 'Reply to Message', `
            <div id="replyMessageForm">
                <div id="messagePreview" style="background: #f8f9ff; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #667eea;">
                    <p id="originalMessage" style="margin: 0; color: #333; font-size: 0.95rem;"></p>
                </div>
                <div class="form-group">
                    <label>Your Reply *</label>
                    <textarea id="replyText" required placeholder="Type your reply message here..." rows="8" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; resize: vertical;"></textarea>
                </div>
                <div class="form-group">
                    <label>
                        <input type="checkbox" id="sendCopy" checked>
                        Send copy to sender's email
                    </label>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-primary" id="submitReplyBtn">Send Reply</button>
                    <button type="button" class="btn-secondary" onclick="modalManager.closeModal('replyMessageModal')">Cancel</button>
                </div>
            </div>
        `);
    }

    createModal(id, title, content) {
        const modal = document.createElement('div');
        modal.id = id;
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close" onclick="modalManager.closeModal('${id}')">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;
        
        modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 5000;
            animation: fadeIn 0.3s ease-out;
            overflow-y: auto;
            padding-top: 2rem;
        `;

        document.body.appendChild(modal);
        this.modals[id] = modal;
        this.attachModalEvents(id);
    }

    attachModalEvents(modalId) {
        const modal = this.modals[modalId];
        
        // Close modal when clicking outside
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modalId);
            }
        });

        // Form specific event handlers
        if (modalId === 'addUserModal') {
            const form = modal.querySelector('#addUserForm');
            form?.addEventListener('submit', (e) => this.handleAddUser(e));
        } else if (modalId === 'createPostModal') {
            const form = modal.querySelector('#createPostForm');
            form?.addEventListener('submit', (e) => this.handleCreatePost(e));
        } else if (modalId === 'createEventModal') {
            const form = modal.querySelector('#createEventForm');
            form?.addEventListener('submit', (e) => this.handleCreateEvent(e));
        } else if (modalId === 'uploadImagesModal') {
            this.setupImageUpload();
        } else if (modalId === 'replyMessageModal') {
            const btn = modal.querySelector('#submitReplyBtn');
            btn?.addEventListener('click', (e) => this.handleReplyMessage(e));
        }
    }

    setupImageUpload() {
        const fileUploadArea = document.getElementById('fileUploadArea');
        const fileInput = document.getElementById('imageFileInput');
        const uploadPreview = document.getElementById('uploadPreview');
        const submitBtn = document.getElementById('submitUploadBtn');

        fileUploadArea.addEventListener('click', () => fileInput.click());

        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.style.background = '#e8ebff';
            fileUploadArea.style.borderColor = '#4c63d2';
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.style.background = '#f8f9ff';
            fileUploadArea.style.borderColor = '#667eea';
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.style.background = '#f8f9ff';
            fileUploadArea.style.borderColor = '#667eea';
            const files = e.dataTransfer.files;
            fileInput.files = files;
            this.previewImages(files, uploadPreview);
        });

        fileInput.addEventListener('change', (e) => {
            this.previewImages(e.target.files, uploadPreview);
        });

        submitBtn?.addEventListener('click', () => this.handleUploadImages());
    }

    previewImages(files, previewContainer) {
        previewContainer.innerHTML = '';
        let validCount = 0;
        
        Array.from(files).forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                validCount++;
                const reader = new FileReader();
                reader.onload = (e) => {
                    const preview = document.createElement('div');
                    preview.style.cssText = `
                        display: inline-block;
                        margin: 0.5rem;
                        position: relative;
                        width: 100px;
                        height: 100px;
                    `;
                    preview.innerHTML = `
                        <img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
                        <small style="display: block; margin-top: 0.25rem; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${file.name}</small>
                    `;
                    previewContainer.appendChild(preview);
                };
                reader.readAsDataURL(file);
            }
        });

        if (validCount === 0) {
            previewContainer.innerHTML = '<p style="color: #f5576c;">No valid image files selected</p>';
        }
    }

    handleAddUser(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData);

        // Add to table
        const table = document.querySelector('#users-section .admin-table tbody');
        if (table) {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>${userData.fullName}</td>
                <td>${userData.email}</td>
                <td>${userData.batch}</td>
                <td>${new Date().toLocaleDateString()}</td>
                <td><span class="badge ${userData.status}">${userData.status}</span></td>
                <td>
                    <button class="btn-action edit">Edit</button>
                    <button class="btn-action delete">Delete</button>
                </td>
            `;
            table.insertBefore(newRow, table.firstChild);
            attachTableRowActions(newRow);
        }

        showToast(`✅ User "${userData.fullName}" added successfully!`, 'success');
        this.closeModal('addUserModal');
        form.reset();
    }

    handleCreatePost(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const postData = Object.fromEntries(formData);

        // Add to news list
        const newsList = document.querySelector('#news-section .news-list');
        if (newsList) {
            const newItem = document.createElement('div');
            newItem.className = 'news-item';
            newItem.innerHTML = `
                <div class="news-header">
                    <h3>${postData.title}</h3>
                    <span class="news-date">${new Date().toLocaleDateString()}</span>
                </div>
                <p class="news-preview">${postData.content.substring(0, 100)}...</p>
                <div class="news-actions">
                    <button class="btn-action edit">Edit</button>
                    <button class="btn-action delete">Delete</button>
                </div>
            `;
            newsList.insertBefore(newItem, newsList.firstChild);
        }

        showToast(`📝 Post "${postData.title}" created successfully!`, 'success');
        this.closeModal('createPostModal');
        form.reset();
    }

    handleCreateEvent(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const eventData = Object.fromEntries(formData);

        // Add to events list
        const eventsList = document.querySelector('#events-section .events-list');
        if (eventsList) {
            const newEvent = document.createElement('div');
            newEvent.className = 'event-card';
            const eventDate = new Date(eventData.eventDate);
            const month = eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
            const day = eventDate.getDate();
            
            newEvent.innerHTML = `
                <div class="event-date">
                    <span class="month">${month}</span>
                    <span class="day">${day}</span>
                </div>
                <div class="event-details">
                    <h3>${eventData.eventName}</h3>
                    <p class="event-location">📍 ${eventData.location}</p>
                    <p class="event-time">⏰ ${eventData.eventTime}</p>
                </div>
                <div class="event-actions">
                    <button class="btn-action edit">Edit</button>
                    <button class="btn-action delete">Delete</button>
                </div>
            `;
            eventsList.insertBefore(newEvent, eventsList.firstChild);
        }

        showToast(`🎉 Event "${eventData.eventName}" created successfully!`, 'success');
        this.closeModal('createEventModal');
        form.reset();
    }

    handleUploadImages() {
        const fileInput = document.getElementById('imageFileInput');
        const category = document.getElementById('imageCategorySelect').value;
        
        if (fileInput.files.length === 0) {
            showToast('Please select at least one image', 'error');
            return;
        }

        const gallery = document.querySelector('#gallery-section .gallery-grid');
        if (gallery) {
            Array.from(fileInput.files).forEach(file => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const newImage = document.createElement('div');
                        newImage.className = 'gallery-item';
                        newImage.innerHTML = `
                            <img src="${e.target.result}" alt="Gallery Image" style="width: 100%; height: 100%; object-fit: cover;">
                            <div class="gallery-overlay">
                                <button class="btn-action delete">Delete</button>
                            </div>
                        `;
                        gallery.insertBefore(newImage, gallery.firstChild);
                        attachGalleryActions(newImage);
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        showToast(`✅ ${Array.from(fileInput.files).filter(f => f.type.startsWith('image/')).length} image(s) uploaded successfully!`, 'success');
        this.closeModal('uploadImagesModal');
    }

    handleReplyMessage(e) {
        e.preventDefault();
        const replyText = document.getElementById('replyText').value;
        const sendCopy = document.getElementById('sendCopy').checked;

        if (!replyText.trim()) {
            showToast('Please write a reply message', 'error');
            return;
        }

        showToast(`📧 Reply sent successfully!`, 'success');
        this.closeModal('replyMessageModal');
        document.getElementById('replyText').value = '';
    }

    openModal(id) {
        const modal = this.modals[id];
        if (modal) {
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
        }
    }

    closeModal(id) {
        const modal = this.modals[id];
        if (modal) {
            modal.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                modal.style.display = 'none';
                modal.style.animation = 'fadeIn 0.3s ease-out';
            }, 300);
        }
    }
}

// Initialize modal manager
let modalManager;

// ===== SMOOTH PAGE LOAD ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modals
    modalManager = new ModalManager();

    document.body.style.opacity = '0';
    document.body.style.animation = 'none';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.8s ease-out';
    }, 50);

    // Add staggered animation to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.animation = `slideInUp 0.5s ease-out ${index * 0.1}s both`;
    });

    // Set dashboard as active by default
    document.querySelector('[data-section="dashboard"]')?.classList.add('active');

    // Add hover ripple effect
    addRippleEffect();

    // Setup all button actions
    setupButtonActions();
});

// ===== BUTTON ACTIONS SETUP =====
function setupButtonActions() {
    // Add User Button
    document.getElementById('addUserBtn')?.addEventListener('click', () => {
        modalManager.openModal('addUserModal');
    });

    // Create Post Button
    document.getElementById('addNewsBtn')?.addEventListener('click', () => {
        modalManager.openModal('createPostModal');
    });

    // Create Event Button
    document.getElementById('addEventBtn')?.addEventListener('click', () => {
        modalManager.openModal('createEventModal');
    });

    // Upload Images Button
    document.getElementById('uploadImageBtn')?.addEventListener('click', () => {
        modalManager.openModal('uploadImagesModal');
    });

    // Reply Message Buttons
    document.querySelectorAll('.btn-action.reply').forEach(btn => {
        btn.addEventListener('click', function() {
            const messageItem = this.closest('.message-item');
            if (messageItem) {
                const originalMessage = messageItem.querySelector('.message-content').textContent;
                document.getElementById('originalMessage').textContent = originalMessage;
                modalManager.openModal('replyMessageModal');
            }
        });
    });

    // Delete Buttons (with animation)
    attachDeleteActions();

    // View/Edit Buttons for Directory
    document.querySelectorAll('.btn-action.view').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            if (row) {
                const name = row.cells[0].textContent;
                showToast(`📋 Viewing profile for ${name}`, 'info');
            }
        });
    });

    // Export Directory Button
    document.getElementById('exportDirectoryBtn')?.addEventListener('click', () => {
        showToast('📥 Downloading directory as CSV...', 'success');
    });
}

function attachTableRowActions(row) {
    // Delete button
    const deleteBtn = row.querySelector('.btn-action.delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete this user?')) {
                row.style.animation = 'slideOutRight 0.4s ease-out forwards';
                setTimeout(() => {
                    row.remove();
                    showToast('🗑️ User deleted', 'success');
                }, 400);
            }
        });
    }

    // Edit button
    const editBtn = row.querySelector('.btn-action.edit');
    if (editBtn) {
        editBtn.addEventListener('click', () => {
            showToast('✏️ Edit user - functionality can be extended', 'info');
        });
    }
}

function attachGalleryActions(item) {
    const deleteBtn = item.querySelector('.btn-action.delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('Delete this image?')) {
                item.style.animation = 'slideOutRight 0.4s ease-out forwards';
                setTimeout(() => {
                    item.remove();
                    showToast('🗑️ Image deleted', 'success');
                }, 400);
            }
        });
    }
}

function attachDeleteActions() {
    document.querySelectorAll('.btn-action.delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.closest('.news-item, .event-card, .message-item, tr, .gallery-item');
            if (parent && parent.classList.contains('message-item')) {
                if (confirm('Delete this message?')) {
                    parent.style.animation = 'slideOutRight 0.4s ease-out forwards';
                    setTimeout(() => {
                        parent.remove();
                        showToast('🗑️ Message deleted', 'success');
                    }, 400);
                }
            }
        });
    });
}

// ===== SMOOTH SECTION SWITCHING =====
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        const section = item.getAttribute('data-section');
        
        updatePageTitleSmooth(section);
        
        contentSections.forEach(sec => {
            sec.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                sec.style.display = 'none';
                sec.style.animation = 'slideInUp 0.5s ease-out forwards';
            }, 300);
        });
        
        setTimeout(() => {
            const selectedSection = document.getElementById(`${section}-section`);
            if (selectedSection) {
                selectedSection.style.display = 'block';
            }
        }, 300);
        
        if (window.innerWidth <= 768) {
            adminSidebar.classList.remove('active');
        }
    });
});

// ===== PAGE TITLE UPDATE =====
function updatePageTitleSmooth(section) {
    const titles = {
        'dashboard': 'Dashboard',
        'users': 'Manage Users',
        'directory': 'Alumni Directory',
        'news': 'News & Updates',
        'events': 'Events & Reunions',
        'gallery': 'Gallery Management',
        'donations': 'Donations',
        'contact': 'Contact Messages',
        'settings': 'Settings'
    };
    
    pageTitle.style.animation = 'fadeOut 0.2s ease-out forwards';
    setTimeout(() => {
        pageTitle.textContent = titles[section] || 'Dashboard';
        pageTitle.style.animation = 'slideInDown 0.4s ease-out forwards';
    }, 200);
}

// ===== RIPPLE EFFECT =====
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-action, .action-btn, .nav-item');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (e.target === this || this.contains(e.target)) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255,255,255,0.5);
                    border-radius: 50%;
                    pointer-events: none;
                    animation: ripple-animation 0.6s ease-out;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            }
        });
    });
}

// ===== SIDEBAR TOGGLE =====
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        adminSidebar.classList.toggle('active');
        menuToggle.style.animation = 'rotate 0.3s ease-out';
    });
}

// ===== QUICK ACTION BUTTONS =====
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const section = this.getAttribute('data-section');
        const navItem = document.querySelector(`[data-section="${section}"]`);
        
        this.style.animation = 'scaleClick 0.3s ease-out';
        
        if (navItem) {
            navItem.click();
        }
    });
});

// ===== LOGOUT =====
logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        document.body.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 500);
    }
});

// ===== RESPONSIVE SIDEBAR =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        adminSidebar.classList.remove('active');
    }
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        const isClickInsideSidebar = adminSidebar.contains(e.target);
        const isClickOnMenuToggle = menuToggle?.contains(e.target);
        
        if (!isClickInsideSidebar && !isClickOnMenuToggle && adminSidebar.classList.contains('active')) {
            adminSidebar.classList.remove('active');
        }
    }
});

// ===== TOAST NOTIFICATION SYSTEM =====
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 14px 24px;
        background: ${getToastColor(type)};
        color: white;
        border-radius: 10px;
        font-weight: 700;
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        animation: slideInRight 0.4s ease-out, slideOutRight 0.4s ease-out 3.6s forwards;
        z-index: 10001;
        font-size: 14px;
    `;
    
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

function getToastColor(type) {
    const colors = {
        'success': 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
        'error': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'info': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'edit': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    };
    return colors[type] || colors['info'];
}

// ===== SETTINGS SAVE =====
document.querySelectorAll('.settings-group .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.style.animation = 'pulse 0.5s ease-out';
        showToast('✅ Settings saved successfully!', 'success');
    });
});

// ===== CURRENCY SELECTOR FUNCTIONALITY =====
const currencySelector = document.getElementById('currencySelector');
if (currencySelector) {
    currencySelector.addEventListener('change', (e) => {
        const selectedCurrency = e.target.value;
        const donationAmounts = document.querySelectorAll('.donation-amount');
        
        donationAmounts.forEach(cell => {
            if (selectedCurrency === 'PHP') {
                const phpAmount = cell.getAttribute('data-php');
                cell.textContent = '₱' + phpAmount;
            } else if (selectedCurrency === 'USD') {
                const usdAmount = cell.getAttribute('data-usd');
                cell.textContent = '$' + usdAmount;
            }
        });
        
        showToast(`✅ Currency changed to ${selectedCurrency}`, 'success');
    });
}

// ===== DONATION STATUS TOGGLE =====
const donationToggles = document.querySelectorAll('.btn-donation-toggle');
donationToggles.forEach(btn => {
    btn.addEventListener('click', function() {
        const row = this.closest('tr');
        const statusBadge = row.querySelector('.badge');
        const currentStatus = this.getAttribute('data-status');
        
        if (currentStatus === 'received') {
            // Change to Cannot Receive
            this.setAttribute('data-status', 'pending');
            this.textContent = '✕ Cannot Receive';
            this.style.background = '#ff9800';
            statusBadge.setAttribute('data-status', 'pending');
            statusBadge.textContent = 'Cannot Receive';
            statusBadge.className = 'badge pending';
            showToast('📛 Donation status changed to Cannot Receive', 'info');
        } else {
            // Change to Receive
            this.setAttribute('data-status', 'received');
            this.textContent = '✓ Receive';
            this.style.background = '#00a84f';
            statusBadge.setAttribute('data-status', 'received');
            statusBadge.textContent = 'Received';
            statusBadge.className = 'badge received';
            showToast('✅ Donation status changed to Received', 'success');
        }
    });
});

// ===== ALUMNI DIRECTORY EDIT FUNCTIONALITY =====
const editButtons = document.querySelectorAll('.btn-action.edit');
editButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const row = this.closest('tr');
        const name = row.querySelector('td:nth-child(1)').textContent;
        const batch = row.querySelector('td:nth-child(2)').textContent;
        const email = row.querySelector('td:nth-child(3)').textContent;
        const profession = row.querySelector('td:nth-child(4)').textContent;
        const location = row.querySelector('td:nth-child(5)').textContent;
        
        // Create edit modal
        const editForm = `
            <div id="editAlumniModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
                <div style="background: white; border-radius: 12px; padding: 2rem; max-width: 500px; width: 90%; box-shadow: 0 16px 48px rgba(0, 52, 153, 0.35);">
                    <h3 style="color: #004db8; margin-bottom: 1.5rem; font-size: 1.3rem;">Edit Alumni Record</h3>
                    <form id="editAlumniForm" style="display: grid; gap: 1rem;">
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333;">Name</label>
                            <input type="text" value="${name}" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 14px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333;">Batch</label>
                            <input type="text" value="${batch}" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 14px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333;">Email</label>
                            <input type="email" value="${email}" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 14px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333;">Profession</label>
                            <input type="text" value="${profession}" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 14px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333;">Location</label>
                            <input type="text" value="${location}" style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 14px;">
                        </div>
                        <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                            <button type="submit" style="flex: 1; padding: 0.75rem; background: #004db8; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Save Changes</button>
                            <button type="button" onclick="document.getElementById('editAlumniModal').remove()" style="flex: 1; padding: 0.75rem; background: #ddd; color: #333; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        // Add modal to document
        document.body.insertAdjacentHTML('beforeend', editForm);
        
        // Add form submit handler
        const editForm_elem = document.getElementById('editAlumniForm');
        editForm_elem.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = editForm_elem.querySelectorAll('input');
            
            // Update row with new values
            row.querySelector('td:nth-child(1)').textContent = inputs[0].value;
            row.querySelector('td:nth-child(2)').textContent = inputs[1].value;
            row.querySelector('td:nth-child(3)').textContent = inputs[2].value;
            row.querySelector('td:nth-child(4)').textContent = inputs[3].value;
            row.querySelector('td:nth-child(5)').textContent = inputs[4].value;
            
            // Remove modal
            document.getElementById('editAlumniModal').remove();
            showToast('✅ Alumni record updated successfully!', 'success');
        });
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'd') {
        document.querySelector('[data-section="dashboard"]')?.click();
    }
    if (e.altKey && e.key === 'u') {
        document.querySelector('[data-section="users"]')?.click();
    }
    if (e.altKey && e.key === 'l') {
        logoutBtn?.click();
    }
});

// ===== ADD HOVER EFFECTS =====
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.stat-card, .news-item, .event-card, .message-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

addCardHoverEffects();
const observerForCards = new MutationObserver(() => {
    addCardHoverEffects();
});

observerForCards.observe(document.body, { childList: true, subtree: true });
