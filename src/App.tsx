import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Specialities from "./pages/Specialities";
import Blogs from "./pages/Blogs";
import BlogPost from "./pages/BlogPost"; 
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import BookAppointment from "./pages/BookAppointment";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import NotFound from "./pages/NotFound";

// Treatment Pages
import AcneScarsPage from "./pages/treatments/AcneScarsPage";
import PigmentationPage from "./pages/treatments/PigmentationPage";
import SkinWhiteningPage from "./pages/treatments/SkinWhiteningPage";
import ChemicalPeelPage from "./pages/treatments/ChemicalPeelPage";
import HydradermabrasionPage from "./pages/treatments/HydradermabrasionPage";
import SkinRejuvenationPage from "./pages/treatments/SkinRejuvenationPage";
import LaserHairRemovalPage from "./pages/treatments/LaserHairRemovalPage";
import StretchMarks from "./pages/treatments/StretchMarks";
import RFRemovalPage from "./pages/treatments/RFRemovalPage";
import VitiligoSurgeriesPage from "./pages/treatments/VitiligoSurgeriesPage";
import CarbonToningPage from "./pages/treatments/CarbonToningPage";
import LaserTattooRemovalPage from "./pages/treatments/LaserTattooRemovalPage";
import LaserToningPage from "./pages/treatments/LaserToningPage";
import MNRFPage from "./pages/treatments/MNRFPage";
import WrinklesPage from "./pages/treatments/WrinklesPage";
import GFCTherapyPage from "./pages/treatments/GFCTherapyPage";
import AntiAgingPage from "./pages/treatments/AntiAgingPage";
import PermanentEyebrowsPage from "./pages/treatments/PermanentEyebrowsPage";
import EarlobeRepairPage from "./pages/treatments/EarlobeRepairPage";
import PRPPage from "./pages/treatments/PRPPage";
import NailSurgeryPage from "./pages/treatments/NailSurgeryPage";
import HairTransplantationPage from "./pages/treatments/HairTransplantationPage";
import ScalpMicropigmentationPage from "./pages/treatments/ScalpMicropigmentationPage";
import AestheticGynecologyPage from "./pages/treatments/AestheticGynecologyPage";
import FeminineWellnessPage from "./pages/treatments/FeminineWellnessPage";
import VaginalRejuvenationPage from "./pages/treatments/VaginalRejuvenationPage";

// Placeholder component for remaining treatments
import PlaceholderTreatment from "./components/PlaceholderTreatment";
import { useEffect } from "react";
import DrVijayalakshmi from "./pages/DrVijayalakshmi";
import DrAnusha from "./pages/DrAnusha";

const queryClient = new QueryClient();

// ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col font-poppins">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/about/dr-vijayalakshmi" element={<DrVijayalakshmi />} />
              <Route path="/about/dr-anusha" element={<DrAnusha />} />
              <Route path="/specialities" element={<Specialities />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:id" element={<BlogPost />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book-appointment" element={<BookAppointment />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              
              {/* Treatment Routes */}
              <Route path="/treatments/acne-scars" element={<AcneScarsPage />} />
              <Route path="/treatments/pigmentation" element={<PigmentationPage />} />
              <Route path="/treatments/skin-whitening" element={<SkinWhiteningPage />} />
              <Route path="/treatments/chemical-peel" element={<ChemicalPeelPage />} />
              <Route path="/treatments/hydradermabrasion" element={<HydradermabrasionPage />} />
              <Route path="/treatments/skin-rejuvenation" element={<SkinRejuvenationPage />} />
              <Route path="/treatments/laser-hair-removal" element={<LaserHairRemovalPage />} />
              <Route path="/treatments/stretch-marks" element={<StretchMarks />} />
              <Route path="/treatments/rf-removal" element={<RFRemovalPage />} />
              <Route path="/treatments/vitiligo-surgeries" element={<VitiligoSurgeriesPage />} />
              <Route path="/treatments/carbon-toning" element={<CarbonToningPage />} />
              <Route path="/treatments/laser-tattoo-removal" element={<LaserTattooRemovalPage />} />
              <Route path="/treatments/laser-toning" element={<LaserToningPage />} />
              <Route path="/treatments/mnrf" element={<MNRFPage />} />
              <Route path="/treatments/wrinkles" element={<WrinklesPage />} />
              <Route path="/treatments/gfc-therapy" element={<GFCTherapyPage />} />
              <Route path="/treatments/antiaging" element={<AntiAgingPage />} />
              <Route path="/treatments/permanent-eyebrows" element={<PermanentEyebrowsPage />} />
              <Route path="/treatments/earlobe-repair" element={<EarlobeRepairPage />} />
              <Route path="/treatments/prp" element={<PRPPage />} />
              <Route path="/treatments/nail-surgery" element={<NailSurgeryPage />} />
              <Route path="/treatments/hair-transplantation" element={<HairTransplantationPage />} />
              <Route path="/treatments/scalp-micropigmentation" element={<ScalpMicropigmentationPage />} />
              
              {/* Placeholder routes for remaining treatments */}
              <Route path="/treatments/laser-toning" element={<PlaceholderTreatment title="Laser Toning (Hollywood Facial)" />} />
              <Route path="/treatments/aesthetic-gynecology" element={<AestheticGynecologyPage />} />
              <Route path="/treatments/vaginal-rejuvenation" element={<VaginalRejuvenationPage />} />
              <Route path="/treatments/feminine-wellness" element={<FeminineWellnessPage />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
