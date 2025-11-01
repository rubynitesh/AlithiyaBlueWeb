import React from 'react'
// import headerBg from "../../image/banner_img.jpg";
// import bigDataImg from "../../image/BigData.jpeg"; // ← Replace with your actual image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import bigDataImg from "/image/BigData.jpeg"; // ← Replace with your actual image path
import "./BigData.css";

const BigData = () => {
  return (
    <>
      <section
          className="clinical-header-section"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="clinical-header-overlay">
            <h1 className="clinical-header-title">Big Data</h1>
            <div className="clinical-header-breadcrumb">
              Home <span className="divider">/</span> <span>Service</span>
            </div>
          </div>
        </section>
        {/* Content Section */}
      <section className="bigdata-container">
        <div className="bigdata-content">
          <div className="bigdata-text">
            <p>
              Our Great Britain essay generating solution is a better an individual amongst
              the many a great deal of others you achieved on your way. We can offer
              you an entire group of essay publishing solutions that you need UK essays.
            </p>

            <p>
              Our focus is on creating customer-centric and transformational operating
              models for Healthcare companies to better manage their membership
              services. Our solutions increase quality, improve turnaround time and
              drive productivity.
            </p>

            <h3>Services include</h3>
            <ul className="bigdata-list">
              <li>EDI Transactions for healthcare industries</li>
              <li>Enrollment Processing</li>
              <li>EDI transactions</li>
              <li>Benefit Coding &amp; Testing</li>
              <li>Agent Licensing</li>
              <li>Premium Billing &amp; Reconciliation</li>
              <li>Process Optimization</li>
              <li>Cycle time reduction</li>
            </ul>
          </div>

          <div className="bigdata-image">
            <img src={bigDataImg} alt="Big Data Illustration" />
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

export default BigData
