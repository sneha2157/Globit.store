import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductSection from '../components/ProductSection';

const HomePage = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSections = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/product-sections');
        setSections(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product sections:', error);
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  return (
    <>
      <Hero />
      {loading ? (
        <div className="container section"><p>Loading products...</p></div>
      ) : (
        sections.map(section => (
          <ProductSection key={section._id} section={section} />
        ))
      )}
    </>
  );
};

export default HomePage;