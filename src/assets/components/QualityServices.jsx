import React from "react";
import "./QualityServices.css";
const QualityServices = () => {
  return (
    <>
    <section className="services-section">
      <div className="container">
        <div className="text-center section-header">
          <p className="section-subtitle">Our Services</p>
          <h2 className="section-title">Quality Services</h2>
        </div>

        <div className="row">
          {/* Service 1 */}
          <div className="service-card">
            <img
              //src="src/image/service1.jpg"
              src="/image/service1.jpg"
              alt="Validation Engineering"
              className="service-img"
            />
            <div className="service-content">
              <h5>
               <b><a href="#">Validation Engineering</a></b>
                </h5>
                
              <p>
                Our team of Consultants at Vastek Inc. are experienced in
                Product Development.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="service-card">
            <img
              // src="src/image/service2.jpg"
              src="/image/service2.jpg"
              alt="Cleaning Validation"
              className="service-img"
            />
            <div className="service-content">
              <h5>
                <a href="#">Cleaning Validation</a>
                </h5>
              <p>
                A risk-based approach is followed for establishing an effective
                cleaning validation.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="service-card">
            <img
              // src="src/image/service3.jpg"
              src="/image/service3.jpg"
              alt="Project Management"
              className="service-img"
            />
            <div className="service-content">
              <h5>
                <a href="#">Project Management</a>
                </h5>
              <p>
                A project management analyst is responsible for providing
                analytical support.
              </p>
            </div>
          </div>
            {/* Service 4 */}
          <div className="service-card">
            <img
              // src="src\image\service4.jpg"
              src="/image/service4.jpg"
              alt="Business Analyst"
              className="service-img"
            />
            <div className="service-content">
              <h5>
                <a href="#">Business Analyst</a>

                </h5>
              <p>
                Business Analysis is the task of understanding business change needs.
              </p>
            </div>
          </div>

           {/* Service 5 */}
          <div className="service-card">
            <img
              // src="src\image\service5.jpg"
              src="/image/slider5.jpg"
              alt="Big Data"
              className="service-img"
            />
            <div className="service-content">
              <h5>
                <a href="#">Big Data</a>
                </h5>
              <p>
                We utilize our unique research and development methodology.
              </p>
            </div>
          </div>
           {/* Service 6 */}
          <div className="service-card">
            <img
              // src="src\image\service6.jpg"
              src="/image/slider6.jpg"
              alt="Medical Device QMS"
              className="service-img"
            />
            <div className="service-content">
              <h5>
                <a href="#">Medical Device QMS</a>

                </h5>
              <p>
                This training focuses on understanding design controls for medical devices
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
};

export default QualityServices;
