import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import capabilityImg from "../../image/BUS2.jpg"; 
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import capabilityImg from "/image/BUS2.jpg";


import "./AlithiyaBlueCapabilities.css";

const AlithiyaBlueCapabilities = () => {

    return(
       <>
         <section
             className="clinical-header-section"
             style={{ backgroundImage: `url(${headerBg})` }}
           >
             <div className="clinical-header-overlay">
               <h1 className="clinical-header-title">Aliyhiya Blue Capabilities</h1>
               <div className="clinical-header-breadcrumb">
                 Home <span className="divider">/</span> <span>Business Model</span>
               </div>
             </div>
           </section>

            {/* Main Capabilities Section */}
      <section className="capabilities-section">
        <div className="capabilities-container">
          {/* Left: Bullet Points */}
          <div className="capabilities-content">
            <ul>
              <li>Commissioning and Qualifying of a Clean room(s), including start-up of production</li>
              <li>Research and Discovery</li>
              <li>New Product Introduction</li>
              <li>Product/Process Development</li>
              <li>Quality Assurance Engineering</li>
              <li>Regulatory Compliance</li>
              <li>Process and Product Transfers</li>
              <li>Validation/Verification (IQ,OQ,PQ) Processes</li>
              <li>Process, Product, Equipment and Software Validations</li>
              <li>Process Control Automation</li>
              <li>Commissioning and Qualifying of a clean room(s)</li>
              <li>Quality Systems Validation Packaging & Labeling Engineering</li>
              <li>SOW Project Based Work-RFP, RFI, RFQ, RFx Management</li>
              <li>Training and Consulting in Lean/Six Sigma Methodologies</li>
              <li>Reliable IT Business/Operations Support</li>
              <li>International Capabilities</li>
              <li>Supply Chain Planning</li>
            </ul>
          </div>

          {/* Right: Image */}
          <div className="capabilities-image">
            <img src={capabilityImg} alt="Capabilities" />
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

export default AlithiyaBlueCapabilities;
