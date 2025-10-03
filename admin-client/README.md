# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# ⚡ Tailwind Admin Panel

A modern **Admin Dashboard** built with **React (Vite) + TailwindCSS**, featuring dark mode, animations, reusable components, and multiple pages for admin management.

---

## 🚀 Features

- ✅ **React + Vite** for blazing-fast development  
- ✅ **TailwindCSS** for modern, responsive UI  
- ✅ **Dark/Light Mode Toggle** 🌙☀️  
- ✅ **Reusable Layout** (Sidebar + Topbar + Pages)  
- ✅ **React Icons** integration  
- ✅ **Responsive Design** (works on desktop & mobile)  
- ✅ **Page Routing via State** (Dashboard, Products, Orders, Users, etc.)  
- ✅ **Tables with Filters & Search**  
- ✅ **User Profile Page** (Admin details)  
- ✅ **Settings Page** (Profile, Preferences, Notifications, Logout)  
- ✅ **Animations on hover (scale, transitions)**  

---

## 📂 Project Structure

src/
├── components/
│ ├── Sidebar.jsx
│ ├── Topbar.jsx
│
├── pages/
│ ├── Dashboard.jsx
│ ├── Products.jsx
│ ├── Orders.jsx
│ ├── Users.jsx
│ ├── Reports.jsx
│ ├── Coupons.jsx
│ ├── CartCheckout.jsx
│ ├── Notifications.jsx
│ ├── Settings.jsx
│ ├── UserProfile.jsx
│
├── App.jsx
├── main.jsx


---

## 🛠️ Pages Implemented

- **Dashboard** → Summary cards with hover animations  
- **Products** → Product table with filters (ID, Name, Date)  
- **Orders** → Order management with filters  
- **Users** → User listing with role filter  
- **Reports** → Sales, revenue, and export buttons (CSV/PDF)  
- **Coupons** → Coupon management with search filter  
- **Cart & Checkout** → Orders filtered by status + date  
- **Notifications** → Notifications with read/unread filter  
- **Settings** → Profile, preferences, dark mode, notifications, logout button  
- **User Profile** → Admin profile card with details & edit option  

---

## 🎨 Theming

- **Dark Mode Support** → toggle via Topbar 🌙☀️  
- `dark:` Tailwind classes used for backgrounds, text, and borders  
- Smooth transitions between light/dark  

---

## ⚡ Installation & Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/admin-panel.git
   cd admin-panel
Tailwind Admin Panel - Work Summary

✅ React + Vite setup for project initialization
✅ Installed & configured TailwindCSS
✅ Created Sidebar with hover & expand/collapse functionality
✅ Created Topbar with search bar, notifications, profile avatar
✅ Implemented Dark Mode (Light/Dark Theme Toggle)
✅ Added reusable layout (Sidebar + Topbar + Page content)
✅ Installed React Icons for modern UI icons
✅ Added multiple admin pages with features:

   - Dashboard: Stats cards with hover animations
   - Products: Table with filters (Name, ID, Date)
   - Orders: Table with filters (Order ID, Customer, Status)
   - Users: Table with role-based filter (Admin, Customer, Seller)
   - Reports: Summary cards + Table + Export buttons
   - Notifications: Notifications with Read/Unread filter
   - Coupons: Search filter for coupon codes
   - Cart & Checkout: Filter by status + date range
   - Settings: Profile details, Preferences (theme, notifications), Logout option
   - User Profile: Admin profile with details & edit option

✅ Dark Mode applied consistently across all pages
✅ Added transitions & hover animations for UI interactions

Tech Stack:
- React (Vite)
- TailwindCSS
- React Icons

Future Improvements:
- Authentication (Login/Logout system)
- API integration for real-time data
- Charts & Analytics (using recharts)
- Role-based Access Control
