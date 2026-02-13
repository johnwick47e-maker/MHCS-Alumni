# MHCS Alumni Portal - Navigation & Authentication Guide

## 📋 Project Structure Overview

### Public Pages (User-Facing)
- **index.html** - Homepage with public announcements and features
- **pages/about.html** - About MHCS Seminary
- **pages/programs.html** - Programs offered
- **pages/admissions.html** - Admissions information
- **pages/directory.html** - Alumni directory (requires login)
- **pages/donate.html** - Donation page
- **pages/gallery.html** - Photo gallery
- **pages/news.html** - News and updates
- **pages/reunions.html** - Reunion information
- **pages/contact.html** - Contact form

### Authentication Pages
- **login.html** - User login portal
  - Sign in with email/username and password
  - "Create Account" link
  - "Forgot Password" link (appears only when password is incorrect)
  - Modern gradient design with animations

### Admin Pages
- **admin.html** - Admin dashboard (REQUIRES LOGIN)
  - Full system administration interface
  - Only accessible to authenticated admins

---

## 🔐 Authentication Flow

### Login Process
1. User navigates to **login.html**
2. Enters email/username and password
3. If password is correct → Redirects to **admin.html**
4. If password is wrong → Shows error message + "Forgot Password?" link

### Register Process
1. User clicks "Create New Account" on login page
2. Fills out registration form (First Name, Last Name, Email, Batch, Password)
3. Confirms password
4. Account created → Redirects back to login
5. For demo: Default password is "correct"

### Forgot Password
1. Click "Forgot Password?" link (only shows after failed login)
2. Enter email address
3. Receives reset link (in production, email would be sent)

---

## 👥 Navigation Structure

### Header Navigation (ALL PAGES)
```
MHCS Alumni Logo
├── Home
├── About
├── Directory
├── Reunions
├── Give Back
├── Gallery
├── News
├── Contact
└── Sign In Button (→ login.html)
```

### Admin Dashboard Navigation (admin.html)
```
Admin Panel
├── 📊 Dashboard (Overview & Quick Stats)
├── 👥 Manage Users (Add, Edit, Delete Users)
├── 📰 News & Updates (Create & Manage Posts)
├── 🎉 Events & Reunions (Manage Events)
├── 🖼️ Gallery Management (Upload & Delete Images)
├── 💰 Donations (Track Donations)
├── 📧 Contact Messages (View & Reply to Messages)
└── ⚙️ Settings (Admin Account & Site Settings)
```

---

## 🎨 User vs Admin Features

### Features AVAILABLE ON PUBLIC PAGES
- Browse alumni network information
- View events and reunions
- View photo gallery
- Submit contact forms
- View news and announcements
- Make donations (public form)
- View batch information

### Features ONLY IN ADMIN DASHBOARD
- ✅ User Management (Add/Edit/Delete users)
- ✅ Create News Posts
- ✅ Create Events
- ✅ Upload/Manage Gallery Images
- ✅ View & Reply to Contact Messages
- ✅ Track Donation Details
- ✅ View System Statistics
- ✅ Manage Site Settings
- ✅ View Recent Activity
- ✅ Batch Actions Tools
- ✅ Account Settings

### Features REMOVED FROM USER PAGES
- No admin buttons on public pages
- No management panels in public interface
- No edit functionality for news/events
- No user admin tools
- Users cannot access admin.html directly

---

## 🎯 Quick Access Links

### For Users
- **Homepage**: `index.html` or `/`
- **Login**: `login.html`
- **Create Account**: Click button on login page
- **Forgot Password**: Click link on login page (after wrong password)
- **Contact Form**: `pages/contact.html`

### For Admins
- **Admin Dashboard**: `admin.html` (requires login)
- **Admin Credentials**:
  - Email: `MHCS_Alumni`
  - Password: `MHCS0010010`
- **Settings**: Click ⚙️ icon in admin dashboard

---

## 💾 File Organization

### CSS Files
- `css/styles.css` - Main homepage styles
- `css/auth.css` - Login/Register page styles
- `css/admin.css` - Admin dashboard styles
- `css/responsive-enhanced.css` - Responsive utilities
- `css/visibility-fix.css` - Visibility utility classes

### JavaScript Files
- `js/main.js` - Homepage functionality
- `js/auth.js` - Login/Register form handlers
- `js/admin.js` - Admin dashboard functionality

### Pages Directory
```
pages/
├── about.html
├── admissions.html
├── contact.html
├── directory.html (alumni directory)
├── donate.html
├── gallery.html
├── news.html
├── programs.html
└── reunions.html
```

---

## 🎨 Modern Design Features

### Login Page
- 🎯 Gradient purple background
- 📱 Fully responsive mobile design
- ✨ Smooth animations and transitions
- 👁️ Password visibility toggle
- ⚡ Real-time validation
- 📧 Email/Username flexibility
- 🔗 Conditional forgot password link

### Admin Dashboard
- 📊 Statistics cards with hover effects
- 📱 Responsive sidebar navigation
- 🎨 Color-coded sections (Users, News, Events, etc.)
- 📋 Data tables with actions
- 📸 Gallery grid layout
- 🎛️ Settings panel with toggles
- 📈 Activity feed
- ⚡ Quick action buttons

---

## 🔧 Customization Guide

### To Change Login Credentials
Edit **js/auth.js** line ~55:
```javascript
if (password === 'correct') {  // Change 'correct' to your desired password
```

### To Add New Admin Sections
1. Add new nav item in **admin.html** sidebar
2. Add corresponding content section in HTML
3. Add CSS styles in **admin.css**
4. Add event listeners in **js/admin.js**

### To Remove Features from Public Pages
- Remove buttons/links that reference admin functions
- Delete any admin-specific content sections
- Ensure public pages only show user-facing features

---

## 📱 Responsive Design

All pages are fully responsive:
- **Desktop**: Full sidebar + content layout
- **Tablet (768px-1024px)**: Adjusted grid layouts
- **Mobile (<768px)**: Collapsible sidebar, stacked layouts
- **Small Mobile (<480px)**: Full mobile optimization

---

## 🚀 Production Checklist

- [ ] Replace dummy data with real database queries
- [ ] Implement server-side authentication
- [ ] Add password reset email functionality
- [ ] Implement user permissions/roles
- [ ] Add CSRF protection
- [ ] Use HTTPS for all connections
- [ ] Add rate limiting to login attempts
- [ ] Implement session management
- [ ] Add audit logging for admin actions
- [ ] Set up backup for admin uploads
- [ ] Test all responsive layouts
- [ ] Optimize images for gallery

---

## 📞 Support

For more information or issues:
- Review code comments in each file
- Check console (F12) for any errors
- Test authentication flow with password: "correct"
