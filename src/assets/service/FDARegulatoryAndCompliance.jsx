import React from 'react'
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import regulatoryImg from "../../image/FDA.jpg"; // <-- add your actual image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import regulatoryImg from "/image/FDA.jpg"; // <-- add your actual image path

import "./FDARegulatoryAndCompliance.css";

const FDARegulatoryAndCompliance = () => {
  return (
    <>
       <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">FDA Regulatory and Compliance</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Service</span>
             </div>
           </div>
         </section>

          {/* New Section: Regulatory Affairs */}
      <section className="regulatory-section">
        <div className="regulatory-container">
          {/* Left Content */}
          <div className="regulatory-content">
            <p>
              The laws and regulations that govern pharmaceutical and medical
              product industry are both vast and complicated.
            </p>
            <p>
              Vastek has the expertise and provides services in the following
              areas.
            </p>

            <ul className="regulatory-list">
              <li>Investigation New Drug Application (IND)</li>
              <li>New Drug Application (NDA)</li>
              <li>Common Technical Document Summary</li>
              <li>
                510 (K) Premarket Notification (Traditional, Abbreviated, Special, De Novo)
              </li>
              <li>PreMarket Approval (PMA)</li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="regulatory-image">
            <img src={regulatoryImg} alt="Regulatory Affairs" />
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

export default FDARegulatoryAndCompliance
