import React from 'react'

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import cloudImg from "../../image/cloud.jpg"; // <-- Replace with your actual cloud image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import cloudImg from "/image/cloud.jpg"; // <-- Replace with your actual cloud image path


import "./Cloud.css";
const Cloud = () => {
  return (
   <>
       <section
          className="clinical-header-section"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="clinical-header-overlay">
            <h1 className="clinical-header-title">Cloud</h1>
            <div className="clinical-header-breadcrumb">
              Home <span className="divider">/</span> <span>Service</span>
            </div>
          </div>
        </section>
      
       {/* ====== Cloud Main Content Section ====== */}
      <section className="cloud-section">
        <div className="cloud-container">
          {/* Left Text Content */}
          <div className="cloud-content">
            <p>
              Our offerings can provide a direct and strong impact to your P&amp;L through
              Vastek Inc Edge Business Platforms in the cloud. These include:
            </p>

            <ul>
              <li>Top-line growth with offerings that drive transformation and innovation needs</li>
              <li>Bottom-line efficiencies through process standardization, Capex to Opex conversion, and outcome-based pricing</li>
              <li>Single point of accountability and SLA-based service assurance</li>
              <li>Cloud Strategy and Planning</li>
            </ul>

            <p>
              Assess your cloud-readiness quotient with Vastek Inc Cloud Advisory Services. Draw up a cloud-adoption road map.
              Estimate your return on investment (ROI) and define a customized business service catalog, together with deployment
              options, based on the unique needs of your enterprise.
            </p>

            <ul>
              <li>Readiness assessment workshops</li>
              <li>Cloud-adoption road map</li>
              <li>ROI and business cases</li>
              <li>Identification of the business services catalog</li>
              <li>Organizational change management</li>
              <li>Governance, risk and compliance advisory</li>
              <li>Cloud Enablement</li>
            </ul>

            <p>
              Build a robust and secure cloud computing environment of your choice – private, hybrid or service provider cloud –
              by making use of best-in-class technologies and standard processes from Vastek Inc to deliver infrastructure as a
              service (IaaS) as well as application platform as a service (PaaS).
            </p>

            <ul>
              <li>Private cloud IaaS and PaaS enablement services</li>
              <li>Hybrid cloud enablement services</li>
              <li>External service provider enablement services</li>
              <li>Cloud Brokerage</li>
            </ul>

            <p>
              We bring multiple services together (aggregation) to ensure that data and processes are integrated across your
              diverse on-premise and cloud-based services (integration). We also address the overall organizational needs as
              well as the unique change management needs of your enterprise (customization) – providing consolidated metering
              and billing, so you can get a unified view of your cloud resource usage and optimize such usage.
            </p>
          </div>

          {/* Right Image */}
          <div className="cloud-image">
            <img src={cloudImg} alt="Cloud Computing" />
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

export default Cloud
