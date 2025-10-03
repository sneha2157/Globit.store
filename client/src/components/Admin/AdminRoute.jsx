import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../../context/UserProvider';

const AdminRoute = () => {
  const { userInfo } = useUser();
  return userInfo && userInfo.isAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default AdminRoute;
