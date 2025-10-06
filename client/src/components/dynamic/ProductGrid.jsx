
import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import ProductCard from '../ProductCard';

const ProductGrid = ({ data }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data: selectedProducts } = await axios.get(`/api/products/byIds?ids=${data.productIds.join(',')}`);
        setProducts(selectedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    if (data.productIds && data.productIds.length > 0) {
        fetchProducts();
    }
  }, [data.productIds]);

  return (
    <div className="my-8">
      <h2 className="text-3xl font-bold text-center mb-4">{data.heading}</h2>
      <p className="text-xl text-center text-gray-600 mb-8">{data.subheading}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
