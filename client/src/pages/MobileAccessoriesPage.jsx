import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';

const MobileAccessoriesPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products?category=Mobile Accessories');
        setProducts(data.products);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="container section"><p>Loading mobile accessories...</p></div>;
  }

  if (error) {
    return <div className="container section"><p className="text-red-500">Error: {error}</p></div>;
  }

  return (
    <div>
      <Hero page="/mobile-accessories" />
      <div style={{ backgroundColor: 'var(--warm-white)', padding: '0.5rem 0', width: '100%' }}>
        <p style={{ textAlign: 'center', fontWeight: 'bold', color: 'var(--text-dark)' }}>
          Mobile Accessories by Star Hash services Mobile no:- +91 9368185424
        </p>
      </div>
      <div className="container section">
        <h1 className="section-title">Mobile Accessories</h1>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileAccessoriesPage;
