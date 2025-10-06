import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { saveAs } from 'file-saver';

const OrderDetail = () => {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [returnReason, setReturnReason] = useState('');

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get(`/api/orders/${orderId}`, config);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(
          err.response && err.response.data.message
            ? err.response.data.message
            : err.message
        );
        setLoading(false);
      }
    };

    if (userInfo) {
      fetchOrder();
    }
  }, [orderId, userInfo]);

  const handleDownloadInvoice = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
        responseType: 'blob',
      };
      const { data } = await axios.get(`/api/documents/invoice/${orderId}`, config);
      saveAs(data, `invoice-${orderId}.pdf`);
    } catch (err) {
      alert('Error downloading invoice');
    }
  };

  const navigate = useNavigate(); // Need to import useNavigate

  const handleCancelOrder = () => {
    navigate(`/orders/${orderId}/cancel`);
  };

  const handleReturnOrExchange = () => {
    setShowReturnModal(true);
  };

  const handleModalCheckboxChange = (itemId) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const submitReturnRequest = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.post(
        '/api/returns-exchanges',
        {
          orderId,
          items: selectedItems,
          reason: returnReason,
        },
        config
      );
      setShowReturnModal(false);
      // Optionally, refresh order details or show a success message
    } catch (error) {
      console.error('Error submitting return request:', error);
      // Handle error display
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8">Error: {error}</div>;
  }

  if (!order) {
    return <div className="container mx-auto px-4 py-8">Order not found.</div>;
  }

  const canCancel = order.status === 'pending' || order.status === 'confirmed';
  const canReturn = order.status === 'delivered'; // Assuming 'delivered' for return

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Order Details</h1>
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Order ID</h2>
            <p>{order._id}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Order Date</h2>
            <p>{new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Total Amount</h2>
            <p>₹{order.totalPrice.toFixed(2)}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Order Status</h2>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {order.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Order Items</h2>
            {order.orderItems.map((item) => (
              <div key={item.product} className="flex items-center border-b py-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                <div className="flex-grow">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p>Qty: {item.qty}</p>
                  <p>Size: {item.size}</p>
                  <p>Color: {item.color}</p>
                </div>
                <p className="font-semibold">₹{(item.qty * item.price).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            <button
                onClick={handleDownloadInvoice}
                className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 mb-4"
              >
                Download Invoice
              </button>
            {canCancel && (
              <button
                onClick={handleCancelOrder}
                className="w-full bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 mb-4"
              >
                Cancel Order
              </button>
            )}
            {canReturn && (
              <button
                onClick={handleReturnOrExchange}
                className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Return / Exchange
              </button>
            )}
            {!canCancel && !canReturn && (
              <p className="text-gray-500">No actions available for this order's status.</p>
            )}
          </div>
        </div>
      </div>

      {showReturnModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-6">Return / Exchange Request</h2>
            <p className="mb-4">Select the items you want to return or exchange:</p>
            <div className="space-y-4 mb-6">
              {order.orderItems.map((item) => (
                <div key={item.product} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`item-${item.product}`}
                    checked={selectedItems.includes(item.product)}
                    onChange={() => handleModalCheckboxChange(item.product)}
                    className="mr-3"
                  />
                  <label htmlFor={`item-${item.product}`} className="flex-grow">{item.name} (Qty: {item.qty})</label>
                </div>
              ))}
            </div>
            <textarea
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              placeholder="Please provide a reason for the return/exchange..."
              className="w-full p-2 border rounded-md mb-6"
              rows="4"
            ></textarea>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowReturnModal(false)}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={submitReturnRequest}
                className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;