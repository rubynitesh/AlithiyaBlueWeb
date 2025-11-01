import React from 'react'

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import javaImg from "../../image/java.png"; 
// import prosperityBg from "../../image/cta_img.jpg";


import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import javaImg from "/image/java.png"; 


import "./Java.css"

const Java = () => {
  return (
     <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">JAVA</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Service</span>
              </div>
            </div>
          </section>

          {/* Main Content Section */}
      <section className="java-section">
        <div className="java-container">
          <div className="java-text">
            <p>
              Vastek Inc has built a reputation with a proven track record for
              offering the widest range of services in the software testing
              industry. We have extensive experience in developing test plans,
              test cases, and automated testing using tools like VSTT,
              WinRunner, and Load Runner. We have experience with bug tracking
              systems such as Clear Quest and Bugzilla.
            </p>
            <p>
              We provide cost efficiencies and ensure high reliability,
              availability, and stability of applications through our rigorous
              testing methodologies, effective processes, and strong knowledge
              management.
            </p>
            <p>
              Vastek Inc has extensive experience in developing Java
              applications using technologies like J2EE, JSP, Struts,
              Websphere, and WebLogic, across operating systems such as Windows,
              UNIX, and Linux.
            </p>
            <p>
              We help clients realize their goals through solutions built around
              emerging Java technologies, providing collaboration between
              on-site and offshore teams, resulting in a better ROI and reduced
              costs.
            </p>

            <h3>Web Services:</h3>
            <p>
              We have successfully delivered large enterprise J2EE-based
              solutions with high scalability and reliability.
            </p>
          </div>

          <div className="java-image">
            <img src={javaImg} alt="Java Development" />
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

export default Java
