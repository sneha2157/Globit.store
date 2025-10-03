import React from 'react';
import ProductCard from './ProductCard';

const ProductSection = ({ section }) => {
  if (!section || !section.products || section.products.length === 0) {
    return null; // Don't render the section if it has no products
  }

  return (
    <section className="section products">
      <div className="container">
        <h2 className="section-title">{section.title}</h2>
        <div className="products-grid">
          {section.products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
