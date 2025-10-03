import { useState, useEffect } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/admin/users");
        setUsers(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Filter users by role
  const filteredUsers =
    roleFilter === "all"
      ? users
      : users.filter((user) => (user.isAdmin ? "admin" : "customer") === roleFilter);

  // Delete user
  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`/admin/users/${id}`);
        setUsers(users.filter((user) => user._id !== id));
      } catch (err) {
        console.error("Error deleting user:", err);
        alert(err.response && err.response.data.message ? err.response.data.message : err.message);
      }
    }
  };

  // Toggle status (Activate/Deactivate)
  const handleToggleStatus = async (id) => {
    try {
      const user = users.find((user) => user._id === id);
      const { data } = await axios.put(`/admin/users/${id}`, { ...user, isSuspended: !user.isSuspended });
      setUsers(users.map((user) => (user._id === id ? data : user)));
    } catch (err) {
      console.error("Error updating user status:", err);
      alert(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        User Management
      </h2>

      {/* Role Filter */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 w-full md:w-64">
        <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-300">
          Filter by Role
        </label>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border p-2 rounded w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="all">All</option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
        </select>
      </div>

      {/* Users Table */}
      {loading ? (
        <p>Loading users...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 hover:dark:bg-gray-700 transition"
                  >
                    <td className="px-4 py-2">{user._id}</td>
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.isAdmin ? "Admin" : "Customer"}</td>
                    <td className="px-4 py-2">{user.isSuspended ? "Suspended" : "Active"}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => handleToggleStatus(user._id)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                      >
                        {user.isSuspended ? "Activate" : "Suspend"}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                      <Link
                        to={`/users/${user._id}`}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-4 text-gray-700 dark:text-gray-300"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
