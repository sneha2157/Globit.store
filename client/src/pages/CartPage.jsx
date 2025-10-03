import React from 'react';
import { useCart } from '../context/CartProvider';
import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios'; // No longer needed here for direct order placement

const CartPage = () => {
  const { cartItems, addToCart, decreaseCart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

  // Removed handleCheckout logic for direct order placement
  const proceedToShipping = () => {
    navigate('/shipping');
  };

  return (
    <div className="container section">
      <h2 className="section-title">Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div>
          <p>Your cart is currently empty.</p>
          <Link to="/" className="btn btn-primary">Go Shopping</Link>
        </div>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item._id} className="cart-item">
              <img src={`http://localhost:5000${item.images[0]}`} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
              </div>
              <div className="cart-item-actions">
                <button onClick={() => decreaseCart(item)} className="btn btn-secondary">-</button>
                <span>{item.qty}</span>
                <button onClick={() => addToCart(item)} className="btn btn-secondary">+</button>
                <button onClick={() => handleRemove(item._id)} className="btn btn-danger"><i className='fas fa-trash'></i></button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <button className="btn btn-primary" onClick={proceedToShipping}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;