// src/components/ImageSlider.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import QualityServices from "./QualityServices";

const ImageSlider = () => {
  const settings = {
    dots: true,         // navigation dots
    infinite: true,     // loop
    speed: 800,
    slidesToShow: 1,    // ✅ Only one slide visible
    slidesToScroll: 1,
    autoplay: true,     
    autoplaySpeed: 4000,
    arrows: false,      // hide arrows
    fade: true,        // ✅ fade effect 
  };

  const slides = [
    {
      id: 1,
      //img: "src/image/slider4.jpg",
      img: "/image/slider4.jpg",
      title: "Welcome to AlithiyaBlue",
      text: "Innovating Life Science & Business Models",
      btnText: "Contect Us",
      btnColor: "green"
    },
    {
      id: 2,
      //img: "src/image/slider5.jpg",
      img: "/image/slider5.jpg",
      title: "Life Science Solutions",
      text: "Empowering research with technology",
      btnText: "Contect Us",
      btnColor: "green"
    },
    {
      id: 3,
      // img: "src/image/slider6.jpg",
      img: "/image/slider6.jpg",
      title: "Business Models",
      text: "Driving growth and innovation",
      btnText: "Contect Us",
      btnColor: "green"
    }
  ];

  return (
    <>
    <div className="slider-container" style={{ width: "101%", margin: "0 auto" }}>
      <Slider {...settings}>
        {slides.map((slide) => (
          <div key={slide.id} style={{ position: "relative", width: "100%" }}>
            {/* Slide image */}
            <img
              src={slide.img}
              alt={slide.title}
              style={{ width: "100%", height: "100vh", objectFit: "cover" }}
            />
            
            {/* Overlay text + button */}
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "white",
              textAlign: "center",
              // background: "rgba(0,0,0,0.4)", // ✅ optional dark overlay for visibility
              padding: "20px",
              borderRadius: "10px"
            }}>
              <h1 style={{color:"white", fontFamily:"cursive",fontSize:"60px"}}>{slide.title}</h1>
              <p style={{color :"white"}}>{slide.text}</p>
              <button style={{ 
                padding: "10px 20px", 
                marginTop: "10px", 
                background: slide.btnColor, 
                color: "white", 
                border: "none", 
                borderRadius: "5px",
                cursor: "pointer"
              }}>
                {slide.btnText}
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
        {/* <QualityServices/>  */}
    </>
  );
};

export default ImageSlider;
