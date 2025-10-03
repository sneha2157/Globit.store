import React, { useState, useEffect } from 'react';
import axios from '../api/axios'; // Use custom axios instance
import ProductCard from './ProductCard';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [heading, setHeading] = useState('Our Products'); // Default heading

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products
        const { data: productsData } = await axios.get('/api/products');
        setProducts(productsData);

        // Fetch homepage content
        const { data: contentData } = await axios.get('/api/homepage-content');
        if (contentData && contentData.productSectionHeading) {
          setHeading(contentData.productSectionHeading);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="section products" id="products">
      <div className="container">
        <h2 className="section-title">{heading}</h2>
        
        <div className="products-grid" id="productsGrid">
          {Array.isArray(products) && products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
