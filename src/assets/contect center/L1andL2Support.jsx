import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import "./L1andL2Support.css";

const L1andL2Support = () => {

    return(

        <>
         <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">L1 and L2 Support</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Contact Center</span>
              </div>
            </div>
          </section>

          {/* Support Section */}
      <section className="support-section">
        <div className="support-container">
          {/* L1 Support */}
          <div className="support-column">
            <h3 className="support-heading">L1 Support Services</h3>
            <ul className="support-list">
              <li>
                Work as a first line of defense for customers, using Aspect
                products (UIP, ACD, AQM, eWFM etc.)
              </li>
              <li>
                Log tickets with appropriate comments and analysis around the
                issue and assign a priority to issue.
              </li>
              <li>Update customer for the status of ticket</li>
              <li>
                Co-ordinate with L2/L3 team for the issue and help them in
                resolving
              </li>
            </ul>
          </div>

          {/* L2 Support */}
          <div className="support-column">
            <h3 className="support-heading">L2 Support Services</h3>
            <ul className="support-list">
              <li>
                Install Code Mod, Update Packages and Hot fixes on customer
                system as per the plan.
              </li>
              <li>Aspect version upgrade</li>
              <li>
                Perform post installation testing to ensure the good health of
                the system.
              </li>
              <li>Perform regular health checks of the systems</li>
              <li>
                Perform System re-boot as per the defined frequency.
              </li>
              <li>Provide 24x7 supports.</li>
            </ul>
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

export default L1andL2Support;