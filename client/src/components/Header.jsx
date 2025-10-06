import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartProvider';
import { useUser } from '../context/UserProvider';
import axios from '../api/axios';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const [dropdownActive, setDropdownActive] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const { cartItems } = useCart();
  const { userInfo, logout } = useUser();
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setSearchVisible(false);
        setSearchResults([]);
        setSearchQuery('');
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchContainerRef]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      setSearchLoading(true);
      const delayDebounceFn = setTimeout(() => {
        axios.get(`/products?keyword=${searchQuery}`)
          .then(res => {
            if (Array.isArray(res.data.products)) {
              setSearchResults(res.data.products);
            } else {
              setSearchResults([]);
            }
            setSearchLoading(false);
          })
          .catch(err => {
            console.error(err);
            setSearchResults([]);
            setSearchLoading(false);
          });
      }, 300);
      return () => clearTimeout(delayDebounceFn);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="header-left">
          <div className="logo">
            <Link to="/">
              <img src="/lg4.png" alt="GloBit Logo" className="logo-image" />
            </Link>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMenuActive(!menuActive)}>
            <i className={`fas ${menuActive ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        <nav className={`nav-menu ${menuActive ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuActive(false)}>Home</Link>
          <Link to="/home-decor" className="nav-link" onClick={() => setMenuActive(false)}>Home Decor</Link>
          <Link to="/mobile-accessories" className="nav-link" onClick={() => setMenuActive(false)}>Mobile Accessories</Link>
          <a href="#contact" className="nav-link" onClick={() => setMenuActive(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <div className="search-container" ref={searchContainerRef}>
            {searchVisible ? (
              <div className="search-form">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                  autoFocus
                />
                <button type="button" className="search-submit-btn">
                  <i className="fas fa-search"></i>
                </button>
              </div>
            ) : (
              <button onClick={() => setSearchVisible(true)} className="nav-link">
                <i className="fas fa-search"></i>
              </button>
            )}
            {searchVisible && (
              <div className="search-results">
                {searchLoading && <div className="search-result-item">Loading...</div>}
                {searchResults.length > 0 ? (
                  searchResults.map(product => (
                    <Link
                      key={product._id}
                      to={`/product/${product._id}`}
                      className="search-result-item"
                      onClick={() => {
                        setSearchVisible(false);
                        setSearchQuery('');
                        setSearchResults([]);
                      }}
                    >
                      <img src={`http://localhost:5000${product.images[0]}`} alt={product.name} />
                      <span>{product.name}</span>
                    </Link>
                  ))
                ) : (
                  !searchLoading && searchQuery.length > 2 && <div className="search-result-item">No results found.</div>
                )}
              </div>
            )}
          </div>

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
      </div>
    </header>
  );
};

export default Header;
