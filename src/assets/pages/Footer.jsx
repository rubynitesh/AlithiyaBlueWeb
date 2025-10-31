import React from "react";
import "./footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-main">
        <div className="footer-section services">
          <h2>Services</h2>
         <div className="footer-services-columns">
            <ul>
                <li>Business Analyst</li>
                <li>Big Data</li>
                <li>Support</li>
                <li>Cloud</li>
            </ul>
            <ul>
                <li>JAVA</li>
                <li>ORACLE</li>
                <li>SAP</li>
                <li>DW/BI</li>
            </ul>
        </div>
        </div>
        <div className="footer-section quick-links">
          <h2>Quick Links</h2>
          <div className="footer-services-columns">
              <ul>
                <li>Time and Material</li>
                <li>Vastek Capabilities</li>
                <li>Clinical Services</li>
                 <li>R & D Engineering</li>
          </ul>
        <ul>
             <li>FDA Regulatory Affairs</li>
            <li>Computer System Validation</li>
            <li>Job Postings</li>
            <li>Contact</li>
        </ul>
        </div>
        </div>
        <div className="footer-section get-in-touch">
          <h2>Get in Touch</h2>
          <div className="footer-contact">
            <div>Alethiablue Tel DID : 6193780363</div>
            <div>Tel : +1 619-309-1454</div>
            <div>Fax : +1 (858) 810-0895</div>
            <div>Email : Info@alethiablue.com</div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="copyright">Copyright 2025 AlethiaBlue healthcare. All Right Reserved.
        </span>
        <div className="footer-social">
        <a href="https://www.facebook.com/pg/vastekinc/community/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook-f">
            <FaFacebookF />
          </i>
          
        </a>
        <a href="#" aria-label="Twitter">
          <i className="fab fa-twitter">
            <FaTwitter />
          </i>
        </a>
        <a href="#" aria-label="LinkedIn">
          <i className="fab fa-linkedin-in">
              <FaLinkedinIn />
          </i>
        </a>
        <a href="#" aria-label="Mail">
          <i className="fas fa-envelope">
            <FaEnvelope />

          </i>
        </a>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
