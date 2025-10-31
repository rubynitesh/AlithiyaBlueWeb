import React from "react";
import "./poster.css";
const Poster = () => {
  return (
    <>
       {/* New Results Section */}
      <section className="results-section">
        <div className="results-container">
          {/* Left Section */}
          <div className="results-left">
            <div className="overlay"></div>
            <div className="content">
              <p className="subtitle">SUSTAINABILITY</p>
              <h2 className="title">Driven by quality, Inspired by results</h2>
              <p className="description">
                Dedicated professionals having rich experience of over years in IT
                and consulting
              </p>
              <button className="work-btn">WORK WITH US →</button>
            </div>
          </div>

          {/* Right Section */}
          <div className="results-right">
            <div className="overlay blue"></div>
            <div className="content">
              <h2 className="title1">We are best in the field</h2>
              <p className="description">
                Our unique differentiation is that we invest into our talent pool
                community by training our consultants
              </p>

              <div className="features-grid">
                <div className="feature">
                  <span className="icon">✔</span>
                  <p>Certified</p>
                </div>
                <div className="feature">
                  <span className="icon">⏱</span>
                  <p>Project on time</p>
                </div>
                <div className="feature">
                  <span className="icon">⚙</span>
                  <p>Modern Tech</p>
                </div>
                <div className="feature">
                  <span className="icon">🎨</span>
                  <p>Latest Design</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Poster;
