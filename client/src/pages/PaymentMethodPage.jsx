import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentMethodPage = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('PayPal'); // Default to PayPal

  useEffect(() => {
    // If there's no shipping address, redirect back to shipping
    if (!localStorage.getItem('shippingAddress')) {
      navigate('/shipping');
    }
  }, [navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    localStorage.setItem('paymentMethod', JSON.stringify(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="container section">
      <h2 className="section-title">Payment Method</h2>
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="paymentMethod"
              id="paypal"
              value="PayPal"
              checked={paymentMethod === 'PayPal'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <label className="form-check-label" htmlFor="paypal">
              PayPal or Credit Card
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="paymentMethod"
              id="cod"
              value="Cash on Delivery"
              checked={paymentMethod === 'Cash on Delivery'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <label className="form-check-label" htmlFor="cod">
              Cash on Delivery
            </label>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Continue
        </button>
      </form>
    </div>
  );
};

export default PaymentMethodPage;