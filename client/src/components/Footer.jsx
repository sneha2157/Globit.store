import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';

const Footer = () => {
  const [contactDetails, setContactDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const { data } = await axios.get('/api/contact-details');
        // Ensure email and phone are arrays for backward compatibility
        if (data && !Array.isArray(data.email)) {
          data.email = [data.email || ''];
        }
        if (data && !Array.isArray(data.phone)) {
          data.phone = [data.phone || ''];
        }
        setContactDetails(data);
      } catch (error) {
        console.error('Failed to fetch contact details:', error);
      }
    };
    fetchDetails();
  }, []);

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <Link to="/">
                <div className="logo-icon">GB</div>
                <div className="logo-text">GloBit</div>
              </Link>
            </div>
            <p className="footer-description">Your one-stop shop for festive and home decor.</p>
            {contactDetails && (
              <div className="social-links">
                {contactDetails.facebook && <a href={contactDetails.facebook} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-facebook-f"></i></a>}
                {contactDetails.twitter && <a href={contactDetails.twitter} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-twitter"></i></a>}
                {contactDetails.instagram && <a href={contactDetails.instagram} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-instagram"></i></a>}
                {contactDetails.linkedin && <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-linkedin-in"></i></a>}
              </div>
            )}
          </div>
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/" className="footer-link">Products</Link> {/* Should ideally link to products page/section */}
              <Link to="/about" className="footer-link">About Us</Link> {/* Assuming an about page might exist */}
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="footer-heading">Contact Us</h4>
            {contactDetails ? (
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{contactDetails.address}</span>
                </div>
                {contactDetails.email.map((email, index) => (
                  <div key={`email-${index}`} className="contact-item">
                    <i className="fas fa-envelope"></i>
                    <a href={`mailto:${email}`} className="footer-link">{email}</a>
                  </div>
                ))}
                {contactDetails.phone.map((phone, index) => (
                  <div key={`phone-${index}`} className="contact-item">
                    <i className="fas fa-phone-alt"></i>
                    <a href={`tel:${phone}`} className="footer-link">{phone}</a>
                  </div>
                ))}
              </div>
            ) : (
              <p>Loading contact info...</p>
            )}
          </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; 2025 GloBit. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;