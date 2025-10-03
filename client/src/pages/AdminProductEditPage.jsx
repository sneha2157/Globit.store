import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../context/UserProvider';

const AdminProductEditPage = () => {
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useUser();

    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [originalPrice, setOriginalPrice] = useState(0);
    const [image, setImage] = useState('');
    const [badge, setBadge] = useState('');
    const [features, setFeatures] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [rating, setRating] = useState(0);

    useEffect(() => {
        if (productId) {
            const fetchProduct = async () => {
                const { data } = await axios.get(`http://localhost:5000/api/products/${productId}`);
                setName(data.name);
                setPrice(data.price);
                setOriginalPrice(data.originalPrice);
                setImage(data.image);
                setBadge(data.badge);
                setFeatures(data.features.join(','));
                setCountInStock(data.countInStock);
                setRating(data.rating);
            };
            fetchProduct();
        }
    }, [productId]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            const productData = {
                name, price, originalPrice, image, badge, features: features.split(','), countInStock, rating
            };

            if (productId) {
                await axios.put(`http://localhost:5000/api/products/${productId}`, productData, config);
            } else {
                await axios.post(`http://localhost:5000/api/products`, productData, config);
            }
            navigate('/admin/dashboard/products');
        } catch (error) {
            console.error('Error saving product', error);
        }
    };

    return (
        <div>
            <Link to="/admin/dashboard/products" className="btn btn-light my-3">Go Back</Link>
            <h2>{productId ? 'Edit Product' : 'Create Product'}</h2>
            <form onSubmit={submitHandler} className="order-form-container" style={{maxWidth: '500px', margin: 'auto'}}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="price">Price</label>
                    <input type="number" id="price" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="originalPrice">Original Price</label>
                    <input type="number" id="originalPrice" className="form-control" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="image">Image</label>
                    <input type="text" id="image" className="form-control" value={image} onChange={(e) => setImage(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="badge">Badge</label>
                    <input type="text" id="badge" className="form-control" value={badge} onChange={(e) => setBadge(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="features">Features (comma separated)</label>
                    <input type="text" id="features" className="form-control" value={features} onChange={(e) => setFeatures(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="countInStock">Count In Stock</label>
                    <input type="number" id="countInStock" className="form-control" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="rating">Rating</label>
                    <input type="number" id="rating" className="form-control" value={rating} onChange={(e) => setRating(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary">{productId ? 'Update' : 'Create'}</button>
            </form>
        </div>
    );
};

export default AdminProductEditPage;
