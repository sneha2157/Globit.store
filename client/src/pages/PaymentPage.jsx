import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useUser } from '../context/UserProvider';

const PaymentPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useUser();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [razorpayKey, setRazorpayKey] = useState(null); // State for Razorpay Key

  useEffect(() => {
    const storedPendingOrder = localStorage.getItem('pendingOrder');
    const storedRazorpayOrderId = localStorage.getItem('razorpayOrderId');

    if (!userInfo) {
      navigate('/login');
      return;
    }

    const fetchOrderAndKey = async () => {
      setLoading(true);
      try {
        let currentOrder = null;
        let currentRazorpayOrderId = null;

        if (storedPendingOrder && storedRazorpayOrderId) {
          currentOrder = JSON.parse(storedPendingOrder);
          currentRazorpayOrderId = storedRazorpayOrderId;
          setOrder(currentOrder);
        } else {
          // Fallback to fetching from API if not in localStorage (e.g., direct access to /payment/:orderId)
          const { data: orderData } = await axios.get(`/api/orders/${orderId}`);
          setOrder(orderData);
          currentOrder = orderData;
          currentRazorpayOrderId = orderData.razorpay.orderId; // Assuming orderData has this if fetched
        }

        // Fetch Razorpay Key
        const { data: { keyId } } = await axios.get('/api/config/razorpay');
        setRazorpayKey(keyId); // Store key in state

        // Check if Razorpay script is loaded
        if (window.Razorpay) {
          setSdkReady(true);
        } else {
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = () => {
            setSdkReady(true);
          };
          document.body.appendChild(script);
        }
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };

    fetchOrderAndKey();
  }, [orderId, userInfo, navigate]);

  const handlePayment = async () => {
    if (!sdkReady || !order || !window.Razorpay || !razorpayKey) {
      alert('Razorpay SDK not loaded. Please wait or refresh.');
      return;
    }

    const options = {
      key: razorpayKey, // Use key from state
      amount: order.totalPrice * 100,
      currency: 'INR',
      name: 'Litjar',
      description: 'Test Transaction',
      order_id: orderId, // Use the orderId from useParams, which is now the razorpayOrderId
      handler: async function (response) {
        try {
          const { data } = await axios.post('/api/orders/verify-payment', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderItems: order.orderItems,
            shippingAddress: order.shippingAddress,
            paymentMethod: order.paymentMethod,
            itemsPrice: order.itemsPrice,
            taxPrice: order.taxPrice,
            shippingPrice: order.shippingPrice,
            totalPrice: order.totalPrice,
          });
          alert('Payment Successful!');
          localStorage.removeItem('pendingOrder');
          localStorage.removeItem('razorpayOrderId');
          localStorage.removeItem('shippingAddress');
          localStorage.removeItem('paymentMethod');
          navigate(`/order/${data._id}`);
        } catch (error) {
          const transactionDetails = {
            orderId: orderId,
            paymentId: response.razorpay_payment_id || 'N/A',
            message: error.response && error.response.data.message ? error.response.data.message : error.message,
          };
          navigate('/transaction-failed', { state: { transactionDetails } });
        }
      },
      prefill: {
        name: userInfo.name,
        email: userInfo.email,
      },
      theme: {
        color: '#3399cc',
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on('modal.close', () => {
      // Check if payment was successful or not
      // If order.isPaid is false, it means payment was not successful
      // We can't rely on order.isPaid here as the order is not yet created in DB
      // Instead, we check if the pendingOrder is still in localStorage
      if (localStorage.getItem('pendingOrder')) {
        const transactionDetails = {
          orderId: orderId,
          message: 'Payment window closed by user.',
        };
        navigate('/transaction-failed', { state: { transactionDetails } });
      }
    });

    rzp.open();
  };

  if (loading) {
    return <div className="container section">Loading...</div>;
  }

  if (error) {
    return <div className="container section">Error: {error}</div>;
  }

  if (!order) {
    return <div className="container section">Order not found.</div>;
  }

  return (
    <div className="container section">
      <h2 className="section-title">Confirm & Pay</h2>
      <div className="order-summary">
        <h3>Order Summary</h3>
        <p><strong>Order ID:</strong> {order._id}</p>
        <p><strong>Total Amount:</strong> ₹{order.totalPrice.toFixed(2)}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
      </div>

      {order.isPaid ? (
        <div className="alert alert-success">Paid on {new Date(order.paidAt).toLocaleDateString()}</div>
      ) : order.paymentMethod === 'Cash on Delivery' ? (
        <div className="alert alert-info">Your order is placed. Please pay on delivery.</div>
      ) : (
        <button
          className="btn btn-primary"
          onClick={handlePayment}
          disabled={!sdkReady}
        >
          Pay with Razorpay
        </button>
      )}
    </div>
  );
};

export default PaymentPage;