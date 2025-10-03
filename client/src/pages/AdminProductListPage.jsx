import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserProvider';
import { Link } from 'react-router-dom';

const AdminProductListPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all, delivered, notDelivered
  const { userInfo } = useUser();

  const fetchOrders = async () => {
    setLoading(true);
    let url = 'http://localhost:5000/api/products'; // Changed from /api/orders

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

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        await axios.delete(`http://localhost:5000/api/products/${id}`, config);
        fetchOrders(); // Refresh the list
      } catch (error) {
        console.error('Error deleting product', error);
      }
    }
  };

  return (
    <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>Products</h2>
            <Link to="/admin/dashboard/product/create" className="btn btn-primary">
                <i className="fas fa-plus"></i> Create Product
            </Link>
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
              <th>NAME</th>
              <th>PRICE</th>
              <th>BADGE</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(product => (
              <tr key={product._id}>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.badge}</td>
                <td>
                  <Link to={`/admin/dashboard/product/${product._id}/edit`}>
                    <button className="btn btn-light btn-sm">
                      <i className="fas fa-edit"></i>
                    </button>
                  </Link>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteHandler(product._id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminProductListPage;
