import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartProvider';
import api from '../api/axios';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [shippingAddress, setShippingAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedShippingAddress = localStorage.getItem('shippingAddress');
    const storedPaymentMethod = localStorage.getItem('paymentMethod');

    if (storedShippingAddress) {
      setShippingAddress(JSON.parse(storedShippingAddress));
    } else {
      navigate('/shipping'); // Redirect if no shipping address
    }

    if (storedPaymentMethod) {
      setPaymentMethod(JSON.parse(storedPaymentMethod));
    } else {
      navigate('/paymentmethod'); // Redirect if no payment method
    }
  }, [navigate]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  const shippingPrice = itemsPrice > 1000 ? 0 : 50; // Example: Free shipping over 1000
  const taxPrice = Number((0.15 * itemsPrice).toFixed(2)); // Example: 15% tax
  const totalPrice = Number(itemsPrice + shippingPrice + taxPrice);

  const placeOrderHandler = async () => {
    try {
      setLoading(true);
      const mappedOrderItems = cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.images[0], // Assuming images is an array and we take the first one
        price: item.price,
        product: item._id, // This is the crucial part
        category: item.category, // Include category
      }));

      const order = {
        orderItems: mappedOrderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      };

      if (paymentMethod === 'Cash on Delivery') {
        // For COD, the order is already created on the backend
        const { data } = await api.post('/api/orders', order); // Create order for COD
        clearCart();
        localStorage.removeItem('shippingAddress');
        localStorage.removeItem('paymentMethod');
        navigate(`/order/confirmation/${data._id}`); // Use data._id and correct route
      } else {
        // For online payment, first create a pending order in DB
        const { data: pendingOrderData } = await api.post('/api/orders', { ...order, isPaid: false });

        // Then create Razorpay order, linking it to the pending order
        const { data: { razorpayOrderId } } = await api.post('/api/orders/create-razorpay-order', {
          totalPrice,
          orderId: pendingOrderData._id, // Pass the Mongoose order ID
        });

        // Store pending order details and Razorpay order ID
        localStorage.setItem('pendingOrder', JSON.stringify({ ...order, _id: pendingOrderData._id, razorpayOrderId }));
        console.log('Pending order set in localStorage:', localStorage.getItem('pendingOrder'));
        localStorage.setItem('razorpayOrderId', razorpayOrderId);

        console.log('Navigating to payment with Razorpay Order ID:', razorpayOrderId);
        // Navigate to payment page
        navigate(`/payment/${razorpayOrderId}`);
      }
    } catch (err) {
      setLoading(false);
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  return (
    <div className="container section">
      <h2 className="section-title">Place Order</h2>
      {loading && <div>Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="order-summary">
        <h3>Shipping</h3>
        {shippingAddress ? (
          <p>
            <strong>Name:</strong> {shippingAddress.fullName}<br/>
            <strong>Mobile:</strong> {shippingAddress.mobileNumber}<br/>
            <strong>Address:</strong> {shippingAddress.flatHouseBuilding}, {shippingAddress.areaStreetVillage}, {shippingAddress.landmark && `${shippingAddress.landmark}, `}{shippingAddress.townCity}, {shippingAddress.state} - {shippingAddress.pincode}, {shippingAddress.country}
          </p>
        ) : (
          <p>No shipping address provided. <Link to="/shipping">Add Shipping Address</Link></p>
        )}

        <h3>Payment Method</h3>
        {paymentMethod ? (
          <p><strong>Method:</strong> {paymentMethod}</p>
        ) : (
          <p>No payment method selected. <Link to="/paymentmethod">Select Payment Method</Link></p>
        )}

        <h3>Order Items</h3>
        {cartItems.length === 0 ? (
          <p>Your cart is empty. <Link to="/">Go Shopping</Link></p>
        ) : (
          <div>
            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <img src={`http://localhost:5000${item.images[0]}`} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Qty: {item.qty}</p>
                  <p>Price: ₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <h3>Order Summary</h3>
        <p>Items: ₹{itemsPrice.toFixed(2)}</p>
        <p>Shipping: ₹{shippingPrice.toFixed(2)}</p>
        <p>Tax: ₹{taxPrice.toFixed(2)}</p>
        <p><strong>Total: ₹{totalPrice}</strong></p>

        <button
          type="button"
          className="btn btn-primary"
          disabled={cartItems.length === 0 || !shippingAddress || !paymentMethod}
          onClick={placeOrderHandler}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
