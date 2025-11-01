import React from 'react'
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import sapImg from "../../image/SAP.png"; 
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import sapImg from "/image/SAP.png"; 

import "./SAP.css"
const SAP = () => {
  return (
    <>
     <section
         className="clinical-header-section"
         style={{ backgroundImage: `url(${headerBg})` }}
       >
         <div className="clinical-header-overlay">
           <h1 className="clinical-header-title">SAP</h1>
           <div className="clinical-header-breadcrumb">
             Home <span className="divider">/</span> <span>Service</span>
           </div>
         </div>
       </section>

       {/* Main SAP Section */}
      <section className="sap-section">
        <div className="sap-container">
          <div className="sap-text">
            <p>
              Vastek Inc is a leading global service provider for Enterprise
              Business solutions. We have a highly skilled team of IT
              professionals from a wide mix of technical and business
              backgrounds. We use our experience and expertise to help our
              clients anticipate, initiate, and manage change better — making
              sure every venture is a success for our clients. We believe that:
              <strong> “When you win, we win.”</strong>
            </p>

            <p>
              Since inception, Vastek Inc has been serving IT and business needs
              of Global 1000 clientele by providing services leveraging domain
              expertise and strategic alliances with leading technology
              providers. Our clients include organizations in Aerospace, Oil &
              Gas, Energy, Higher Education, Government, Communication,
              Healthcare, Manufacturing, and Retail.
            </p>

            <p>
              We believe business is about long-term relationships and mutual
              understanding. <strong>“Working for You”</strong> reflects our
              philosophy of using our core business knowledge to help you
              achieve your objectives.
            </p>

            <h3>Our Offerings:-</h3>

            <p>
              We recognize the pace of change in today’s business environment
              and aggressively leverage resources to deliver results within
              compressed timeframes, enabling clients to achieve advantages over
              competitors.
            </p>

            <ul className="sap-list">
              <li>ERP Consultancy Services</li>
              <li>ERP Implementation Services</li>
              <li>ERP Application Management Services</li>
              <li>ERP Support & Maintenance Services</li>
              <li>ERP Upgrade Services</li>
              <li>Business Intelligence / Business Object</li>
              <li>ERP Custom Development Services</li>
              <li>ERP Training</li>
              <li>ERP Integration</li>
              <li>SAP – to – SAP / SAP – to – Non SAP</li>
              <li>Oracle-to-Oracle / Oracle-to-Non Oracle</li>
              <li>ERP Testing</li>
            </ul>

            <p>
              We are a Preferred Implementation Partner for SAP & Oracle ERP
              Business Solutions. With rich implementation experience, we have
              delivered numerous successful projects across various verticals.
            </p>
          </div>

          <div className="sap-image">
            <img src={sapImg} alt="SAP Services" />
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

export default SAP
