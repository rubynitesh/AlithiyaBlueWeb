import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";
// import workforceImg from "../../image/wfm.png";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import workforceImg from "/image/wfm.png";





import "./Workforce Management.css";

const WorkforceManagement = () => {

    return(
        <>
          <section
              className="clinical-header-section"
              style={{ backgroundImage: `url(${headerBg})` }}>
              <div className="clinical-header-overlay">
                <h1 className="clinical-header-title">Work Force Management</h1>
                <div className="clinical-header-breadcrumb">
                  Home <span className="divider">/</span> <span>Contact Center</span>
                </div>
              </div>
            </section>

              {/* Main Content Section */}
      <section className="workforce-section">
        <div className="workforce-container">
          {/* Left Content */}
          <div className="workforce-left">
            <p className="workforce-intro">
              Support Aspect ECM and Aspect ALM campaign management tools
            </p>

            <h3>System Support/Monitoring:</h3>
            <ul className="workforce-list">
              <li>Health Check routines for system health</li>
              <li>Monthly re-boots</li>
              <li>On call support for ALM</li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="workforce-right">
            <img
              src={workforceImg}
              alt="Workforce management team illustration"
              className="workforce-image"
            />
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

export default WorkforceManagement;