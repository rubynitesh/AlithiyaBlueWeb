import React from "react";
// Update the path to your actual background image
//  import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";

import "./QualityMonitoring.css";
const QualityMonitoring = () => {

    return(
        <>
         <section
             className="clinical-header-section"
             style={{ backgroundImage: `url(${headerBg})` }}
           >
             <div className="clinical-header-overlay">
               <h1 className="clinical-header-title">Quality Monitoring</h1>
               <div className="clinical-header-breadcrumb">
                 Home <span className="divider">/</span> <span>Contact Center</span>
               </div>
             </div>
           </section>

             {/* Main Content Section */}
      <section className="quality-content-section">
        <div className="quality-container">
          <p className="quality-intro">
            Support Aspect AQM and NICE quality monitoring tools
          </p>

          <div className="quality-columns">
            {/* Left Column */}
            <div className="quality-column">
              <h3>Administrative Services</h3>
              <ul>
                <li>Setting up agents in recording tool</li>
                <li>Creation of recording rules</li>
                <li>Monitoring agent recording for Voice and screen</li>
                <li>Troubleshooting not recording agents</li>
              </ul>
            </div>

            {/* Right Column */}
            <div className="quality-column">
              <h3>System Support/Monitoring</h3>
              <ul>
                <li>Health Check routines for system health</li>
                <li>On call support for AQM/NICE</li>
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

export default QualityMonitoring;