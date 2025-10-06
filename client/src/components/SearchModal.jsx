import { useState, useEffect } from 'react';
import axios from '../api/axios';
import ProductCard from './ProductCard';

export default function SearchModal({ closeModal }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length > 2) {
      setLoading(true);
      const delayDebounceFn = setTimeout(() => {
        axios.get(`/products?keyword=${query}`)
          .then(res => {
            console.log('Search results:', res.data);
            if (Array.isArray(res.data.products)) {
              setResults(res.data.products);
            } else {
              setResults([]);
            }
            setLoading(false);
          })
          .catch(err => {
            console.error(err);
            setResults([]);
            setLoading(false);
          });
      }, 500);
      return () => clearTimeout(delayDebounceFn);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-20">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="p-4 border-b">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            autoFocus
          />
        </div>
        <div className="p-4 max-h-96 overflow-y-auto">
          {loading && <p>Loading...</p>}
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {results.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            !loading && query.length > 2 && <p>No results found.</p>
          )}
        </div>
        <div className="p-4 border-t text-right">
          <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">Close</button>
        </div>
      </div>
    </div>
  );
}