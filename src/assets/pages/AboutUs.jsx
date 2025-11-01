// import React from 'react'
import React, { useState, useEffect, useRef } from 'react'
import "../pages/AboutUs.css"
// import headerBg from "../../image/banner_img.jpg";
// import aboutImg from "../../image/1.jpg";
// import philosophyImg from "../../image/aboutimg3.webp";
// import expertiseImg from "../../image/aboutImg1.webp";
// import servicesImg from "../../image/aboutimg2.webp";

import headerBg from "/image/banner_img.jpg";
import aboutImg from "/image/1.jpg";
import philosophyImg from "/image/aboutimg3.webp";
import expertiseImg from "/image/aboutImg1.webp";
import servicesImg from "/image/aboutimg2.webp";

// Import feature icons (add these images to your project)
// import qualityIcon from "../../image/1.png";
// import experienceIcon from "../../image/2.png";
// import professionalsIcon from "../../image/3.png";

import qualityIcon from "/image/1.png";
import experienceIcon from "/image/2.png";
import professionalsIcon from "/image/3.png";


const AboutUs = () => {

  const [counts, setCounts] = useState({
    projects: 0,
    colleagues: 0,
    companies: 0,
    experience: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  // Counter animation function
  const animateCount = (target, key, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCounts(prev => ({ ...prev, [key]: target }));
        clearInterval(timer);
      } else {
        setCounts(prev => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, 16);
  };

  // Intersection Observer to trigger animation when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCount(1120, 'projects', 2000);
            animateCount(1520, 'colleagues', 2000);
            animateCount(500, 'companies', 2000);
            animateCount(6, 'experience', 1500);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasAnimated]);
  return (
    <>
      <div className="aboutus-header" style={{ backgroundImage: `url(${headerBg})` }}>
        <div className="aboutus-header-overlay">
      <h1 className="aboutus-header-title">About Us</h1>
      <div className="aboutus-header-breadcrumb">Home / About</div>
    </div>
  </div>

   <section className="aboutus-section">
        <div className="aboutus-section-content">
          <div className="aboutus-section-text">
            <h2>Who we are</h2>
            <p>
              Alithiyablue is managed by a team of dedicated professionals with extensive experience in IT staffing and Joint Commission–certified healthcare staffing services. We are a certified minority-owned small business headquartered in San Diego, with operations across the United States, Canada, Mexico, Italy, and India.

            We specialize in engineering, validation, regulatory affairs, IT staffing, and non-IT staffing areas, primarily focused on pharmaceutical, life sciences, and medical device companies. As an E-Verified company, our unique strength lies in investing in our talent pool community by continuously training our consultants in engineering, compliance, and validation skills.

            We supply consultants to top Fortune 500 companies, enabling us to maintain access to exceptional talent while supporting career growth and maintaining a competitive edge through our specialized pool of highly skilled professionals.
            </p>
          </div>
          <div className="aboutus-section-image">
            <img src={aboutImg} alt="Who we are" />
          </div>
        </div>
      </section>

       {/* Our Philosophy Section */}
      <section className="philosophy-section">
        <div className="philosophy-content">
          <div className="philosophy-image">
            <img src={philosophyImg} alt="Our Philosophy" />
          </div>
          <div className="philosophy-text">
            <h2>Our Philosophy</h2>
            <p>
              At Alethiablue, we believe that health is not just the absence of disease, but a state of complete physical, mental, and social well-being. We strive to promote holistic health and wellness through our services and patient education programmes.
            </p>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="expertise-section">
        <div className="expertise-content">
          <div className="expertise-text">
            <h2>Our Expertise</h2>
            <p>
              Our team of medical professionals has years of experience in their respective fields, and are constantly updating their skills to stay up-to-date with the latest medical advancements. We are committed to providing the highest quality care to our patients.
            </p>
          </div>
          <div className="expertise-image">
            <img src={expertiseImg} alt="Our Expertise" />
          </div>
        </div>
      </section>
      {/* Our Services Section */}
      <section className="services-section">
        <div className="services-content">
          <div className="services-image">
            <img src={servicesImg} alt="Our Services" />
          </div>
          <div className="services-text">
            <h2>Our Services</h2>
            <p>
              We offer a wide range of medical services, including primary care, specialty care, diagnostic imaging, and lab services. Our services are designed to meet the unique health needs of each patient.
            </p>
          </div>
        </div>
      </section>

      
       {/* Statistics Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="32" cy="32" r="28" />
                <circle cx="32" cy="32" r="22" />
                <circle cx="32" cy="32" r="16" />
                <circle cx="32" cy="32" r="10" />
              </svg>
            </div>
            <div className="stat-number">{counts.projects}</div>
            <div className="stat-label">Successful Projects</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="32" cy="24" r="10" />
                <path d="M18 54 C18 42, 24 36, 32 36 C40 36, 46 42, 46 54" />
                <line x1="32" y1="44" x2="32" y2="54" />
                <line x1="26" y1="48" x2="38" y2="48" />
              </svg>
            </div>
            <div className="stat-number">{counts.colleagues}</div>
            <div className="stat-label">Colleagues & Counting</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M32 10 L38 25 L54 27 L43 38 L46 54 L32 46 L18 54 L21 38 L10 27 L26 25 Z" />
                <circle cx="32" cy="32" r="8" />
              </svg>
            </div>
            <div className="stat-number">{counts.companies}</div>
            <div className="stat-label">Consultant Companies</div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="32" cy="32" r="26" />
                <path d="M20 32 L28 40 L44 24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 32 C10 32, 12 20, 32 10 C52 20, 54 32, 54 32" />
              </svg>
            </div>
            <div className="stat-number">{counts.experience}</div>
            <div className="stat-label">Years of experience</div>
          </div>
        </div>
      </section>
      <section className="features-section">
  <div className="features-container">
    <div className="feature-card">
      <div className="feature-icon-img">
        <img src={qualityIcon} alt="Best Quality" />
      </div>
      <h3 className="feature-title">Best Quality</h3>
      <p className="feature-description">
        We provide the quality services to the clients.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon-img">
        <img src={experienceIcon} alt="Vast Experience" />
      </div>
      <h3 className="feature-title">Vast Experience</h3>
      <p className="feature-description">
        We have experience in it and consulting services.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon-img">
        <img src={professionalsIcon} alt="Dedicated Professionals" />
      </div>
      <h3 className="feature-title">Dedicated Professionals</h3>
      <p className="feature-description">
        We have dedicated professionals working to provide quality services
      </p>
    </div>
  </div>
</section>

    </>
  )
}

export default AboutUs
