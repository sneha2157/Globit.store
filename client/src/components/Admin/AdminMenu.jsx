import React from 'react';
import { NavLink } from 'react-router-dom';
import { useUser } from '../../context/UserProvider';

const AdminMenu = () => {
    const { logout } = useUser();

    const handleLogout = () => {
        logout();
    }

  return (
    <div className="list-group">
      <h4>Admin Panel</h4>
      <NavLink to="/admin/dashboard" end className="list-group-item list-group-item-action">
        Products
      </NavLink>
      <NavLink to="orders" className="list-group-item list-group-item-action">
        Orders
      </NavLink>
      <NavLink to="users" className="list-group-item list-group-item-action">
        Users
      </NavLink>
      <button onClick={handleLogout} className="btn btn-danger">Logout</button>
    </div>
  );
};

export default AdminMenu;