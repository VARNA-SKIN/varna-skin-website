import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import acneScarImg from "../assets/images/Acne & Acne Scars Treatment.jpeg";
import pigmentationImg from "../assets/images/pigmentation.jpg";
import skinWhiteningImg from "../assets/images/Skin lightening.jpg";
import chemicalPeelImg from "../assets/images/Chemical peel.jpg";
import hydradermabrasionImg from "../assets/images/hydradermabrasion.jpeg";
import skinRejuvenationImg from "../assets/images/skinrejenuvation.jpeg";
import stretchMarksImg from "../assets/images/strechmarksbeforeafter.png";
import cornWartImg from "../assets/images/Corn wart skin removel.jpeg";
import vitiligoImg from "../assets/images/Vitiligo.jpg";
import carbonToningImg from "../assets/images/Carbon-Toning.jpg";
import laserHairRemovalImg from "../assets/images/laserhairremovalonface.jpeg";
import laserTattooRemovalImg from "../assets/images/laser tattoo removel.jpg";
import laserToningImg from "../assets/images/laser toning.jpg";
import mnrfImg from "../assets/images/MNRF Treatment.jpeg";
import wrinklesImg from "../assets/images/Wrinkles Treatment.jpeg";
import gfcImg from "../assets/images/Growth Factor Concentrate Therapy.jpeg";
import antiAgingImg from "../assets/images/Anti-Aging Treatment.jpg";
import permanentEyebrowsImg from "../assets/images/Permanent Eyebrows.jpg";
import earlobeRepairImg from "../assets/images/EARLOBE REPAIR.jpg";
import prpImg from "../assets/images/PRP For Face And Hair.jpeg";
import nailSurgeryImg from "../assets/images/Nail Surgery.jpeg";
import hairTransplantationImg from "../assets/images/Hair Transplantation.jpg";
import scalpMicropigmentationImg from "../assets/images/Scalp Micropigmentation.jpg";
import vaginalRejuvenationImg from "../assets/images/Vaginal-Rejuvenation.jpg";
import feminineWellnessImg from "../assets/images/femininewellness.jpeg";
import blog1 from "../assets/images/blog1.jpeg";

