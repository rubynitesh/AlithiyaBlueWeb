import React from 'react'
import "./ValidationEngineering.css"; // ✅ Make sure your CSS file is linked
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import validationImg from "../../image/validation1.jpg"; // 👉 replace with your actual image name/path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import validationImg from "/image/validation1.jpg"; // 👉 replace with your actual image name/path


const ValidationEngineering = () => {
  return (
     <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">Validation Engineering</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Service</span>
              </div>
            </div>
          </section>

           {/* ====== INTRO SECTION ====== */}
      <section className="validation-intro-section">
        <div className="validation-intro-container">
          {/* LEFT TEXT SIDE */}
          <div className="validation-intro-text">
            <p>
              Our team of Consultants at Vastek Inc. are experienced in Product
              Development, Quality, Manufacturing, Validation, Regulatory etc.
              guides companies through all aspects of U.S and EU regulatory
              compliance challenges. Our team has the expertise on regulations
              of various products, including food, drugs, devices and biologic
              products; through the entire product life cycle.
            </p>

            <h2>Quality / Manufacturing / Validation</h2>

            <p>
              Manufacturers must establish and follow quality systems to help
              ensure that their products consistently meet applicable
              requirements and specifications.
            </p>

            <p>
              Vastek provides consulting services in the following areas:
            </p>

            <ul>
              <li>
                Design and Development (Planning, Input, Output, Review,
                Verification, Validation, Transfer)
              </li>
              <li>Risk Management</li>
              <li>Usability Engineering</li>
              <li>Product Software</li>
              <li>Device Labeling</li>
              <li>
                Validation of Processes for Production and Service Provision
              </li>
              <li>Identification and Traceability</li>
              <li>Quality Audits</li>
            </ul>
          </div>

          {/* RIGHT IMAGE SIDE */}
          <div className="validation-intro-image">
            <img src={validationImg} alt="Validation Engineering" />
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
  )
}

export default ValidationEngineering
