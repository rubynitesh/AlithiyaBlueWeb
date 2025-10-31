// TopBar.jsx
import React from 'react';
import 'src\assets\components\topBar.css';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="topbar-container">
        
        {/* Social Icons (Left) */}
        <div className="topbar-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaEnvelope /></a>
        </div>

        {/* Get in Touch Button (Right) */}
        <div className="topbar-button">
          {/* <a href="#" className="btn topbar-btn">Get in Touch</a> */}
          <li><Link to="/get-in-tuch" className="btn topbar-btn">Get in Touch</Link></li>
        </div>

      </div>
    </div>

  );
};

export default TopBar;
