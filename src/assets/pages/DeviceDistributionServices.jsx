import React from "react";
// import headerBg from "../../image/banner_img.jpg";
// import deviceImg from "../../image/device-distribution-services.png"; // Update the image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import deviceImg from "/image/device-distribution-services.png"; // Update the image path
import "./DeviceDistributionServices.css"


const servicesList = [
  "EDI Transactions for health care industries",
  "Enrollment Processing",
  "EDI transactions",
  "Benefit Coding & Testing",
  "Agent Licensing",
  "Premium Billing & Reconciliation",
  "Process Optimization",
  "Cycle time reduction"
];


const DeviceDistributionServices = () =>{
  return(
    <>
       <section
          className="clinical-header-section"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="clinical-header-overlay">
            <h1 className="clinical-header-title">Device Distribution Services</h1>
            <div className="clinical-header-breadcrumb">
              Home <span className="divider">/</span> <span>Life Science</span>
            </div>
          </div>
        </section>
      <section className="device-main">
        <div className="device-wrapper">
          <div className="device-desc">
            Our Great britain essay generating solution is a better an individual amongst the many a great deal of others you achieved on your way. We can offer you a entire group of essay publishing solutions that you need uk essays.
          </div>
          <div className="device-desc">
            Our focus is on creating customer-centric and transformational operating models for Healthcare companies to better manage their membership services. Our solutions increase quality, improve turnaround time and drive productivity.
          </div>
          <div className="device-content-row">
            <div className="device-list-col">
              <div className="device-list-title">Services include</div>
              <ul className="device-list">
                {servicesList.map(item => (
                  <li key={item}>
                    <span className="device-list-icon">
                      <svg width="19" height="19" fill="none" viewBox="0 0 19 19">
                        <circle cx="9.5" cy="9.5" r="7.5" fill="#fff" stroke="#1393bd" strokeWidth="1.5"/>
                        <path d="M6.7 10.2l2 2 3.5-3.5" stroke="#1273aa" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="device-image-col">
              <img src={deviceImg} alt="Device Distribution" />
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
export default DeviceDistributionServices;