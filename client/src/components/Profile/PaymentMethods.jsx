import React from 'react';

const PaymentMethods = () => {
  return (
    <div>
      <h4>Payment Methods</h4>
      <p>You have no saved payment methods.</p>
      {/* Placeholder for adding new payment methods */}
      <button className="btn btn-primary" disabled>Add a New Method</button>
    </div>
  );
};

export default PaymentMethods;
