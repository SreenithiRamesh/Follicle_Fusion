import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
    <Link to="/" className="text-2xl font-bold">Follicle Fusion</Link>
    <div className="space-x-6">
      <Link to="/">Home</Link>
      <Link to="/blog">Blog</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
         <li><a href="#services">How it works?</a></li>
              <li><a href="#analysis">What you get?</a></li>
             
    </div>
  </nav>
);

export default Navbar;
