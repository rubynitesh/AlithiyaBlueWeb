import React from "react";
import "./ClinicalStrategyDevelopment.css";
// import headerBg from "../../image/banner_img.jpg";
// import strategyImg from "../../image/Clinical-Strategy.png";
// import prosperityBg from "../../image/cta_img.jpg";

import strategyImg from "/image/Clinical-Strategy.png";
import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";

const leftList = [
  "Protocol",
  "Patient Consent Form",
  "Informed Consent Form",
  "Patient Information",
  "CRF",
  "Clinical team management",
  "Competent authority submission/notification",
  "Metrics and reporting",
  "CEC/DSMB management",
  "Episode adjudication",
  "Site selection and Qualification",
  "Monitoring",
  "Site initiation",
  "Close out services",
  "Data management",
  "Data review and query management",
  "Averse Event management",
];

const rightList = [
  "Medical writing",
  "Data analysis",
  "Study report preparation",
];


const ClinicalStrategyDevelopment = () =>{
  return(
    <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">Clinical Strategy Development</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Life Science</span>
              </div>
            </div>
          </section>
             <section className="strategy-main">
        <div className="strategy-wrapper">
          <div className="strategy-desc">
            At our crafting service provider you could get essay writers for every allowance. We warranty the best for each paper they give you <a href="#" className="strategy-link">assignment writing</a>
          </div>
          <div className="strategy-content-row">
            <div className="strategy-cols">
              <ul className="strategy-list">
                {leftList.map(item =>
                  <li key={item}>
                    <span className="strategy-list-icon">
                      <svg width="19" height="19" fill="none" viewBox="0 0 19 19">
                        <circle cx="9.5" cy="9.5" r="7.5" fill="#fff" stroke="#1393bd" strokeWidth="1.5" />
                        <path d="M6.7 10.2l2 2 3.5-3.5" stroke="#1273aa" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                )}
              </ul>
              <ul className="strategy-list strategy-list-right">
                {rightList.map(item =>
                  <li key={item}>
                    <span className="strategy-list-icon">
                      <svg width="19" height="19" fill="none" viewBox="0 0 19 19">
                        <circle cx="9.5" cy="9.5" r="7.5" fill="#fff" stroke="#1393bd" strokeWidth="1.5" />
                        <path d="M6.7 10.2l2 2 3.5-3.5" stroke="#1273aa" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                )}
              </ul>
            </div>
            <div className="strategy-img-container">
              <img src={strategyImg} alt="Clinical Strategy" />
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
  )
}
export default ClinicalStrategyDevelopment;