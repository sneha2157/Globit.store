import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const query = useQuery();
  const keyword = query.get('keyword');

  useEffect(() => {
    if (keyword) {
      setLoading(true);
      axios.get(`/products?keyword=${keyword}`)
        .then(res => {
          if (Array.isArray(res.data.products)) {
            setProducts(res.data.products);
          } else {
            setProducts([]);
          }
          setLoading(false);
        })
        .catch(err => {
          setError(err.response?.data?.message || err.message);
          setProducts([]);
          setLoading(false);
        });
    }
  }, [keyword]);

  if (loading) {
    return <div className="container section"><p>Loading search results...</p></div>;
  }

  if (error) {
    return <div className="container section"><p className="text-red-500">Error: {error}</p></div>;
  }

  return (
    <div className="container section">
      <h1 className="text-2xl font-bold mb-4">Search Results for "{keyword}"</h1>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}