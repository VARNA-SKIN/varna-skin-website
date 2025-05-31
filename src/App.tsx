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
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import BookAppointment from "./pages/BookAppointment";
import NotFound from "./pages/NotFound";

// Treatment Pages
import AcneScarsPage from "./pages/treatments/AcneScarsPage";
import PigmentationPage from "./pages/treatments/PigmentationPage";
import SkinWhiteningPage from "./pages/treatments/SkinWhiteningPage";
import ChemicalPeelPage from "./pages/treatments/ChemicalPeelPage";
import HydradermabrasionPage from "./pages/treatments/HydradermabrasionPage";
import SkinRejuvenationPage from "./pages/treatments/SkinRejuvenationPage";
import LaserHairRemovalPage from "./pages/treatments/LaserHairRemovalPage";

// Placeholder component for remaining treatments
import PlaceholderTreatment from "./components/PlaceholderTreatment";
import { useEffect } from "react";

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
              <Route path="/specialities" element={<Specialities />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book-appointment" element={<BookAppointment />} />
              
              {/* Treatment Routes */}
              <Route path="/treatments/acne-scars" element={<AcneScarsPage />} />
              <Route path="/treatments/pigmentation" element={<PigmentationPage />} />
              <Route path="/treatments/skin-whitening" element={<SkinWhiteningPage />} />
              <Route path="/treatments/chemical-peel" element={<ChemicalPeelPage />} />
              <Route path="/treatments/hydradermabrasion" element={<HydradermabrasionPage />} />
              <Route path="/treatments/skin-rejuvenation" element={<SkinRejuvenationPage />} />
              <Route path="/treatments/laser-hair-removal" element={<LaserHairRemovalPage />} />
              
              {/* Placeholder routes for remaining treatments */}
              <Route path="/treatments/stretch-marks" element={<PlaceholderTreatment title="Stretch Marks Treatment" />} />
              <Route path="/treatments/carbon-toning" element={<PlaceholderTreatment title="Carbon Toning" />} />
              <Route path="/treatments/laser-tattoo-removal" element={<PlaceholderTreatment title="Laser Tattoo Removal" />} />
              <Route path="/treatments/wrinkles" element={<PlaceholderTreatment title="Wrinkles Treatment" />} />
              <Route path="/treatments/gfc-therapy" element={<PlaceholderTreatment title="Growth Factor Concentrate Therapy" />} />
              <Route path="/treatments/rf-removal" element={<PlaceholderTreatment title="Corn/Wart/Skin Tag Removal by RF" />} />
              <Route path="/treatments/prp" element={<PlaceholderTreatment title="PRP for Face and Hair" />} />
              <Route path="/treatments/permanent-eyebrows" element={<PlaceholderTreatment title="Permanent Eyebrows" />} />
              <Route path="/treatments/laser-toning" element={<PlaceholderTreatment title="Laser Toning (Hollywood Facial)" />} />
              <Route path="/treatments/nail-surgery" element={<PlaceholderTreatment title="Nail Surgery" />} />
              <Route path="/treatments/earlobe-repair" element={<PlaceholderTreatment title="Earlobe Repair" />} />
              <Route path="/treatments/antiaging" element={<PlaceholderTreatment title="Antiaging Treatments" />} />
              <Route path="/treatments/hair-transplantation" element={<PlaceholderTreatment title="Hair Transplantation" />} />
              <Route path="/treatments/scalp-micropigmentation" element={<PlaceholderTreatment title="Scalp Micropigmentation" />} />
              <Route path="/treatments/vitiligo-surgeries" element={<PlaceholderTreatment title="Vitiligo Surgeries" />} />
              <Route path="/treatments/mnrf" element={<PlaceholderTreatment title="MNRF Treatment" />} />
              <Route path="/treatments/aesthetic-gynecology" element={<PlaceholderTreatment title="Aesthetic Gynecology" />} />
              <Route path="/treatments/vaginal-rejuvenation" element={<PlaceholderTreatment title="Vaginal Rejuvenation" />} />
              <Route path="/treatments/feminine-wellness" element={<PlaceholderTreatment title="Feminine Wellness" />} />
              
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
