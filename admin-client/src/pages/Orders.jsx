import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/admin/orders');
      setOrders(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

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
      <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow rounded-lg">
        <table className="min-w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-2">Order ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Paid</th>
              <th className="px-4 py-2">Delivered</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} className="border-b bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <td className="px-4 py-2 font-mono text-sm">{order._id}</td>
                  <td className="px-4 py-2">{order.user ? order.user.name : 'Guest'}</td>
                  <td className="px-4 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-2">₹{order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-2">{order.isPaid ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-2">{order.isDelivered ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-2 space-x-2">
                    {!order.isDelivered && (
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
                <td colSpan="7" className="text-center py-4">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;