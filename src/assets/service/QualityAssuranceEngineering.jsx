import React from 'react'
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import qaImage from "../../image/QualityAssurence.jpg"; // ← replace with your actual image
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import qaImage from "/image/QualityAssurence.jpg"; // ← replace with your actual image



import "./QualityAssuranceEngineering.css";

const QualityAssuranceEngineering = () => {
  return (
     <>
        <section
                     className="clinical-header-section"
                     style={{ backgroundImage: `url(${headerBg})` }}
                   >
                     <div className="clinical-header-overlay">
                       <h1 className="clinical-header-title">Quality Assurance Engineering</h1>
                       <div className="clinical-header-breadcrumb">
                         Home <span className="divider">/</span> <span>Service</span>
                       </div>
                     </div>
                   </section>

                    {/* Main Content Section */}
      <section className="qa-container">
        <div className="qa-content">
          {/* Left Text Section */}
          <div className="qa-text">
            <p>
              Vastek Inc has built reputation with proven track record for offering the widest
              range of services in the software testing industry. We have extensive experience
              in developing test plans, test cases, and automated testing using tools like VSTT,
              Win Runner, and performance testing using tools like Load Runner. We have experience
              with various bug tracking systems such as Clear Quest and Bugzilla. We provide cost
              efficiencies and ensure high reliability, availability and stability of applications
              through our rigorous testing methodologies, effective processes and strong
              knowledge management.
            </p>

            <p>
              Localization translates the product UI and occasionally changes some initial settings
              to make it suitable for another region. Localization testing checks the quality of a
              product’s localization for a particular target culture/locale. This test is based on the
              results of globalization testing, which verifies the functional support for that
              particular culture/locale. Localization testing can be executed only on the localized
              version of a product. Illogicality testing does not test for localization quality.
            </p>

            <p>
              Generated Test Plans, Prepared &amp; Reviewed Test Case documents. Executed test cases
              manually but many test cases are also combined for automated execution. Involved in writing
              TID (Test in Development) unit test cases and performed unit testing, integration testing
              in a controlled environment. System testing is done by generating wide range of both normal
              and erroneous test inputs and data. Conformance tests are run to verify that the application
              conforms to industry standards in terms of portability, invulnerability, and compliance
              with standards. Compatibility and Localization tests performed with different languages,
              browsers and connection speeds. Performance tests and Stress testing is done at higher
              than normal simulated loads. Load testing is performed and measured the response times
              for critical transactions or processes. Regression Testing or selective retesting performed
              to ensure that no previously working components, functions, or features fail as a result
              of the repairs.
            </p>

            <h3>We offer comprehensive testing services including:</h3>
            <p className="qa-services">
              Installation Testing, User Interface Testing, Functional/Regression Testing,
              Database Testing, Configuration/Compatibility Testing, Localization Testing,
              Security Testing, Unit Testing, Performance Testing, Load Testing,
              Automation Testing, Scripts Development &amp; Execution.
            </p>
          </div>

          {/* Right Image Section */}
          <div className="qa-image">
            <img src={qaImage} alt="Quality Assurance" />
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

export default QualityAssuranceEngineering