const SpecialitiesEnhanced = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const treatments = [
    {
      name: "Acne & Acne Scars Treatment",
      description: "Transform your skin with advanced treatments to reduce acne and scars.",
      path: "/treatments/acne-scars",
      category: "skin",
      image: acneScarImg
    },
    {
      name: "Pigmentation Treatment",
      description: "Fade dark spots and achieve an even skin tone with our specialized therapies.",
      path: "/treatments/pigmentation",
      category: "skin",
      image: pigmentationImg
    },
    {
      name: "Skin Whitening",
      description: "Brighten your complexion safely with our effective whitening treatments.",
      path: "/treatments/skin-whitening",
      category: "skin",
      image: skinWhiteningImg
    },
    {
      name: "Chemical Peel Treatment",
      description: "Revitalize your skin with peels that reduce fine lines and pigmentation.",
      path: "/treatments/chemical-peel",
      category: "skin",
      image: chemicalPeelImg
    },
    {
      name: "Hydradermabrasion Treatment",
      description: "Deeply hydrate and exfoliate for smooth, radiant skin.",
      path: "/treatments/hydradermabrasion",
      category: "skin",
      image: hydradermabrasionImg
    },
    {
      name: "Skin Rejuvenation",
      description: "Restore youthful skin with laser, microneedling, and PRP therapies.",
      path: "/treatments/skin-rejuvenation",
      category: "skin",
      image: skinRejuvenationImg
    },
    {
      name: "Stretch Marks",
      description: "Minimize stretch marks with targeted laser and microneedling treatments.",
      path: "/treatments/stretch-marks",
      category: "skin",
      image: stretchMarksImg
    },
    {
      name: "Corn/Wart/Skin Tag Removal by RF",
      description: "Remove skin imperfections safely with radiofrequency.",
      path: "/treatments/rf-removal",
      category: "skin",
      image: cornWartImg
    },
    {
      name: "Vitiligo Surgeries",
      description: "Restore skin pigmentation with specialized surgeries.",
      path: "/treatments/vitiligo-surgeries",
      category: "skin",
      image: vitiligoImg
    },
    {
      name: "Carbon Toning",
      description: "Brighten and refine your skin with this laser-based treatment.",
      path: "/treatments/carbon-toning",
      category: "laser",
      image: carbonToningImg
    },
    {
      name: "Laser Hair Removal",
      description: "Achieve long-lasting smoothness with safe laser hair removal.",
      path: "/treatments/laser-hair-removal",
      category: "laser",
      image: laserHairRemovalImg
    },
    {
      name: "Laser Tattoo Removal",
      description: "Erase unwanted tattoos with advanced laser technology.",
      path: "/treatments/laser-tattoo-removal",
      category: "laser",
      image: laserTattooRemovalImg
    },
    {
      name: "Laser Toning (Carbon Toning/Hollywood Facial)",
      description: "Achieve a flawless complexion with laser toning.",
      path: "/treatments/laser-toning",
      category: "laser",
      image: laserToningImg
    },
    {
      name: "MNRF Treatment",
      description: "Enhance skin texture with Microneedling Radiofrequency.",
      path: "/treatments/mnrf",
      category: "laser",
      image: mnrfImg
    },
    {
      name: "Wrinkles Treatment",
      description: "Smooth wrinkles with Botox, fillers, and laser therapies.",
      path: "/treatments/wrinkles",
      category: "antiaging",
      image: wrinklesImg
    },
    {
      name: "Growth Factor Concentrate Therapy",
      description: "Boost skin repair with this cutting-edge therapy.",
      path: "/treatments/gfc-therapy",
      category: "antiaging",
      image: gfcImg
    },
    {
      name: "Antiaging Treatments",
      description: "Combat aging with fillers, lasers, and more.",
      path: "/treatments/antiaging",
      category: "antiaging",
      image: antiAgingImg
    },
    {
      name: "Permanent Eyebrows",
      description: "Define your brows with microblading or micropigmentation.",
      path: "/treatments/permanent-eyebrows",
      category: "antiaging",
      image: permanentEyebrowsImg
    },
    {
      name: "Earlobe Repair",
      description: "Restore torn earlobes with a quick, minimally invasive procedure.",
      path: "/treatments/earlobe-repair",
      category: "antiaging",
      image: earlobeRepairImg
    },
    {
      name: "Aesthetic Gynecology",
      description: "Enhance intimate wellness with personalized treatments.",
      path: "/treatments/aesthetic-gynecology",
      category: "gynecology",
      image: blog1
    },
    {
      name: "Vaginal Rejuvenation",
      description: "Improve tone and comfort with laser and RF therapies.",
      path: "/treatments/vaginal-rejuvenation",
      category: "gynecology",
      image: vaginalRejuvenationImg
    },
    {
      name: "Feminine Wellness",
      description: "Support your feminine health with holistic treatments.",
      path: "/treatments/feminine-wellness",
      category: "gynecology",
      image: feminineWellnessImg
    },
    {
      name: "PRP for Face and Hair",
      description: "Rejuvenate your face and stimulate hair growth with PRP.",
      path: "/treatments/prp",
      category: "other",
      image: prpImg
    },
    {
      name: "Nail Surgery",
      description: "Address nail concerns with expert surgical care.",
      path: "/treatments/nail-surgery",
      category: "other",
      image: nailSurgeryImg
    },
    {
      name: "Hair Transplantation",
      description: "Regain fuller hair with advanced transplantation techniques.",
      path: "/treatments/hair-transplantation",
      category: "other",
      image: hairTransplantationImg
    },
    {
      name: "Scalp Micropigmentation",
      description: "Create the look of thicker hair with this non-surgical solution.",
      path: "/treatments/scalp-micropigmentation",
      category: "other",
      image: scalpMicropigmentationImg
    }
  ];

  const filteredTreatments = useMemo(() => {
    let filtered = treatments;
    
    // Filter by category
    if (activeTab !== "all") {
      filtered = filtered.filter(treatment => treatment.category === activeTab);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(treatment =>
        treatment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        treatment.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [activeTab, searchTerm]);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search Treatments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex w-full overflow-x-auto whitespace-nowrap gap-2 mb-8 bg-gray-100 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-accent transition-all duration-300"
            >
              All
            </TabsTrigger>
            <TabsTrigger 
              value="skin"
              className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-accent transition-all duration-300"
            >
              Skin
            </TabsTrigger>
            <TabsTrigger 
              value="laser"
              className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-accent transition-all duration-300"
            >
              Laser
            </TabsTrigger>
            <TabsTrigger 
              value="antiaging"
              className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-accent transition-all duration-300"
            >
              Anti-Aging
            </TabsTrigger>
            <TabsTrigger 
              value="gynecology"
              className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-accent transition-all duration-300"
            >
              Aesthetic Gynecology
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            {/* Treatments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTreatments.map((treatment, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white border border-gray-200 hover:border-accent">
                  <CardHeader>
                    <CardTitle className="text-lg text-black-text">{treatment.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {treatment.image && (
                      <img src={treatment.image} alt={treatment.name} className="w-full h-40 object-cover rounded-lg mb-4" loading="lazy" />
                    )}
                    <p className="text-gray-text mb-4">{treatment.description}</p>
                    <Link to={treatment.path}>
                      <Button 
                        variant="outline" 
                        className="w-full hover:bg-primary hover:text-white border-primary text-primary transition-all duration-300 hover:scale-105"
                      >
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredTreatments.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-text text-lg">No treatments found matching your search.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SpecialitiesEnhanced;
