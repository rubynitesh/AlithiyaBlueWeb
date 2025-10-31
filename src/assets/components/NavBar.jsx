import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import logo from "/alithiyaBlue.webp";
import { Link } from "react-router-dom";

const NavBar = () => {
  // ✅ Define states properly inside the component
  const [showMenu, setShowMenu] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);

  const handleButtonToggle = () => setShowMenu(!showMenu);

  return (
    <header>
      <div className="containor">
        <div className="grid navbar-grid">
          {/* 🔹 Logo Section */}
          <div className="logo">
            <div className="logo-container d-flex align-items-center">
              <img
                src={logo}
                alt="Alethiablue Logo"
                className="logo-img me-2"
                style={{
                  height: "64px",
                  width: "64px",
                  objectFit: "contain",
                  marginRight: "18px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 16px rgba(0,40,80,0.09)",
                  background: "#fff",
                  border: "2px solid #31708e",
                }}
              />
              <h1>Alethiablue Healthcare</h1>
            </div>
          </div>

          {/* 🔹 Navigation Menu */}
          <nav className={showMenu ? "menu-mobile" : "menu-web"}>
            <ul className="nav-links">

              <li><Link to="/Home-page">Home</Link></li>
              {/* <li><a href="#">Home</a></li> */}


               {/* <li><a href="#">About</a></li> */}
              <li><Link to="/about">About</Link></li>

              {/* 🔹 Life Science Dropdown */}
              <li
                className="nav-link-dropdown"
                onMouseEnter={() => setHoveredDropdown("life")}
                onMouseLeave={() => setHoveredDropdown(null)}
                style={{ position: "relative" }}
              >
                <a href="#">
                  Life Science <span style={{ fontSize: "1.3rem" }}>▼</span>
                </a>
                <ul
                  className={`dropdown-menu-custom ${
                    hoveredDropdown === "life" ? "show" : ""
                  }`}
                >
                  <li><Link to="/clinical-services">Clinical Services</Link></li>
                    <li><Link to="/rnd-engineering">R&D Engineering</Link></li>
                     <li><Link to="/healthcare-bpo">Healthcare Business Process</Link></li>
                    <li><Link to="/lims-data">Clinical/LIMS Data Management</Link></li>
                    <li><Link to="/clinical-strategy">Clinical Strategy Development</Link></li>
                    <li><Link to="/device-distribution">Device Distribution Services</Link></li>
                </ul>
              </li>

              {/* 🔹 Services Dropdown */}
              <li
                className="nav-link-dropdown"
                onMouseEnter={() => setHoveredDropdown("services")}
                onMouseLeave={() => setHoveredDropdown(null)}
                style={{ position: "relative" }}>
                <a href="#">
                  Services <span style={{ fontSize: "1.3rem" }}>▼</span>
                </a>
                <ul
                  className={`dropdown-menu-custom ${
                    hoveredDropdown === "services" ? "show" : ""
                  }`}>
                  <li><Link to="/validation-endineering">Validation Engineering</Link></li>
                    <li><Link to="/cleaning-validation">Cleaning Validation</Link></li>
                     <li><Link to="/project-management">Project Management</Link></li>
                    <li><Link to="/FDA-Ragulatory-and-compliance">FDA Regulatory And Compliance</Link></li>
                    <li><Link to="/Business-analyst">Business Analyst</Link></li>
                    <li><Link to="/cloud">Cloud</Link></li>
                    <li><Link to="/Big-data">Big Data</Link></li>
                    <li><Link to="/quality-assurance-engineering">Quality Assurance Engineering</Link></li>
                    <li><Link to="/microsoft">Microsoft</Link></li>
                     <li><Link to="/java">Java</Link></li>
                     <li><Link to="/oracle">Oracle</Link></li>
                     <li><Link to="/sap">SAP</Link></li>
                </ul>
              </li>
                
                {/* Business Model dropdown */}

              <li className="nav-link-dropdown"
                onMouseEnter={() => setHoveredDropdown("Business Model")}
                onMouseLeave={() => setHoveredDropdown(null)}
                style={{ position: "relative" }}>

                <a href="#">
                  Business Model <span style={{ fontSize: "1.3rem" }}>▼</span>
                  </a>
                  <ul className={`dropdown-menu-custom ${
                    hoveredDropdown === "Business Model" ? "show" : ""
                  }`}>
                    <li><Link to="/time-and-material">Time & Material</Link></li>
                    <li><Link to="/alithiya-blue-capabilities">AlithiyaBlue Capabilities</Link></li>
                    <li><Link to="/hybrid-modc">Hybrid(MODC)</Link></li>
                    <li><Link to="/build-operation-and-transfer">Build, Operate & Transfer</Link></li>
                  </ul>
              </li>

              {/* job Posting dropdown */}
              <li className="nav-link-dropdown"
                onMouseEnter={() => setHoveredDropdown("Careers")}
                onMouseLeave={() => setHoveredDropdown(null)}
                style={{ position: "relative" }}>
                <a href="#">
                  Careers <span style={{ fontSize: "1.3rem" }}>▼</span>
                  </a>
                  <ul className={`dropdown-menu-custom ${
                    hoveredDropdown === "Careers" ? "show" : ""
                  }`}>
                    <li><Link to="/job-posting">Job Posting</Link></li>
                  </ul>
                </li>

                  {/* Contect center dropdown */}
              <li className="nav-link-dropdown"
                onMouseEnter={() => setHoveredDropdown("Contact Center")}
                onMouseLeave={() => setHoveredDropdown(null)}
                style={{ position: "relative" }}>
                <a href="#">
                  Contact Center<span style={{ fontSize: "1.3rem" }}>▼</span>
                  </a>
                  <ul className={`dropdown-menu-custom ${
                    hoveredDropdown === "Contact Center" ? "show" : ""
                  }`}>

                    {/* <li><a href="">Interactive Voice Response</a></li> */}
                    {/* <li><a href="">Automatic Call Distributor</a></li> */}
                    {/* <li><a href="">Dialer</a></li> */}
                    {/* <li><a href="">Quality Monitoring</a></li> */}
                    {/* <li><a href="">Campaign Management</a></li> */}
                    {/* <li><a href="">Workforce Management</a></li> */}
                    {/* <li><a href="">L1 and L2 Support</a></li> */}
                     {/* <li><a href="">Others</a></li> */}

                    <li><Link to="/Interactive-Voice-Response">Interactive Voice Response</Link></li>
                    <li><Link to="/Automatic-Call-Distributor">Automatic Call Distributor</Link></li>
                    <li><Link to="/Dialer">Dialer</Link></li>
                    <li><Link to="/Quality-Monitoring">Quality Monitoring</Link></li>
                    <li><Link to="/Campaign-Management">Campaign Management</Link></li>
                    <li><Link to="/Workforce-Management">Workforce Management</Link></li>
                    <li><Link to="/L1andL2-Support">L1 and L2 Support</Link></li>
                    <li><Link to="/Others">Others</Link></li>
                  </ul>
              </li>
            </ul>
          </nav>

          {/* 🔹 Hamburger Menu Button */}
          <div className="ham-menu">
            <button onClick={handleButtonToggle}>
              <GiHamburgerMenu />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
