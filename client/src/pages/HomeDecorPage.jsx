import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection'; // Assuming a ProductSection component exists

const HomeDecorPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productSections, setProductSections] = useState([]);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        setLoading(true);
        // Fetch products for Home Decor category
        const { data: productsData } = await axios.get('/api/products?category=Home Decor');
        setProducts(productsData.products);

        // Fetch product sections
        const { data: sectionsData } = await axios.get('/api/product-sections');
        const filteredSections = sectionsData.filter(section =>
          section.pages.includes('Home Decor')
        );
        setProductSections(filteredSections);

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchPageData();
  }, []);

  if (loading) {
    return <div className="container section"><p>Loading home decor content...</p></div>;
  }

  if (error) {
    return <div className="container section"><p className="text-red-500">Error: {error}</p></div>;
  }

  return (
    <>
      <Hero />
      <div className="container section">
        <h1 className="section-title">Home Decor</h1>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>

      {productSections.map(section => (
        <ProductSection key={section._id} section={section} />
      ))}
    </>
  );
};

export default HomeDecorPage;
