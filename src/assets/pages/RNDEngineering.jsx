import React from "react";
import "./RNDEngineering.css";
// import headerBg from "../../image/banner_img.jpg";
// import rndLeftImg from "../../image/rnd-engineering.jpg"; // Left R&D image
// import rndRightImg from "../../image/rnd-engineering-1.jpg";
// import prosperityBg from "../../image/cta_img.jpg";

import headerBg from "/image/banner_img.jpg";
import prosperityBg from "/image/cta_img.jpg";
import rndLeftImg from "/image/rnd-engineering.jpg"; // Left R&D image
import rndRightImg from "/image/rnd-engineering-1.jpg";

const RNDEngineering = () => {

  return(
     <>
       <section
           className="clinical-header-section"
           style={{ backgroundImage: `url(${headerBg})` }}
         >
           <div className="clinical-header-overlay">
             <h1 className="clinical-header-title">R&D Engineering</h1>
             <div className="clinical-header-breadcrumb">
               Home <span className="divider">/</span> <span>Life Science</span>
             </div>
           </div>
         </section>

          {/* R&D Section */}
      <section className="rnd-main-section">
        <div className="rnd-container">
          <h2 className="rnd-title">Research and development (R&D)</h2>
          <div className="rnd-top-text">
            Refers to innovative activities undertaken by corporations or governments in developing new services or products, or improving existing services or products. Research and development constitutes the first stage of development of a potential new service or the production process. R&D activities differ from institution to institution, with two primary models of an R&D department either staffed by engineers and tasked with directly developing new products, or staffed with industrial scientists and tasked with applied researching scientific or technological fields, which may facilitate future product development.
          </div>
          <div className="rnd-mid-row">
            <div className="rnd-mid-left">
              <img src={rndLeftImg} alt="R&D Left" />
            </div>
            <div className="rnd-mid-right">
              <div>
                R&D differs from the vast majority of corporate activities in that it is not intended to yield immediate profit, and generally carries greater risk and an uncertain return on investment. However, R&D is crucial for acquiring larger shares of the market through the embarkations of new products. Research and development are very difficult to manage, since the defining feature of research is that the researchers do not know in advance exactly how to accomplish the desired result. As a result, “higher R&D spending does not guarantee more creativity, higher profit or a greater market share”. In general, it has been found that there is a positive correlation between the research and development and firm productivity across all sectors, but that this positive correlation is much stronger in high-tech firms than in low-tech firms.
              </div>
            </div>
            <div className="rnd-mid-img-right">
              <img src={rndRightImg} alt="R&D Right" />
            </div>
          </div>
          <div className="rnd-bottom-text">
            In research done by Francesco Crespi and Cristiano Antonelli, high-tech firms were found to have “virtuous” Matthew effects while low-tech firms experienced “vicious” Matthew effects, meaning that high-tech firms were awarded subsidies on merit while low-tech firms most often were given subsidies based on name recognition, even if not put to good use. While the strength of the correlation between R&D spending and productivity in low-tech industries is less than in high-tech industries, studies have been done showing non-trivial carryover effects to other parts of the marketplace by low-tech R&D.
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
  );
};
  

export default RNDEngineering;