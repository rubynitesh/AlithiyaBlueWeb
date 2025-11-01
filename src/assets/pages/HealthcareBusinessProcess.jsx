import React from "react";
// import headerBg from "../../image/banner_img.jpg";

// import processImg1 from "../../image/healthcare-business-process.png"; // top-right image
// import processImg2 from "../../image/healthcare-business-process-1.png"; // middle-left image
// import prosperityBg from "../../image/cta_img.jpg";


import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import processImg1 from "/image/healthcare-business-process.png"; // top-right image
import processImg2 from "/image/healthcare-business-process-1.png"; // middle-left image


import "./HealthcareBusinessProcess.css";



const HealthcareBusinessProcess = () => {

  return(
    <>
      <section
          className="clinical-header-section"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="clinical-header-overlay">
            <h1 className="clinical-header-title">Healthcare Business Process</h1>
            <div className="clinical-header-breadcrumb">
              Home <span className="divider">/</span> <span>Life Science</span>
            </div>
          </div>
        </section>

         <section className="healthcare-main">
        <div className="healthcare-wrapper">
          <div className="healthcare-row healthcare-row-top">
            <div className="healthcare-col healthcare-col-left">
              <div className="healthcare-paragraph">
                Clinical research organizations face mounting challenges with conventional clinical trial processes due to rising costs and complex regulations. Difficulty in recruiting subjects for clinical trials and ineffective measures to monitor the trial process add to these challenges. Also, the lack of effective data management and reporting tools impedes effective management of large volumes of patient data for regulatory purposes. These challenges have led to time lags, operational inaccuracies, and constant re-work for the healthcare teams. In this context, digitization is seen as a potential solution to tackle these challenges and to bring about the much needed process improvements.
              </div>
            </div>
            <div className="healthcare-col healthcare-col-right">
              <img src={processImg1} alt="Healthcare Process 1" />
            </div>
          </div>
          
          <div className="healthcare-row healthcare-row-middle">
            <div className="healthcare-col healthcare-col-image">
              <img src={processImg2} alt="Healthcare Process 2" />
            </div>
            <div className="healthcare-col healthcare-col-middle-text">
              <div>
                This paper discusses how digitization can help transform the clinical research industry from relying on manual processes to one that drives its processes and data through technologies that aid centralization. Digitization drives faster time-to-market as a result of automation, real-time flow of information, de-risking of processes, and enhanced coordination between stakeholders. In this context, digitization is seen as a potential solution to tackle these challenges and to bring about the much needed process improvements. This paper discusses how digitization can help transform the clinical research industry from relying on manual processes to one that drives its processes and data through technologies that aid centralization.
              </div>
            </div>
          </div>
          
          <div className="healthcare-row healthcare-row-bottom">
            <div className="healthcare-col">
              <div className="healthcare-paragraph">
                Digitization drives faster time-to-market as a result of automation, real-time flow of information, de-risking of processes, and enhanced coordination between stakeholders. Speeding up the Process and Improving Efficacy of Clinical Trials Digitization has begun to revolutionize the clinical trial industry. By converging existing methods with analytics, cloud, social media, and mobile technologies, sponsors will be able to enhance the accuracy of clinical trials, while depending on a framework that simplifies compliance with regulatory guidelines. Adoption of technology has improved the efficiency of clinical trials, providing a platform with the promise of faster drug discoveries. With the onset of Health 2.0 technologies, healthcare professionals are looking forward to a paperless industry that will significantly optimize the way the industry functions.
                <br /><br />
                Streamlining for data collection and Most clinical trials are conducted at a global level, resulting in massive data generation, collection, and management. Leveraging a digital platform enables sponsors to manage the huge volumes of data in a systematic, structured, and meaningful way. Implementing an Electronic Data Capture (EDC) system helps streamline and index data in an efficient and scalable manner. Moreover, it promotes faster retrieval of data and faster processing of voluminous data to generate meaningful reports. Our essay composing service is 100% new strategy for every individual. We providing excellent article writing assistance and facilitating university students publish their unique papers.
              </div>
            </div>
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
export default HealthcareBusinessProcess;