import React from 'react'

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import businessImg from "../../image/BusinessAnalyst.jpg"; // <-- Replace with your actual image
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import businessImg from "/image/BusinessAnalyst.jpg"; // <-- Replace with your actual image


import "./BusinessAnalyst.css"
const BusinessAnalyst = () => {
  return (
    <>
       <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">Business analyst</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Service</span>
             </div>
           </div>
         </section>

         {/* New Business Analyst Content Section */}
      <section className="business-analyst-section">
        <div className="business-analyst-container">
          {/* Left Text Content */}
          <div className="business-analyst-content">
            <p>
              Business Analysis is the task of understanding business change
              needs, assessing the business impact of those changes, capturing,
              analyzing and documenting requirements and supporting the
              communication and delivery of requirements with relevant
              stakeholders.
            </p>

            <p>
              The business analyst role is often seen as a communication bridge
              between IT and the business stakeholders. Business analysts must
              be great verbal and written communicators, tactful diplomats,
              problem solvers, thinkers and analysts – with the ability to
              engage with stakeholders to understand and respond to their needs
              in rapidly changing business environments. This can often involve
              dealing with very senior stakeholders and can often involve
              challenging and questioning to ensure that value for money is
              achieved from IT developments.
            </p>

            <p>
              A business analyst does not need to have an IT background although
              it can help to have some basic understanding of how IT systems
              work. Some business analysts come from a technical or programming
              background but they will often come from within the business
              itself – having a detailed knowledge of the business domain can be
              equally useful.
            </p>

            <p>
              The focus of our training is on business analysis within a project
              environment, initially supporting the assessment of change
              proposals, assisting the development of business cases, defining
              the scope and objectives of the project, defining the requirements
              for change and then supporting both the technical and business
              delivery of those changes. We focus on the business analyst’s
              responsibilities as a change facilitator throughout the business
              change life cycle regardless of whether the organisation is
              ‘agile’ or using traditional project approaches.
            </p>
          </div>

          {/* Right Image */}
          <div className="business-analyst-image">
            <img src={businessImg} alt="Business Analyst" />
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

export default BusinessAnalyst
