import React from 'react'
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import projectImage from "../../image/validationEng.jpg"; // replace with your actual image path
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import projectImage from "/image/validationEng.jpg"; // replace with your actual image path

import "./ProjectManagement.css";
const ProjectManagement = () => {
  return (
     <>
          <section
             className="clinical-header-section"
             style={{ backgroundImage: `url(${headerBg})` }}
           >
             <div className="clinical-header-overlay">
               <h1 className="clinical-header-title">Project Management</h1>
               <div className="clinical-header-breadcrumb">
                 Home <span className="divider">/</span> <span>Service</span>
               </div>
             </div>
           </section>

           {/* ===== Project Management Section ===== */}
      <section className="project-management-section">
        <div className="project-management-container">
          {/* Left Text Side */}
          <div className="project-management-text">
            <p>
              A project management analyst is responsible for providing
              analytical support for various projects; assisting in budget
              analysis and financial analysis; drafting cost estimates, work
              statements, and financial reports; ensuring customer satisfaction;
              monitoring fund receipts; developing cost estimates; preparation
              of monthly and quarterly reports; project scheduling; finding
              critical activities using critical path methodology (CPM); and
              documentation, monitoring, and communication of project
              assumptions and key risks to appropriate stakeholders. Some
              employers may refer to those in similar positions as project
              analysts, SAP consultants, business management analysts, senior
              analysts, or senior project management analysts.
            </p>

            <p>
              Project management analyst job candidates should have a bachelor’s
              degree in business administration or an MBA, should be proficient
              in Microsoft Project Server, and should have an understanding of
              SAP BW, SAP Project System, or SAP Work Management System. This
              may require candidates to have project scheduling, project
              planning and control (PPC), or similar experience.
            </p>

            <p>
              The project manager is responsible for bringing the project in on
              time and within budget, but there is a team of people who help
              steer that big ship successfully to port, often working
              collaboratively via project. The project manager works with the
              project team, vendors and others, but the project analyst is often
              the closest associate, as they monitor critical project KPIs such
              as stakeholder requirements.
            </p>

            <p>
              According to the Project Management Institute (PMI),
              requirements-related problems are the main issue that cause
              projects to become problematic. That 70–85% of all project rework
              is caused by errors in requirements. So, in order to avoid these
              errors, you might want to consider adding a project analyst to
              your team if you haven’t already.
            </p>

            <p>
              Project managers and project analysts use their combined skills,
              competencies and knowledge to get the project done right.
            </p>
          </div>

          {/* Right Image Side */}
          <div className="project-management-image">
            <img src={projectImage} alt="Project Management" />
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

export default ProjectManagement
