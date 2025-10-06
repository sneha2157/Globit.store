import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { saveAs } from 'file-saver';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All'); // New state for status filter
  const [filterOrderId, setFilterOrderId] = useState(''); // New state for order ID filter
  const [filterStartDate, setFilterStartDate] = useState(''); // New state for start date filter
  const [filterEndDate, setFilterEndDate] = useState(''); // New state for end date filter
  const [filterCategory, setFilterCategory] = useState(''); // New state for category filter
  const [categories, setCategories] = useState([]); // State to store fetched categories

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get('/admin/categories'); // Assuming this endpoint exists
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Construct query parameters
      const queryParams = new URLSearchParams();
      if (filterStatus !== 'All') {
        queryParams.append('status', filterStatus);
      }
      if (filterOrderId) {
        queryParams.append('orderId', filterOrderId);
      }
      if (filterStartDate) {
        queryParams.append('startDate', filterStartDate);
      }
      if (filterEndDate) {
        queryParams.append('endDate', filterEndDate);
      }
      if (filterCategory) {
        queryParams.append('category', filterCategory);
      }
      const url = `/admin/orders?${queryParams.toString()}`;
      const { data } = await axios.get(url);
      setOrders(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filterStatus, filterOrderId, filterStartDate, filterEndDate, filterCategory]); // Re-fetch orders when filters change

  const handleDownload = async (docType, orderId) => {
    try {
      const res = await axios.get(`/documents/${docType}/${orderId}`, {
        responseType: 'blob',
      });
      saveAs(res.data, `${docType}-${orderId}.pdf`);
    } catch (err) {
      alert(`Error downloading ${docType}`);
    }
  };

  const handleMarkAsDelivered = async (orderId) => {
    try {
      const { data } = await axios.put(`/admin/orders/${orderId}/deliver`);
      setOrders(orders.map((o) => (o._id === orderId ? data : o)));
      alert('Order marked as delivered!');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      console.error("Error updating order status:", errorMessage);
      alert(`Error updating status: ${errorMessage}`);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to permanently delete this order?')) {
      try {
        await axios.delete(`/admin/orders/${orderId}`);
        setOrders(orders.filter((o) => o._id !== orderId));
        alert('Order deleted successfully!');
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.message;
        console.error("Error deleting order:", errorMessage);
        alert(`Error deleting order: ${errorMessage}`);
      }
    }
  };

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Orders Management
      </h2>

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Filter by Status:</label>
          <select
            id="statusFilter"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label htmlFor="orderIdFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Filter by Order ID:</label>
          <input
            type="text"
            id="orderIdFilter"
            className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            placeholder="Enter Order ID"
            value={filterOrderId}
            onChange={(e) => setFilterOrderId(e.target.value)}
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label htmlFor="startDateFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Start Date:</label>
          <input
            type="date"
            id="startDateFilter"
            className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={filterStartDate}
            onChange={(e) => setFilterStartDate(e.target.value)}
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label htmlFor="endDateFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-200">End Date:</label>
          <input
            type="date"
            id="endDateFilter"
            className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={filterEndDate}
            onChange={(e) => setFilterEndDate(e.target.value)}
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Filter by Category:</label>
          <select
            id="categoryFilter"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
        <table className="min-w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-2">Order ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Paid</th>
              <th className="px-4 py-2">Delivered</th>
              <th className="px-4 py-2">Categories</th>
              <th className="px-4 py-2">Downloads</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} className={`border-b text-gray-900 dark:text-white ${order.status === 'cancelled' ? 'bg-red-50 dark:bg-red-900/20' : 'bg-white dark:bg-gray-800'}`}>
                  <td className="px-4 py-2 font-mono text-sm">{order._id}</td>
                  <td className="px-4 py-2">{order.user ? order.user.name : 'Guest'}</td>
                  <td className="px-4 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-2">₹{order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{order.isPaid ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-2">{order.isDelivered ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-2">
                    {order.orderItems && [...new Set(order.orderItems.map(item => item.category))].filter(Boolean).join(', ')}
                  </td>
                  <td className="px-4 py-2 relative">
                        <button onClick={() => setOpenDropdown(openDropdown === order._id ? null : order._id)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded">
                            Download
                        </button>
                        {openDropdown === order._id && (
                            <div className="absolute z-10 mt-2 w-48 bg-white dark:bg-gray-700 rounded-md shadow-lg">
                                <a href="#" onClick={() => handleDownload('invoice', order._id)} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">Invoice</a>
                                <a href="#" onClick={() => handleDownload('order-summary', order._id)} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">Order Summary</a>
                                <a href="#" onClick={() => handleDownload('packing-slip', order._id)} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">Packing Slip</a>
                                <a href="#" onClick={() => handleDownload('shipping-label', order._id)} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">Shipping Label</a>
                            </div>
                        )}
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    {order.status !== 'delivered' && order.status !== 'cancelled' && (
                      <button 
                        onClick={() => handleMarkAsDelivered(order._id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Mark as Delivered
                      </button>
                    )}
                    <button 
                      onClick={() => handleDeleteOrder(order._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-4">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;