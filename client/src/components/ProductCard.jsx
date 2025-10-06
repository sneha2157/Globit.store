import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartProvider';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const addToCartHandler = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    e.stopPropagation();
    addToCart(product);
    alert(`${product.name} added to cart`);
  };

  return (
    <Link to={`/product/${product._id}`} className='product-card card'>
      {product.specialTag && <div className="product-badge">{product.specialTag}</div>}
      <div className="product-image">
        {product.images && product.images.length > 0 ? (
          <img src={`http://localhost:5000${product.images[0]}`} alt={product.name} />
        ) : (
          <img src="/placeholder.jpg" alt={product.name} />
        )}
      </div>
      <div className="product-content">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            <i className="fas fa-star"></i>
            <span>{(product.rating || 0).toFixed(1)} ({product.numReviews || 0})</span>
          </div>
        </div>
        <div className="product-price">
          <span className="current-price">₹{product.price}</span>
          <span className="original-price">₹{product.originalPrice}</span>
        </div>
        <div className="product-actions">
          <button type="button" className="btn btn-primary select-btn" onClick={addToCartHandler}>Add to Cart</button>
          <button type="button" className="wishlist-btn" onClick={(e) => e.stopPropagation()}>
            <i className="far fa-heart"></i>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;