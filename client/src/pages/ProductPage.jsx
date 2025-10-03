import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../api/axios'; // Use custom axios instance
import { useUser } from '../context/UserProvider';
import { useCart } from '../context/CartProvider'; // Import useCart

const ProductPage = () => {
  const { id } = useParams();
  const { userInfo } = useUser();
  const { addToCart } = useCart(); // Get addToCart function
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const reviewSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      // The custom axios instance already includes the token
      await axios.post(`/api/products/${id}/reviews`, { rating, comment });
      setSuccess('Review submitted successfully!');
      setRating(0);
      setComment('');
      fetchProduct(); // Refetch product to show new review
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    // Optionally, show a confirmation message
    alert('Product added to cart!');
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container">
      <div className="product-page">
        <div className="product-page-gallery">
          <div className="main-image">
            <img src={`http://localhost:5000${product.images[selectedImage]}`} alt={product.name} />
          </div>
          <div className="thumbnail-images">
            {product.images.map((image, index) => (
              <img 
                key={index} 
                src={`http://localhost:5000${image}`} 
                alt={`${product.name} thumbnail ${index + 1}`} 
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)} 
              />
            ))}
          </div>
        </div>
        <div className="product-page-details">
          {product.specialTag && <div className="product-badge">{product.specialTag}</div>}
          <h1 className="product-page-name">{product.name}</h1>
          <div className="product-rating">
            <i className="fas fa-star"></i>
            <span>{(product.rating || 0).toFixed(1)} ({product.numReviews || 0} reviews)</span>
          </div>
          <div className="product-page-price">
            <span className="current-price">₹{product.price}</span>
            <span className="original-price">₹{product.originalPrice}</span>
          </div>
          <div className="product-page-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          {product.policy && (
            <div className="product-page-policy">
              <h3>Policy</h3>
              <p>{product.policy}</p>
            </div>
          )}
          {product.video && (
            <div className="product-page-video">
              <h3>Product Video</h3>
              <video src={`http://localhost:5000${product.video}`} controls className="w-full max-w-xs rounded"></video>
            </div>
          )}
          <div className="product-page-actions">
            <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Reviews</h2>
        {(product.reviews || []).length === 0 && <p>No reviews yet.</p>}
        <div>
          {(product.reviews || []).map(review => (
            <div key={review._id} className="review-card">
              <strong>{review.name}</strong>
              <div className="product-rating">
                <i className="fas fa-star"></i>
                <span>{review.rating}</span>
              </div>
              <p>{review.createdAt.substring(0, 10)}</p>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>

        <div className="review-form">
          <h2>Write a customer review</h2>
          {error && <p style={{color: 'red'}}>{error}</p>}
          {success && <p style={{color: 'green'}}>{success}</p>}
          {userInfo ? (
            <form onSubmit={reviewSubmitHandler}>
              <div className="form-group">
                <label>Rating</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)} required>
                  <option value="">Select...</option>
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Fair</option>
                  <option value="3">3 - Good</option>
                  <option value="4">4 - Very Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>
              <div className="form-group">
                <label>Comment</label>
                <textarea rows="3" value={comment} onChange={(e) => setComment(e.target.value)} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          ) : (
            <p>Please <a href="/login">log in</a> to write a review.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
