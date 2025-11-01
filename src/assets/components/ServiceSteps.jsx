import React from "react";
import "./ServiceSteps.css";
const ServiceSteps = () => {
  return (
    <>
    {/* edited from here */}
      {/* Working Process Section */}
     {/* Working Process Section */}
<section id="ts-working-process" className="ts-working-process section-padding">
  <div className="container">
    <div className="row">
      <div className="col-lg-12">
        <div className="section-title-item">
          <h2 className="section-title section-title1">
            <span className="ts-title">Our work</span>
            How we work
          </h2>
        </div>
      </div>
    </div>

    {/* Row 1: Only step 1 (centered) */}
    <div className="row justify-content-center">
      <div className="col-md-3 col-sm-6 text-center">
        <div className="ts-working-box">
          <div className="working-icon-wrapper">
            <div className="working-icon first">
              {/* src/image/working1.png */}
              <img src="/image/working1.png" alt="Recruitment" className="img-fluid" />
              <span className="working-process-number">1</span>
            </div>
          </div>
          <h3>Recruitment</h3>
        </div>
      </div>

      {/* Row 2: Steps 2, 3, 4 (parallel line) */}
    
      <div className="col-md-3 col-sm-6 text-center">
        <div className="ts-working-box">
          <div className="working-icon-wrapper">
            <div className="working-icon second after">
              {/* src/image/working2.png */}
              <img src="/image/working2.png" alt="Training" className="img-fluid" />
              <span className="working-process-number">2</span>
            </div>
          </div>
          <h3>Training</h3>
        </div>
      </div>

      <div className="col-md-3 col-sm-6 text-center">
        <div className="ts-working-box">
          <div className="working-icon-wrapper">
            <div className="working-icon third after">
              {/* src/image/working3.png */}
              <img src="/image/working3.png" alt="Execution" className="img-fluid" />
              <span className="working-process-number">3</span>
            </div>
          </div>
          <h3>Execution</h3>
        </div>
      </div>

      <div className="col-md-3 col-sm-6 text-center">
        <div className="ts-working-box">
          <div className="working-icon-wrapper">
            <div className="working-icon fourth after">
              {/* src/image/working4.png */}
              <img src="/image/working4.png" alt="Delivery" className="img-fluid" />
              <span className="working-process-number">4</span>
            </div>
          </div>
          <h3>Delivery</h3>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
};

export default ServiceSteps;
