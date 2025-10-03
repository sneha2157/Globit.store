import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminMenu from '../components/Admin/AdminMenu';
import '../assets/styles/Admin.css';

const AdminDashboardPage = () => {
  return (
    <div className="container section admin-dashboard">
        <h2 className="section-title">Admin Dashboard</h2>
        <div className="admin-layout">
            <div className="admin-menu">
                <AdminMenu />
            </div>
            <div className="admin-content">
                <Outlet />
            </div>
        </div>
    </div>
  );
};

export default AdminDashboardPage;
