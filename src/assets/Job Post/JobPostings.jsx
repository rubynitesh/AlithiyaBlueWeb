import React from "react";

// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";

import "./jobPostings.css"

const JobPostings= () =>{

    return(
     <>
        <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">Job Postings</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Careers</span>
             </div>
           </div>
         </section>

     {/* Job Details Section */}
      <section className="job-section">
        <div className="job-container">
          <div className="job-box">
            <div className="job-flex">
              <div className="job-left">
                <p>
                  <strong>Job Title — </strong>Computer Systems Analyst
                </p>

                <p>
                  <strong>Company — </strong>Vastek Inc.
                </p>

                <p>
                  <strong>Location — </strong>San Diego, California.
                </p>
              </div>

              <div className="job-right">
                <p>
                  <strong>Job Description: </strong>(Vastek Inc has openings in
                  San Diego, CA) Computer Systems Analyst: Write user
                  requirements and supporting documentation. Diagram business
                  processes and system workflows. Communicate technical concepts
                  with internal customers and technical teams. Define project
                  scope and recommend solutions to project issues. Support
                  Quality Assurance and Business partners during testing phases.
                  Test, maintain, and monitor computer programs and systems.
                  Provide technical guidance and troubleshoot systems. Evaluate
                  and ensure the stability, security, and usability of system
                  architecture. Will work in various unanticipated locations
                  throughout the U.S. Requires Bachelor’s in Information
                  Technology, Business Administration, or related and 1 year
                  experience. 1 year must include experience in Epicor ERP
                  systems. $97,802.00 per year.
                </p>

                <p className="highlight">
                  Send resume to and refer to job title to{" "}
                  <span className="email">Info@alethiablue.com</span>.
                </p>
              </div>
            </div>
          </div>

          <p className="footer-text">
            It’s an amazing perception to cover anyone to prepare a piece of
            paper! Our newspaper crafting service plans can encourage you
            top-notch essay coming up with for really cheap prices{" "}
            <a href="#" className="link">
              write my paper
            </a>
          </p>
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

export default JobPostings;