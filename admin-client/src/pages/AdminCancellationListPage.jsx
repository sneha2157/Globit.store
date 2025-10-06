import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const AdminCancellationListPage = () => {
  const [cancellations, setCancellations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [adminNote, setAdminNote] = useState('');
  const [refundStatusToSet, setRefundStatusToSet] = useState('');

  const { adminInfo } = useSelector((state) => state.adminAuth);

  useEffect(() => {
    fetchCancellations();
  }, []);

  const fetchCancellations = async () => {
    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };
      const { data } = await axios.get('/api/admin/cancellations', config);
      setCancellations(data);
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

  const handleUpdateRefundStatus = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminInfo.token}`,
        },
      };
      await axios.post(
        `/api/admin/cancellations/${currentOrderId}/refund-status`,
        { refundStatus: refundStatusToSet, adminCancelNote: adminNote },
        config
      );
      toast.success('Refund status updated successfully.');
      setShowNoteModal(false);
      setAdminNote('');
      fetchCancellations(); // Re-fetch to update the list
    } catch (err) {
      toast.error(
        err.response && err.response.data.message
          ? err.response.data.message
          : err.message
      );
    }
  };

  const openNoteModal = (orderId, currentNote, statusToSet) => {
    setCurrentOrderId(orderId);
    setAdminNote(currentNote || '');
    setRefundStatusToSet(statusToSet);
    setShowNoteModal(true);
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading cancellations...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Cancellation Requests</h1>

      {cancellations.length === 0 ? (
        <p>No cancellation requests found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Refund Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cancelled Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cancellations.map((order) => (
                <tr key={order._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link to={`/order-detail/${order._id}`} className="text-blue-600 hover:underline">
                      {order._id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{order.user ? order.user.name : 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{order.cancellationReason}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.refundStatus === 'completed' ? 'bg-green-100 text-green-800' : order.refundStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}
                    >
                      {order.refundStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{new Date(order.cancelledAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {order.refundStatus === 'pending' && (
                      <>
                        <button
                          onClick={() => openNoteModal(order._id, order.adminCancelNote, 'completed')}
                          className="text-green-600 hover:text-green-900 mr-3"
                        >
                          Mark Refund Completed
                        </button>
                        <button
                          onClick={() => openNoteModal(order._id, order.adminCancelNote, 'failed')}
                          className="text-red-600 hover:text-red-900"
                        >
                          Mark Refund Failed
                        </button>
                      </>
                    )}
                    {order.refundStatus === 'none' && order.paymentMethod === 'COD' && (
                      <span className="text-gray-500">No refund needed (COD)</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Add Admin Note & Update Refund Status</h2>
            <textarea
              className="w-full p-2 border rounded-md mb-4"
              rows="4"
              placeholder="Add an administrative note (e.g., refund details, reason for failure)"
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
            ></textarea>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowNoteModal(false)}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateRefundStatus}
                className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCancellationListPage;