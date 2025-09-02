import React from 'react';
import './Header.css'; // Make sure this path is correct

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">Follicle Fusion</div>
      <nav>
        <ul className="nav-links">
          <li><a href="#services">How it works?</a></li>
          <li><a href="#analysis">What you get?</a></li>
          <li><a href="/login.html">Login</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

