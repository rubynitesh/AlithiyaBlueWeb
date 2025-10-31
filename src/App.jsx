import "./App.css"
import ImageSlider from "./assets/components/ImageSlider";
import NavBar from "./assets/components/NavBar";
import QualityServices from "./assets/components/QualityServices";
import Poster from "./assets/components/Poster";
import TopBar from "./assets/components/TopBar";
import ServiceSteps from "./assets/components/ServiceSteps";
import ContectInfo from "./assets/components/ContectInfo";
import Footer from "./assets/pages/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AboutUs from "./assets/pages/AboutUs";

// Import Life Science pages
import ClinicalServices from "./assets/pages/ClinicalServices";
import RNDEngineering from "./assets/pages/RNDEngineering";
import HealthcareBPO from "./assets/pages/HealthcareBusinessProcess";
import LIMSData from "./assets/pages/ClinicalLIMSDataManagement";
import ClinicalStrategy from "./assets/pages/ClinicalStrategyDevelopment";
import DeviceDistribution from "./assets/pages/DeviceDistributionServices";

// Import Service pages
import ValidationEngineering from "./assets/service/ValidationEngineering";
import CleaningValidation from "./assets/service/CleaningValidation";
import ProjectManagement from "./assets/service/ProjectManagement";
import FDARegulatoryAndCompliance from "./assets/service/FDARegulatoryAndCompliance";
import BusinessAnalyst from "./assets/service/BusinessAnalyst";
import Cloud from "./assets/service/Cloud";
import BigData from "./assets/service/BigData";
import QualityAssuranceEngineering from "./assets/service/QualityAssuranceEngineering";
import Microsoft from "./assets/service/Microsoft";
import Java from "./assets/service/Java";
import Oracle from "./assets/service/Oracle";
import SAP from "./assets/service/SAP";

// Import Business Model pages
 import TimeAndMaterial from "./assets/businessModel/TimeAndMaterial";
 import AlithiyaBlueCapabilities from "./assets/businessModel/AlithiyaBlueCapabilities";
 import HybridMODC from "./assets/businessModel/HybridMODC";
 import BuildOperateAndTransfer from "./assets/businessModel/BuildOperateAndTransfer";

 //Job posting pages
import JobPostings from "./assets/Job Post/JobPostings";

//Contect center
import InteractiveVoiceResponse from "./assets/contect center/InteractiveVoiceResponse";
import AutomaticCallDistributor from "./assets/contect center/AutomaticCallDistributor";
import Dialer from "./assets/contect center/Dialer";
import QualityMonitoring from "./assets/contect center/QualityMonitoring";
import CampaignManagement from "./assets/contect center/CampaignManagement";
import WorkforceManagement from "./assets/contect center/WorkforceManagement";
import L1andL2Support from "./assets/contect center/L1andL2Support";
import Others from "./assets/contect center/Others";

//Get in Tuch
import GetInTuch from "./assets/getInTuch/GetInTuch";

const App = () => {
  return (
    // <> 
    //    <TopBar/>
    //   <NavBar/>
    //   <ImageSlider/>
    //   <QualityServices/>
    //   <Poster/>
    //   <ServiceSteps/>
    //   <ContectInfo/>
    //   <Footer/>
    //  </>

    <>
     {/* ✅ Static Sections - Always visible */}
      <TopBar />
      <NavBar />

      {/* ✅ Dynamic Section - Changes based on route */}
      <main style={{ marginTop: "120px", minHeight: "70vh" }}>
        <Routes>
          {/* 🏠 Home Page */}
          <Route
            path="/Home-page"
            element={
              <>
                <ImageSlider />
                <QualityServices />
                <Poster />
                <ServiceSteps />
                <ContectInfo />
              </>
            }
          />

          {/*  About Page */}
          <Route path="/about" element={<AboutUs />} />

          {/* Life Science Dropdown Routes */}
          <Route path="/clinical-services" element={<ClinicalServices />} />
          <Route path="/rnd-engineering" element={<RNDEngineering />} />
          <Route path="/healthcare-bpo" element={<HealthcareBPO />} />
          <Route path="/lims-data" element={<LIMSData />} />
          <Route path="/clinical-strategy" element={<ClinicalStrategy />} />
          <Route path="/device-distribution" element={<DeviceDistribution />} />

          {/*  Service Dropdown Routes */}
          <Route path="/validation-endineering" element={<ValidationEngineering/>}/>
          <Route path="/cleaning-validation" element={<CleaningValidation/>}/>
          <Route path="/project-management" element={<ProjectManagement/>}/>
          <Route path="/FDA-Ragulatory-and-compliance" element={<FDARegulatoryAndCompliance/>}/>
          <Route path="/Business-analyst" element={<BusinessAnalyst/>}/>
          <Route path="/cloud" element={<Cloud/>}/>
          <Route path="/Big-data" element={<BigData/>}/>
          <Route path="/quality-assurance-engineering" element={<QualityAssuranceEngineering/>}/>
          <Route path="/microsoft" element={<Microsoft/>}/>
          <Route path="/java" element={<Java/>}/>
          <Route path="/oracle" element={<Oracle/>}/>
          <Route path="/sap" element={<SAP/>}/>

          {/* Business model Routes */}
           <Route path="/time-and-material" element={<TimeAndMaterial/>}/>
           <Route path="/alithiya-blue-capabilities" element={<AlithiyaBlueCapabilities/>}/>
           <Route path="/hybrid-modc" element={<HybridMODC/>}/>
           <Route path="/build-operation-and-transfer" element={<BuildOperateAndTransfer/>}/>

           {/* Job Posting pages */}
            <Route path="/job-posting" element={<JobPostings/>}/>

            {/* contect center */}
            <Route path="/Interactive-Voice-Response" element={<InteractiveVoiceResponse/>}/>
            <Route path="/Automatic-Call-Distributor" element={<AutomaticCallDistributor/>}/>
            <Route path="/Dialer" element={<Dialer/>}/>
            <Route path="/Quality-Monitoring" element={<QualityMonitoring/>}/>
            <Route path="/Campaign-Management" element={<CampaignManagement/>}/>
            <Route path="/Workforce-Management" element={<WorkforceManagement/>}/>
            <Route path="/L1andL2-Support" element={<L1andL2Support/>}/>
            <Route path="/Others" element={<Others/>}/>

            {/* Get in Tuch page */}
            <Route path="/get-in-tuch" element={<GetInTuch/>}/>


          {/* ❌ Fallback for 404 */}
          <Route
            path="*"
            element={<h2 style={{ textAlign: "center" }}>Page Not Found</h2>}
          />
        </Routes>
      </main>

      {/* ✅ Static Footer - Always visible */}
      <Footer />
    </>
   
  );
};

export default App
