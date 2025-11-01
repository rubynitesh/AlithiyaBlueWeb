import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";


import "./InteractiveVoiceResponse.css";

const InteractiveVoiceResponse = () => {

    return(
        <>
          <section
              className="clinical-header-section"
              style={{ backgroundImage: `url(${headerBg})` }}
            >
              <div className="clinical-header-overlay">
                <h1 className="clinical-header-title">Interactive Voice Response</h1>
                <div className="clinical-header-breadcrumb">
                  Home <span className="divider">/</span> <span>contect center</span>
                </div>
              </div>
            </section>

             {/* IVR Services Section */}
      <section className="ivr-section">
        <div className="ivr-container">
          {/* Left Column */}
          <div className="ivr-column">
            <div className="ivr-box">
              <h3>Design Services</h3>
              <ul>
                <li>Design of complex Voice User Interfaces (VUI)</li>
                <li>Prompt Design</li>
                <li>Grammar Design</li>
                <li>Error Handling</li>
              </ul>
            </div>

            <div className="ivr-box">
              <h3>QA Services</h3>
              <ul>
                <li>Application Testing for both DTMF and Speech Inputs</li>
                <li>Global command (agent, main menu etc.) testing</li>
                <li>No input/OOG testing</li>
                <li>Backend failure Testing</li>
                <li>Grammar testing</li>
                <li>Can test English and Spanish languages.</li>
                <li>Load/Stress testing using Hammer Call Master</li>
              </ul>
            </div>

            <div className="ivr-box">
              <h3>System Support/Monitoring</h3>
              <ul>
                <li>Examines and improves how callers use IVR solution over time.</li>
                <li>Customer Behavioral intelligence analysis using ClickFox</li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="ivr-column">
            <div className="ivr-box">
              <h3>Development Services</h3>
              <ul>
                <li>Application Development using Aspect M3 Scripting</li>
                <li>Application Development using VoiceXML</li>
                <li>Application Development using Periphonics</li>
                <li>Nuance Voice Platform</li>
              </ul>
            </div>

            <div className="ivr-box">
              <h3>Application Tuning</h3>
              <ul>
                <li>Examines and improves how callers use IVR solution over time.</li>
                <li>Customer Behavioral intelligence analysis using ClickFox</li>
              </ul>
            </div>

            <div className="ivr-box">
              <h3>IVR Releases and Post Release Testing</h3>
              <ul>
                <li>Change Management support</li>
                <li>
                  Facilitating Customer Acceptance Testing and troubleshooting.
                </li>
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

export default InteractiveVoiceResponse;