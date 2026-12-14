import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
  <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="site-title">Home</Link>
      <nav className="site-nav">
        <Link to="/blog" className="site-nav-cta">Blog</Link>
        <Link to="/contact" className="site-nav-cta">Contact</Link>
      </nav>
    </div>
  </header>
);

export default Header;
