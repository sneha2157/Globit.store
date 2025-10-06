import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';

const CancelOrderPage = () => {
  const { id: orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { userInfo } = useSelector((state) => state.auth);

  const createRipple = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
      ripple.remove();
    });
  };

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

  const handleCancelSubmit = async (e) => {
    e.preventDefault();
    createRipple(e);
    if (!confirmed) {
      toast.error('Please confirm you want to cancel this order.');
      return;
    }
    if (!reason) {
      toast.error('Please select a cancellation reason.');
      return;
    }

    try {
      setSubmitting(true);
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.post(`/api/orders/${orderId}/cancel`, { reason, note }, config);
      toast.success('Order cancelled successfully.');
      navigate(`/orders/${orderId}`); // Redirect to order details page
    } catch (err) {
      toast.error(
        err.response && err.response.data.message
          ? err.response.data.message
          : err.message
      );
      setSubmitting(false);
    }
  };

  const handleGoBack = (e) => {
    createRipple(e);
    navigate(-1);
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error}</div>;
  }

  if (!order) {
    return <div className="flex justify-center items-center min-h-screen">Order not found.</div>;
  }

  const canCancel = order.status === 'pending' || order.status === 'confirmed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-lg">
        <h2 className="mt-6 text-center text-4xl font-extrabold text-white">
          Cancel Order
        </h2>
        <p className="mt-2 text-center text-lg text-gray-400">
          Order ID: <span className="font-medium text-indigo-400">{order._id}</span>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white/10 backdrop-blur-lg py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/20">
          {!canCancel ? (
            <div className="rounded-md bg-red-500/20 p-4 border border-red-500/30">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-300">Cannot Cancel Order</h3>
                  <div className="mt-2 text-sm text-red-400">
                    <p>This order is already <span className="font-medium">{order.status}</span>. Cancellation is only allowed for pending or confirmed orders.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCancelSubmit} className="space-y-8">
              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-gray-300">
                  Reason for Cancellation
                </label>
                <div className="mt-1">
                  <select
                    id="reason"
                    name="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    required
                    className="appearance-none block w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md shadow-sm placeholder-gray-400 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="" className="bg-gray-800">Select a reason</option>
                    <option value="Ordered by mistake" className="bg-gray-800">Ordered by mistake</option>
                    <option value="Found cheaper elsewhere" className="bg-gray-800">Found cheaper elsewhere</option>
                    <option value="Change of mind" className="bg-gray-800">Change of mind</option>
                    <option value="Other" className="bg-gray-800">Other</option>
                  </select>
                </div>
              </div>

              {reason === 'Other' && (
                <div>
                  <label htmlFor="note" className="block text-sm font-medium text-gray-300">
                    Please specify
                  </label>
                  <div className="mt-1">
                    <textarea
                      id="note"
                      name="note"
                      rows="3"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md shadow-sm placeholder-gray-400 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Enter your reason here..."
                    ></textarea>
                  </div>
                </div>
              )}

              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="confirmCancellation"
                    name="confirmCancellation"
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 bg-gray-700 border-gray-600 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="confirmCancellation" className="font-medium text-gray-300">
                    I confirm I want to cancel this order.
                  </label>
                  <p className="text-gray-400">This action cannot be undone.</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6">
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="button"
                >
                  <span className="button-text">Go Back</span>
                </button>
                <button
                  type="submit"
                  disabled={!confirmed || submitting}
                  className="button"
                >
                  <span className="button-text">
                    {submitting ? 'Cancelling...' : 'Confirm Cancellation'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CancelOrderPage;
