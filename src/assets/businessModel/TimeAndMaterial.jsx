import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import teamImg from "../../image/bus1.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import teamImg from "/image/bus1.jpg"

import "./TimeAndMaterial.css";
const TimeAndMaterial = () => {

    return(
       <>
          <section
              className="clinical-header-section"
              style={{ backgroundImage: `url(${headerBg})` }}
            >
              <div className="clinical-header-overlay">
                <h1 className="clinical-header-title">Time & Material</h1>
                <div className="clinical-header-breadcrumb">
                  Home <span className="divider">/</span> <span>Business Model</span>
                </div>
              </div>
            </section>
             {/* ===== Time & Material Section ===== */}
      <section className="time-material-section">
        <div className="time-material-container">
          {/* Left Text Section */}
          <div className="time-material-text">
            <p>
              At times scope, specification and implementation plans of an
              engagement are not easy to define and specify at the outset. For
              such projects the effort estimation for all the elements and
              aspects of the project and for all stages is usually not possible
              right at the beginning.
            </p>
            <p>
              In such situation resource utilization based billing is done.
              There is a specific rate associated with each resource depending
              on the experience, skill, role etc. of the resource in the
              project. The effort is charged on this pre-agreed rate (hourly,
              weekly, monthly) until the project is delivered in its totality.
            </p>
          </div>

          {/* Right Image Section */}
          <div className="time-material-image">
            <img src={teamImg} alt="Time & Material" />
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

export default TimeAndMaterial;