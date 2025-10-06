import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../api/axios';
import { useSelector } from 'react-redux';
import { saveAs } from 'file-saver';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

    if (userInfo && orderId) {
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

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading order details...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8 text-red-500">Error: {error}</div>;
  }

  if (!order) {
    return <div className="container mx-auto px-4 py-8">Order not found.</div>;
  }

  const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const orderTime = new Date(order.createdAt).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const estimatedDeliveryDate = new Date();
  estimatedDeliveryDate.setDate(estimatedDeliveryDate.getDate() + 5); // Example: 5 days from now
  const formattedDeliveryDate = estimatedDeliveryDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6 md:p-8">
        <h1 className="text-3xl font-bold text-green-600 mb-4">✅ Order Confirmed!</h1>

        {/* Order Summary */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
          <p><strong>Order ID:</strong> #{order._id} | {orderDate} {orderTime}</p>
          <p><strong>Total Paid:</strong> ₹{order.totalPrice.toFixed(2)} via {order.paymentMethod} ({order.isPaid ? 'Payment Successful' : 'COD Selected'})</p>
        </div>

        {/* Customer Information */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold mb-2">Customer Information</h2>
          <p><strong>Name:</strong> {order.user.name}</p>
          <p><strong>Email:</strong> {order.user.email}</p>
          <p><strong>Phone:</strong> {order.shippingAddress.mobileNumber}</p>
        </div>

        {/* Shipping Information */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold mb-2">Shipping Information</h2>
          <p><strong>Address:</strong> {order.shippingAddress.flatHouseBuilding}, {order.shippingAddress.areaStreetVillage}, {order.shippingAddress.landmark ? `${order.shippingAddress.landmark}, ` : ''}{order.shippingAddress.townCity}, {order.shippingAddress.state} - {order.shippingAddress.pincode}, {order.shippingAddress.country}</p>
          <p><strong>Shipping Method:</strong> Standard (Free)</p>
          <p><strong>Estimated Delivery:</strong> {formattedDeliveryDate}</p>
        </div>

        {/* Items Ordered */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold mb-2">Items Ordered</h2>
          {order.orderItems.map((item) => (
            <div key={item.product} className="flex items-center py-2">
              <img src={`http://localhost:5000${item.image}`} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p>Qty: {item.qty} x ₹{item.price.toFixed(2)} = ₹{(item.qty * item.price).toFixed(2)}</p>
                {/* Size/Color/Variant will go here if implemented */}
              </div>
            </div>
          ))}
        </div>

        {/* Next Steps / Status */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold mb-2">Next Steps</h2>
          <p><strong>Order Status:</strong> {order.isDelivered ? 'Delivered' : order.isPaid ? 'Confirmed & Paid' : 'Confirmed (Awaiting Payment)'}</p>
          <p>📧 A confirmation email has been sent to your inbox.</p>
          <p>📦 You will receive tracking info once your order is shipped.</p>
        </div>

        {/* Optional Additions */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={handleDownloadInvoice}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Download Invoice
          </button>
          <Link to="/order-history" className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
            Go to My Orders
          </Link>
          <Link to="/" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
            Continue Shopping
          </Link>
        </div>

        {/* Customer Support Contact Info */}
        <div>
          <p>Need help? Contact support@globit.com</p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
