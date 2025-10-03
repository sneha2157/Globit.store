import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserProvider';

const AdminOrderListPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all, delivered, notDelivered
  const { userInfo } = useUser();

  const fetchOrders = async () => {
    setLoading(true);
    let url = 'http://localhost:5000/api/orders';
    if (filter === 'delivered') {
        url += '?isDelivered=true';
    } else if (filter === 'notDelivered') {
        url += '?isDelivered=false';
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.get(url, config);
      setOrders(data);
      setLoading(false);
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      fetchOrders();
    }
  }, [userInfo, filter]);

  const markDeliveredHandler = async (orderId) => {
    if (window.confirm('Mark this order as delivered?')) {
        try {
            const config = {
                headers: {
                Authorization: `Bearer ${userInfo.token}`,
                },
            };
            await axios.put(`http://localhost:5000/api/orders/${orderId}/deliver`, {}, config);
            fetchOrders(); // Refresh the list
        } catch (err) {
            setError('Could not update order');
        }
    }
  };

  return (
    <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>Orders</h2>
            <div>
                <select className="form-control" value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">All Orders</option>
                    <option value="delivered">Delivered</option>
                    <option value="notDelivered">Not Delivered</option>
                </select>
                <a href="http://localhost:5000/api/orders/export" className="btn btn-success ml-2" download>
                    <i className="fas fa-file-excel"></i> Export to Excel
                </a>
            </div>
        </div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{color: 'red'}}>{error}</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.user && order.user.name}</td>
                <td>{order.createdAt.substring(0, 10)}</td>
                <td>₹{order.totalPrice}</td>
                <td>{order.isPaid ? (order.paidAt ? order.paidAt.substring(0, 10) : 'Yes') : <i className='fas fa-times' style={{color: 'red'}}></i>}</td>
                <td>
                    {order.isDelivered ? (
                        order.deliveredAt ? order.deliveredAt.substring(0, 10) : 'Yes'
                    ) : (
                        <i className='fas fa-times' style={{color: 'red'}}></i>
                    )}
                </td>
                <td>
                  {/* Details button can be added later */}
                  {!order.isDelivered && (
                    <button className="btn btn-light btn-sm" onClick={() => markDeliveredHandler(order._id)}>
                      Mark as Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminOrderListPage;
