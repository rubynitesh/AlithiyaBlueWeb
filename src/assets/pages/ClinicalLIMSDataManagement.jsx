import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";
// import limsImg from "../../image/clinical-data-management.png"; // Update with your actual image path

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import limsImg from "/image/clinical-data-management.png";

import "./ClinicalLIMSDataManagement.css";

const limsFeatures = [
  "Custom Designed Data Entry Screens",
  "Designed to mimic case report forms",
  "Case Report Form (CRF) Tracking",
  "Status progression from Received to Locked",
  "Rule-Based Edit Check Engine",
  "Customized rules find and flag incorrect data",
  "Automated execution of jobs as data entry is completed",
  "Data Query Generation and Tracking",
  "Flexible and Customized Reports",
  "Excel and PDF report formats"
];

const ClinicalLIMSDataManagement = () => {

  return(   
    <>
          <section
              className="clinical-header-section"
              style={{ backgroundImage: `url(${headerBg})` }}
            >
              <div className="clinical-header-overlay">
                <h1 className="clinical-header-title">Clinical/LIMS Data Management</h1>
                <div className="clinical-header-breadcrumb">
                  Home <span className="divider">/</span> <span>Life Science</span>
                </div>
              </div>
            </section>

          {/* New content section */}
      <section className="lims-main">
        <div className="lims-container">
          <div className="lims-row">
            <div className="lims-col lims-col-content">
              <div className="lims-desc">
                The data management team is allowing for secure and accurate collection and cleaning of the data from each study. This comprehensive tool provides functionality in the areas of study design, data entry, data clean-up, coding of terms, data changes, reporting, real-time web access, audit trail, and export of the clinical data for analysis purposes. Features include:
              </div>
              <ul className="lims-feature-list">
                {limsFeatures.map(feature => (
                  <li key={feature}>
                    <span className="lims-list-icon">
                      <svg width="19" height="19" fill="none" viewBox="0 0 19 19">
                        <circle cx="9.5" cy="9.5" r="7.5" fill="#fff" stroke="#1393bd" strokeWidth="1.5"/>
                        <path d="M6.7 10.2l2 2 3.5-3.5" stroke="#1273aa" strokeWidth="2" fill="none" strokeLinecap="round"/>
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lims-col lims-col-image">
              <img src={limsImg} alt="LIMS Data Management" />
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
export default ClinicalLIMSDataManagement;