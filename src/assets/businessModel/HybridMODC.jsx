import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import globeImg from "../../image/Bus3.jpg"; 
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import globeImg from "/image/Bus3.jpg";

import "./HybridMODC.css";
const HybridMODC = () => {

    return(
       <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">Hybrid(MODC)</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Business Model</span>
              </div>
            </div>
          </section>

          {/* ===== Hybrid (MODC) Main Section ===== */}
      <section className="hybrid-modc-section">
        <div className="hybrid-modc-container">
          {/* Left Text Section */}
          <div className="hybrid-modc-text">
            <p>
              The relevance and success of the Offshore Development Center (ODC)
              has become the de-facto business model for the IT economy. This is
              apparent from the phenomenal growth rate of ODC’s which makes it a
              definite business proposition. At service provider’s end these
              teams are reserved exclusively for client’s projects and are
              exclusively trained to work in the client’s domain and technology
              area. Further, a relationship / process manual are compiled that
              reflects the standards, workflow, processes, methodologies and the
              escalation procedures which are to be adapted for the client’s ODC.
            </p>

            <ul>
              <li>Virtual extension of client’s operating environment in India</li>
              <li>Provides enormous cost benefits</li>
              <li>Exploits time zone advantage</li>
              <li>Allows focus on core competencies</li>
              <li>Facilitates dedicated software teams with long term focus</li>
            </ul>
          </div>

          {/* Right Image Section */}
          <div className="hybrid-modc-image">
            <img src={globeImg} alt="Hybrid MODC" />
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

export default HybridMODC;