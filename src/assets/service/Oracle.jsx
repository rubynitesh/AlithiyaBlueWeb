import React from 'react'
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import oracleImg from "../../image/Oracle.png"; 
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import oracleImg from "/image/Oracle.png"; 



import "./Oracle.css";

const Oracle = () => {
  return (
    <>
       <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">Oracle</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Service</span>
             </div>
           </div>
         </section>

         {/* Main Content Section */}
      <section className="oracle-section">
        <div className="oracle-container">
          <div className="oracle-text">
            <p>
              Vastek Inc was involved in implementing Oracle Applications for a
              leading toy manufacturing company in North America, whose sales
              exceed $650 million. The company’s products are sold in Toy’s R
              US, Wal-Mart, and other retail stores across the United States.
              Our Oracle solutions helped improve efficiency and customer
              satisfaction.
            </p>
            <p>
              Vastek Inc serves Oracle Applications clients across a wide range
              of industries using all versions of Oracle applications. Our
              services cover the entire Oracle implementation spectrum — from
              consulting and implementation to post-implementation and upgrade
              support.
            </p>

            <ul className="oracle-list">
              <li>Gap analysis</li>
              <li>Technical solutions design</li>
              <li>Implementation</li>
              <li>Rollout support</li>
              <li>Post-implementation support in FP/SLA frameworks</li>
              <li>Version upgrade services</li>
              <li>Integrating Oracle eBusiness suite with other products</li>
              <li>DBA services (Oracle/DBA-oracle/app’s DBA)</li>
            </ul>

            <h3>Our Value-Added Services:</h3>
            <p>
              Vastek Inc helps clients ensure maximum value from their Oracle
              Applications investment. We provide assessment, migration, and
              upgrade solutions that drive measurable ROI and reduce ownership
              costs.
            </p>
          </div>

          <div className="oracle-image">
            <img src={oracleImg} alt="Oracle Services" />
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

export default Oracle
