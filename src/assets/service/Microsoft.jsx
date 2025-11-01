import React from 'react'

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import microsoftImg from "../../image/Microsoft.jpg"; // ← replace with your actual image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import microsoftImg from "/image/Microsoft.jpg"; // ← replace with your actual image path


import "./Microsoft.css"

const Microsoft = () => {
  return (
     <>
       <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">Microsoft</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Service</span>
             </div>
           </div>
         </section>

         {/* Main Content Section */}
      <section className="microsoft-container">
        <div className="microsoft-content">
          {/* Left Text Section */}
          <div className="microsoft-text">
            <p>
              The Microsoft .NET framework has over the last few years emerged as one of the
              most preferred frameworks for development. .NET Application Development is
              centered on the powerful .NET framework, which is a unified collection of
              libraries and a common language runtime. The .NET framework provides a
              development environment for desktop applications, web-based applications and
              Web Services used for System Integration by using the platform-independent
              communication protocol such as XML and SOAP.
            </p>

            <p>
              The most significant advantage of the Framework is its high levels of
              interoperability with other languages, applications, and systems. The .NET
              Framework supports different programming languages. This multiple language
              support improves productivity by allowing developers to choose the
              programming language that is best suited to the job.
            </p>

            <p>
              Vastek Inc .NET services includes Custom Software application development, .NET
              Application development, windows application development using C#, ASP .NET and
              VB .NET. Vastek Inc has invested in training resources and developing best
              practices for application development using Microsoft’s .NET architecture. The
              Microsoft Solutions team comprising of a large number of Microsoft certified
              professionals leverages this expertise to enable rapid application development
              to provide solutions to business problems.
            </p>

            <h3>Our .NET Services include –</h3>
            <ul className="microsoft-list">
              <li>Developing new applications using the .NET framework</li>
              <li>Migration of existing web-based and client-server applications to .NET</li>
              <li>Support and Enhancement of existing applications</li>
            </ul>

            <p>Following Microsoft Platforms are leveraged to provide enterprise solutions in different operational functions:</p>

            <ul className="microsoft-list">
              <li>MS .NET Development</li>
              <li>MS Dynamics MS CRM</li>
              <li>MS Share Point</li>
              <li>
                MS Other Technologies (MSSQL Server, Commerce Server, BizTalk, Exchange
                Server, Silverlight, DotNetNuke, Windows Media Center, Web Services)
              </li>
            </ul>
          </div>

          {/* Right Image Section */}
          <div className="microsoft-image">
            <img src={microsoftImg} alt="Microsoft Logo" />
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

export default Microsoft
