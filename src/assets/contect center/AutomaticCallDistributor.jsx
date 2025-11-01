import React from "react";

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";



import "./AutomaticCallDistributor.css";

const AutomaticCallDistributor = () => {

    return(

        <>
              <section
                 className="clinical-header-section"
                 style={{ backgroundImage: `url(${headerBg})` }}
               >
                 <div className="clinical-header-overlay">
                   <h1 className="clinical-header-title">Automatic Call Distributor</h1>
                   <div className="clinical-header-breadcrumb">
                     Home <span className="divider">/</span> <span>Contact Center</span>
                   </div>
                 </div>
               </section>

                     {/* Main Content Section */}
      <section className="acd-content-section">
        <div className="acd-container">
          {/* Left Column */}
          <div className="acd-column">
            {/* Development Services */}
            <div className="acd-block">
              <h3>Development Services</h3>
              <h4>Call Center ACD:</h4>
              <ul>
                <li>Call control tables (CCT) Development</li>
              </ul>
            </div>

            {/* Administrative Services */}
            <div className="acd-block">
              <h3>Administrative Services</h3>
              <h4>Call Center ACD:</h4>
              <ul>
                <li>Aspect System Management Suite (ASMS) Administration</li>
                <li>Agent Administration</li>
                <li>System Administration</li>
                <li>Route Administration</li>
                <li>Hardware Administration</li>
              </ul>
            </div>

            {/* QA Services */}
            <div className="acd-block">
              <h3>QA Services</h3>
              <h4>Call Center ACD:</h4>
              <ul>
                <li>
                  Testing of CCT before release to production to ensure calls
                  land in the right agent group
                </li>
                <li>Testing of IPNIQ routing</li>
                <li>Testing ACD system configurations created using ASMS</li>
              </ul>
            </div>

            {/* System Support/Monitoring */}
            <div className="acd-block">
              <h3>System Support/Monitoring</h3>
              <ul>
                <li>ACD/UIP monitoring using RTR canvases and alerts</li>
                <li>Health Check routines for system health</li>
                <li>On-call support for ACD/UIP</li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="acd-column">
            {/* Development Services */}
            <div className="acd-block">
              <h3>UIP (Unified Integrated Platform)</h3>
              <ul>
                <li>IP based network inter queue (IPNIQ) development</li>
                <li>Advance Skill Based Routing (ASBR) development</li>
                <li>
                  RTR canvas development for real-time monitoring of contact
                  center
                </li>
              </ul>
            </div>

            {/* Administrative Services */}
            <div className="acd-block">
              <h3>UIP (Unified Integrated Platform)</h3>
              <ul>
                <li>Services Administration</li>
                <li>User Administration</li>
                <li>System Administration</li>
                <li>Disposition and Schedules Administration</li>
              </ul>
            </div>

            {/* QA Services */}
            <div className="acd-block">
              <h3>UIP (Unified Integrated Platform)</h3>
              <ul>
                <li>Testing of UIP created services</li>
                <li>Testing of IPNIQ routing</li>
                <li>Testing of ASBR routing</li>
              </ul>
            </div>

            {/* ACD Releases and Post Testing */}
            <div className="acd-block">
              <h3>ACD Releases and Post Release Testing</h3>
              <ul>
                <li>Change Management support</li>
                <li>
                  Call Center ACD CCT release and other system parameter
                  configuration at release time
                </li>
                <li>
                  Post release testing during off business as well as during
                  business hours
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

export default AutomaticCallDistributor;