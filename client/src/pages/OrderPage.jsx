import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const OrderPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/orders/${id}`);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="container section">Loading order details...</div>;
  }

  if (error) {
    return <div className="container section">Error: {error}</div>;
  }

  if (!order) {
    return <div className="container section">Order not found.</div>;
  }

  return (
    <div className="container section">
      <h2 className="section-title">Order Details</h2>
      <p><strong>Order ID:</strong> {order._id}</p>
      <p><strong>User:</strong> {order.user.name} ({order.user.email})</p>
      <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
      <p><strong>Total Price:</strong> ₹{order.totalPrice.toFixed(2)}</p>

      <h3>Shipping Address:</h3>
      <p>{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>

      <h3>Payment Method:</h3>
      <p>{order.paymentMethod}</p>

      <h3>Order Items:</h3>
      {order.orderItems.length === 0 ? (
        <p>Order is empty</p>
      ) : (
        <div>
          {order.orderItems.map(item => (
            <div key={item.product} className="cart-item">
              <img src={`https://placehold.co/80x80/FF6B35/FFFFFF?text=${encodeURIComponent(item.name)}`} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Qty: {item.qty}</p>
                <p>Price: ₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
