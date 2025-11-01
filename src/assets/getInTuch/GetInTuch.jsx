// Update the path to your actual background image
// import headerBg from "../../image/banner_img.jpg";

import headerBg from "/image/banner_img.jpg";


import "./GetInTuch.css";
import React, { useState } from "react";
import { MdLocationOn } from "react-icons/md";

const GetInTuch = () => {
  const [activeCountry, setActiveCountry] = useState("USA");

  const locations = {
    USA: [
      { title: "Head Quarters", address: "891 Kuhn Dr., Suite 216, Chula Vista, CA 91914" },
      { title: "California", address: "6303 Owensmouth Avenue, 10th Floor, Los Angeles, CA 91367\n640 W. California Avenue, Suite 210, Sunnyvale, CA 94086" },
      { title: "Texas", address: "363 North Sam Houston Pkwy E, Houston, TX 77060, USA" },
      { title: "Massachusetts", address: "Ferncroft Corporate 35 Village Road, Suite 100, Middleton, MA 01949" },
      { title: "Puerto Rico", address: "Metro Office Park Metro Parque 7, Suite 204, Guaynabo, PR 00968" },
      { title: "Tennessee", address: "Triad Center | 6000 Poplar Avenue, Suite 250, Memphis, TN 38119" },
      { title: "Colorado", address: "390 Interlocken Crescent, Suite 350, Broomfield, CO 80021" },
      { title: "Indiana", address: "215 South Lake Street, Suite #2, Warsaw, IN 46580" },
      { title: "Florida", address: "Quadrant | 4651 Salisbury Road, Suite 400, Jacksonville, FL 32256" },
    ],
    Canada: [
      { title: "Canada", address: "36 Toronto Street Suite, #850 Toronto Ontario, M5C 2C5, Canada" },
    ],
    "Central America": [
      { title: "Costa Rica", address: "06th Floor, Escazu Corporate Center Escazu, San Jose 10201, Costa Rica" },
    ],
    Mexico: [
      { title: "Mexico", address: "Av. Paseo del Centenario 9580 Suite 901A, Zona Rio, Tijuana, B.C. Mexico, C.P. 22010" },
    ],
    India: [
      { title: "Hyderabad", address: "1-11-251/1B, 1st floor, Vasanth Towers, Begumpet, Hyderabad 500016" },
      { title: "Delhi", address: "Unit-1030, Tower-A, A-40, I Thum Tower, Sector-62, Noida, Delhi" },
      { title: "Bengaluru", address: "4th and 5th floor, AXIS PENNMARK, 9th Cross Rd, 3rd Phase, J.P. Nagar, Bengaluru, Karnataka 560078" },
    ],
    Europe: [
      { title: "Italy", address: "Parma, emilia romagna, cap 431266, Italy" },
      { title: "UK London", address: "Holborouthhampton row, London, WC1b 5HJ, UK" },
    ],
    Australia: [
      { title: "Australia", address: "Sydney Level 20, 1 Market Street, Sydney NSW 2000, Australia, 200002 8011 3351" },
    ],
  };

  const countries = Object.keys(locations);

  return (
    <>
      {/* Page Header */}
      <section
        className="clinical-header-section"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        <div className="clinical-header-overlay">
          <h1 className="clinical-header-title">Get in Touch</h1>
          <div className="clinical-header-breadcrumb">
            Home <span className="divider">/</span> <span>Get in Touch</span>
          </div>
        </div>
      </section>

      {/* Location Tabs */}
      <div className="location-tabs">
        {countries.map((country) => (
          <div
            key={country}
            className={`tab-item ${activeCountry === country ? "active" : ""}`}
            onClick={() => setActiveCountry(country)}
          >
            <div className="icon">
              <MdLocationOn className="location-icon" />
            </div>
            <span>{country}</span>
          </div>
        ))}
      </div>

      {/* Address Section (Now it works ✅) */}
      <div className="address-section">
        {locations[activeCountry].map((loc, index) => (
          <div key={index} className="address-card">
            <h3>{loc.title}</h3>
            <p>{loc.address}</p>
          </div>
        ))}
      </div>
      
    </>
  );
};

export default GetInTuch;
