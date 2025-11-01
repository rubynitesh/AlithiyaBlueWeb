import React from 'react'

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import cleaningImage from "../../image/CleningValidation2.jpeg"; // replace with your actual image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import cleaningImage from "/image/CleningValidation2.jpeg"; // replace with your actual image path


import "./CleaningValidation.css"
const CleaningValidation = () => {
  return (
    <>
        <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">Cleaning Validation</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Service</span>
             </div>
           </div>
         </section>

          {/* ===== Cleaning Validation Section ===== */}
      <section className="cleaning-validation-section">
        <div className="cleaning-validation-container">
          {/* Left Text */}
          <div className="cleaning-validation-text">
            <p>
              A risk-based approach is followed for establishing an effective
              cleaning validation, including the development of policies, master
              plans and the appropriate content for each study to be performed
              incorporating critical quality attributes and critical process
              parameters and process control.
            </p>

            <p>Vastek Inc provides consulting services in the following areas:</p>

            <ul>
              <li>Cleaning Validation Regulatory Guidelines</li>
              <li>Cleaning Validation Methodology</li>
              <li>Worst Case Product Selection Matrix</li>
              <li>Analytical Development</li>
              <li>
                Visual Examination – Sampling, Swab Sampling, Rinse Sampling
              </li>
              <li>Analytical Testing and Reporting</li>
              <li>Cleaning Validation Sampling and Testing</li>
              <li>Qualification and Validation</li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="cleaning-validation-image">
            <img src={cleaningImage} alt="Cleaning Validation Process" />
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

export default CleaningValidation
