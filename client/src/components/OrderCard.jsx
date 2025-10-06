import React from 'react';
import { Link } from 'react-router-dom';

const OrderCard = ({ order }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500">Order ID</p>
          <p className="text-lg font-semibold text-gray-800">{order._id}</p>
        </div>
        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
          order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {order.status}
        </span>
      </div>
      <div className="mb-4">
        <p className="text-sm text-gray-500">Date</p>
        <p className="text-md text-gray-700">{new Date(order.createdAt).toLocaleDateString()}</p>
      </div>
      <div className="mb-6">
        <p className="text-sm text-gray-500">Total</p>
        <p className="text-xl font-bold text-gray-900">₹{order.totalPrice.toFixed(2)}</p>
      </div>
      <Link to={`/orders/${order._id}`} className="w-full block text-center bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 ease-in-out">
        View Details
      </Link>
    </div>
  );
};

export default OrderCard;
