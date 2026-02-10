// src/components/Footer/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-amber-300">
            Carfi <span className="text-amber-500">Perfume</span>
          </h1>
          <p className="mt-2 text-gray-400">
            Discover the best perfumes with us. Quality and fragrance guaranteed.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul>
            <li><Link to="/" className="hover:text-amber-500 transition">Home</Link></li>
            <li><Link to="/shop" className="hover:text-amber-500 transition">Shop</Link></li>
            <li><Link to="/about" className="hover:text-amber-500 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-amber-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Follow Us</h2>
          <div className="flex gap-4 text-amber-500">
            <a href="#" className="hover:text-amber-300 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-amber-300 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-amber-300 transition"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Carfi Perfume. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
