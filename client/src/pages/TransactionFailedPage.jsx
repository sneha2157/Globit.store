import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const TransactionFailedPage = () => {
  const location = useLocation();
  const { transactionDetails } = location.state || {};

  return (
    <div className="container section text-center">
      <h2 className="section-title text-danger">Transaction Failed!</h2>
      <p className="lead">Unfortunately, your payment could not be processed.</p>
      {transactionDetails && (
        <div className="card p-4 mt-4 mx-auto" style={{ maxWidth: '500px' }}>
          <h4 className="card-title">Transaction Details</h4>
          <ul className="list-group list-group-flush">
            {transactionDetails.orderId && (
              <li className="list-group-item"><strong>Order ID:</strong> {transactionDetails.orderId}</li>
            )}
            {transactionDetails.paymentId && (
              <li className="list-group-item"><strong>Payment ID:</strong> {transactionDetails.paymentId}</li>
            )}
            {transactionDetails.message && (
              <li className="list-group-item"><strong>Reason:</strong> {transactionDetails.message}</li>
            )}
            {/* Add more details as needed */}
          </ul>
        </div>
      )}
      <p className="mt-4">
        Please try again or contact support if the issue persists.
      </p>
      <Link to="/cart" className="btn btn-primary mt-3">Back to Cart</Link>
    </div>
  );
};

export default TransactionFailedPage;
