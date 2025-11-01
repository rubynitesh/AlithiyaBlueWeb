import React from "react";
// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";
// import botImage from "../../image/BUs4.jpg"; 

import headerBg from "/image/banner_img.jpg";
import botImage from "/image/BUs4.jpg";



import "./BuildOperateAndTransfer.css";

const BuildOperateAndTransfer = () => {

    return(
       <>
        <section
            className="clinical-header-section"
            style={{ backgroundImage: `url(${headerBg})` }}
          >
            <div className="clinical-header-overlay">
              <h1 className="clinical-header-title">Build,Operate & Transfer</h1>
              <div className="clinical-header-breadcrumb">
                Home <span className="divider">/</span> <span>Business Model</span>
              </div>
            </div>
          </section>

          {/* BOT Section */}
      <section className="bot-section">
        <div className="bot-container">
          {/* Left Text Section */}
          <div className="bot-content">
            <p>
              Our Build Operate and Transfer Model is based on the requirements
              of the Client and will be run on a pre-defined terms and
              conditions. In this case the ODC will be set up and managed by
              Vastek Inc for the client for a particular period of time. Vastek
              Inc would manage the operation of the ODC for a predefined period
              of time after which based on a few terms and conditions, the ODC
              will be transferred to the Client control.
            </p>

            <p>
              In case the Client would like to buy the ODC, the purchase value
              of the ODC would be calculated as being equal to three months
              billing for the engineers being transferred from the ODC to the
              Client. All facilities / infrastructure used by the ODC could also
              be acquired by the Client on payment of the written down value of
              the facility / infrastructure. The ODC buy option would be
              available only after a minimum period of six months after the ODC
              has been operational.
            </p>

            <p>
              This helps the client to build up its own facility in India
              without having to be exposed to entry-level hassles.
            </p>
          </div>

          {/* Right Image Section */}
          <div className="bot-image">
            <img src={botImage} alt="Build Operate Transfer" />
          </div>
        </div>
      </section>
       </>
    );
};

export default BuildOperateAndTransfer;