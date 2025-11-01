import React from "react";

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import clinicalImg from "../../image/img1.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import clinicalImg from "/image/img1.jpg";
import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import "./ClinicalServices.css";

const bulletList = [
  "Membership Services",
  "Case Management",
  "Member Outreach",
  "Utilization Management",
  "Pre-Authorization",
  "Wellness programs",
  "Disease Management",
];

const ClinicalServices = () => {
  return (
   <>
      <section
    className="clinical-header-section"
    style={{ backgroundImage: `url(${headerBg})` }}
  >
    <div className="clinical-header-overlay">
      <h1 className="clinical-header-title">Clinical Services</h1>
      <div className="clinical-header-breadcrumb">
        Home <span className="divider">/</span> <span>Life Science</span>
      </div>
    </div>
  </section>

  {/* Main content section */}
      <section className="clinical-intro-section">
        <div className="clinical-intro-container">
          <div className="clinical-intro-left">
            <p>
              Our Clinical Services practice helps payers and providers better manage their medical management services and reduce the operational cost of providing wellness and care management services. With licensed clinicians and URAC certified centers, our global delivery model enables solutions that include:
            </p>
            <ul>
              {bulletList.map(item => (
                <li key={item}>
                  <span className="clinical-list-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="9" fill="#fff" stroke="#1393bd" strokeWidth="1.5"/>
                      <path d="M7.5 11l2 2 4-4" stroke="#1273aa" strokeWidth="2.1" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="clinical-intro-right">
            <img src={clinicalImg} alt="Clinical Services" />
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

export default ClinicalServices;
