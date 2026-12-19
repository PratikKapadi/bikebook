import React from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import './Footer.css'; // For additional custom styles
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        {/* Website name */}
        <h5 className="mb-3">BikeBook.com</h5>

        {/* Horizontal Line */}
        <hr className="my-3" style={{ width: '100px', margin: '0 auto', borderColor: '#ccc' }} />

        {/* Connect Us On */}
        <p className="mt-3">Connect Us On</p>

        {/* Social Icons */}
        <div className="d-flex flex-wrap justify-content-center gap-4 mb-4">
          <a href="https://facebook.com" className="text-light" aria-label="Facebook">
            <FaFacebook size={28} />
          </a>
          <a href="https://instagram.com" className="text-light" aria-label="Instagram">
            <FaInstagram size={28} />
          </a>
          <a href="https://whatsapp.com" className="text-light" aria-label="WhatsApp">
            <FaWhatsapp size={28} />
          </a>
          <a href="https://youtube.com" className="text-light" aria-label="YouTube">
            <FaYoutube size={28} />
          </a>
        </div>

        {/* Copyright Section */}
        <div className="small d-flex flex-wrap justify-content-center align-items-center gap-2">
          <span>Copyright &copy; 2024 All rights reserved</span>
          <span className="d-none d-sm-inline">|</span>
          <Link to='/visitor-agreement' className="text-light">Visitor Agreement</Link>
          <span>&amp;</span>
          <Link to='/privacy' className="text-light">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
