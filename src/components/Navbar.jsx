import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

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

  return (
    <nav className={scrolled ? 'navbar active' : 'navbar'}>
      <div className="navbar-container container">
        <a href="/" className="navbar-logo" onClick={closeMobileMenu}>
          <span className="logo-text">THE GYM <span className="highlight">POD</span></span>
        </a>
        <div className="menu-icon" onClick={handleClick}>
          {click ? <FaTimes /> : <FaBars />}
        </div>
        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <a href="/" className="nav-links" onClick={closeMobileMenu}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="/locations" className="nav-links" onClick={closeMobileMenu}>
              Locations
            </a>
          </li>
          <li className="nav-item">
            <a href="/pricing" className="nav-links" onClick={closeMobileMenu}>
              Pricing
            </a>
          </li>
          <li className="nav-item">
            <a href="/franchise" className="nav-links" onClick={closeMobileMenu}>
              Franchise
            </a>
          </li>
          <li className="nav-btn">
            <a href="/download" className="btn btn-primary" onClick={closeMobileMenu}>
              Download App
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
