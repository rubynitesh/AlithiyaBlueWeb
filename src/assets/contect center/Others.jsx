import React from "react";

// Update the path to your actual background image
//  import headerBg from "../../image/banner_img.jpg";
//  import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";

import "./Others.css"

const Others = () => {

    return(

        <>
           <section
              className="clinical-header-section"
              style={{ backgroundImage: `url(${headerBg})` }}
            >
              <div className="clinical-header-overlay">
                <h1 className="clinical-header-title">Others</h1>
                <div className="clinical-header-breadcrumb">
                  Home <span className="divider">/</span> <span>Contact Center</span>
                </div>
              </div>
            </section>

            {/* Services Section */}
      <section className="others-section">
        <div className="container">
          <div className="others-grid">
            {/* Left Column */}
            <div className="others-column">
              <h3>Project Management Services</h3>
              <ul>
                <li>Manage full SDLC</li>
                <li>Co-ordinate with vendors, customers and internal teams</li>
                <li>Manage post production support</li>
              </ul>
            </div>

            {/* Right Column */}
            <div className="others-column">
              <h3>Training Services</h3>
              <ul>
                <li>Class room training for all Aspect Products</li>
                <li>On-Site Training facility</li>
              </ul>
            </div>
          </div>

          {/* Other Capabilities Section */}
          <div className="others-capabilities">
            <h3>Other Capabilities</h3>
            <ul>
              <li>
                New Development QA and Sustenance QA for Aspect products (UIP,
                AQM, WFM)
              </li>
              <li>
                Virtual environment setup and testing for server, application and
                desktop virtualization using Citrix and VMware tools
              </li>
              <li>
                Localization testing for Spanish, Portuguese, French and Thai
              </li>
              <li>
                Proof of Concept (POC) validation, e.g. by adding new
                functionalities into the existing products
              </li>
              <li>Database design and testing services</li>
              <li>
                Third party system integration with Aspect system, and testing
              </li>
            </ul>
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

export default Others;