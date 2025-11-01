import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
//  import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";


import "./Dialer.css";


const Dialer = () => {

    return(

        <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">Dialer</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Contact Center</span>
              </div>
            </div>
          </section>

          {/* Main Content Section */}
      <section className="dialer-content-section">
        <div className="dialer-container">
          <p className="dialer-intro">
            Support Aspect Conversational and Aspect UIP dialers
          </p>

          <div className="dialer-columns">
            {/* Left Column */}
            <div className="dialer-column">
              <h3>Administrative Services</h3>
              <ul>
                <li>Outbound services administration</li>
                <li>Table administration</li>
              </ul>
            </div>

            {/* Right Column */}
            <div className="dialer-column">
              <h3>System Support/Monitoring</h3>
              <ul>
                <li>Health Check routines for system health</li>
                <li>Monthly re-boots</li>
                <li>On call support for Dialer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

        {/* Prosperity Section */}
              <section
                className="prosperity-section"
                style={{ backgroundImage: `url(${prosperityBg})` }}
              >
                <div className="prosperity-content">
                  <div>
                    <h2 className="prosperity-title">Our expertise, your prosperity.</h2>
                    <div className="prosperity-desc">
                      Enhancing Customer Relationships via Technology Solutions.
                    </div>
                  </div>
                  <a href="/contact" className="prosperity-contact-btn">
                    CONTACT US <span style={{fontSize: "1.2em", marginLeft: "6px"}}>→</span>
                  </a>
                </div>
              </section>

        </>
    );
};

export default Dialer;