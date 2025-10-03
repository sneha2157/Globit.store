import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartProvider';
import { useUser } from '../context/UserProvider';
import axios from '../api/axios';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const [dropdownActive, setDropdownActive] = useState(false);
  const { cartItems } = useCart();
  const { userInfo, logout } = useUser();
  const [headers, setHeaders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchHeaders = async () => {
      try {
        const { data } = await axios.get('/api/admin/headers');
        setHeaders(data);
      } catch (error) {
        console.error('Error fetching headers:', error);
      }
    };

    fetchHeaders();
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const closeMenu = () => {
    setMenuActive(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <div className="logo-icon">GB</div>
            <div className="logo-text">GloBit</div>
          </Link>
        </div>

        <nav className={`nav-menu ${menuActive ? 'active' : ''}`} id="navMenu">
          {headers.map((header) => (
            <Link to={header.link} key={header._id} className="nav-link" onClick={closeMenu}>{header.text}</Link>
          ))}
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          <Link to="/features" className="nav-link" onClick={closeMenu}>Features</Link>
          <a href="/#products" className="nav-link" onClick={closeMenu}>Products</a>
          <a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
            <Link to="/cart" className="nav-link">
                <i className="fas fa-shopping-cart"></i>
                {cartItems.length > 0 && (
                    <span className='cart-badge'>{cartItems.reduce((acc, item) => acc + item.qty, 0)}</span>
                )}
            </Link>

            {userInfo ? (
                <div className="nav-link user-dropdown" onMouseEnter={() => setDropdownActive(true)} onMouseLeave={() => setDropdownActive(false)}>
                    <i className="fas fa-user"></i> {userInfo.name.split(' ')[0]}
                    {dropdownActive && (
                        <div className="dropdown-menu">
                            <Link to="/profile" className="dropdown-item">Profile</Link>
                            <Link to="/order-history" className="dropdown-item">Order History</Link>
                            {userInfo.isAdmin && (
                                <a href="http://localhost:5174/" className="dropdown-item">Admin Panel</a>
                            )}
                            <button onClick={handleLogout} className="dropdown-item">Logout</button>
                        </div>
                    )}
                </div>
            ) : (
                <Link to="/login" className="nav-link">Sign In</Link>
            )}
        </div>

        <button className="mobile-menu-btn" id="mobileMenuBtn" onClick={toggleMenu}>
          <i className={`fas ${menuActive ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </header>
  );
};

export default Header;