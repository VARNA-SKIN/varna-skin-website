import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

const SpecialitiesEnhanced = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const treatments = [
    {
      name: "Acne & Acne Scars Treatment",
      description: "Transform your skin with advanced treatments to reduce acne and scars.",
      path: "/treatments/acne-scars",
      category: "skin"
    },
    {
      name: "Pigmentation Treatment",
      description: "Fade dark spots and achieve an even skin tone with our specialized therapies.",
      path: "/treatments/pigmentation",
      category: "skin"
    },
    {
      name: "Skin Whitening",
      description: "Brighten your complexion safely with our effective whitening treatments.",
      path: "/treatments/skin-whitening",
      category: "skin"
    },
    {
      name: "Chemical Peel Treatment",
      description: "Revitalize your skin with peels that reduce fine lines and pigmentation.",
      path: "/treatments/chemical-peel",
      category: "skin"
    },
    {
      name: "Hydradermabrasion Treatment",
      description: "Deeply hydrate and exfoliate for smooth, radiant skin.",
      path: "/treatments/hydradermabrasion",
      category: "skin"
    },
    {
      name: "Skin Rejuvenation",
      description: "Restore youthful skin with laser, microneedling, and PRP therapies.",
      path: "/treatments/skin-rejuvenation",
      category: "skin"
    },
    {
      name: "Stretch Marks",
      description: "Minimize stretch marks with targeted laser and microneedling treatments.",
      path: "/treatments/stretch-marks",
      category: "skin"
    },
    {
      name: "Corn/Wart/Skin Tag Removal by RF",
      description: "Remove skin imperfections safely with radiofrequency.",
      path: "/treatments/rf-removal",
      category: "skin"
    },
    {
      name: "Vitiligo Surgeries",
      description: "Restore skin pigmentation with specialized surgeries.",
      path: "/treatments/vitiligo-surgeries",
      category: "skin"
    },
    {
      name: "Carbon Toning",
      description: "Brighten and refine your skin with this laser-based treatment.",
      path: "/treatments/carbon-toning",
      category: "laser"
    },
    {
      name: "Laser Hair Removal",
      description: "Achieve long-lasting smoothness with safe laser hair removal.",
      path: "/treatments/laser-hair-removal",
      category: "laser"
    },
    {
      name: "Laser Tattoo Removal",
      description: "Erase unwanted tattoos with advanced laser technology.",
      path: "/treatments/laser-tattoo-removal",
      category: "laser"
    },
    {
      name: "Laser Toning (Carbon Toning/Hollywood Facial)",
      description: "Achieve a flawless complexion with laser toning.",
      path: "/treatments/laser-toning",
      category: "laser"
    },
    {
      name: "MNRF Treatment",
      description: "Enhance skin texture with Microneedling Radiofrequency.",
      path: "/treatments/mnrf",
      category: "laser"
    },
    {
      name: "Wrinkles Treatment",
      description: "Smooth wrinkles with Botox, fillers, and laser therapies.",
      path: "/treatments/wrinkles",
      category: "antiaging"
    },
    {
      name: "Growth Factor Concentrate Therapy",
      description: "Boost skin repair with this cutting-edge therapy.",
      path: "/treatments/gfc-therapy",
      category: "antiaging"
    },
    {
      name: "Antiaging Treatments",
      description: "Combat aging with fillers, lasers, and more.",
      path: "/treatments/antiaging",
      category: "antiaging"
    },
    {
      name: "Permanent Eyebrows",
      description: "Define your brows with microblading or micropigmentation.",
      path: "/treatments/permanent-eyebrows",
      category: "antiaging"
    },
    {
      name: "Earlobe Repair",
      description: "Restore torn earlobes with a quick, minimally invasive procedure.",
      path: "/treatments/earlobe-repair",
      category: "antiaging"
    },
    {
      name: "Aesthetic Gynecology",
      description: "Enhance intimate wellness with personalized treatments.",
      path: "/treatments/aesthetic-gynecology",
      category: "gynecology"
    },
    {
      name: "Vaginal Rejuvenation",
      description: "Improve tone and comfort with laser and RF therapies.",
      path: "/treatments/vaginal-rejuvenation",
      category: "gynecology"
    },
    {
      name: "Feminine Wellness",
      description: "Support your feminine health with holistic treatments.",
      path: "/treatments/feminine-wellness",
      category: "gynecology"
    },
    {
      name: "PRP for Face and Hair",
      description: "Rejuvenate your face and stimulate hair growth with PRP.",
      path: "/treatments/prp",
      category: "other"
    },
    {
      name: "Nail Surgery",
      description: "Address nail concerns with expert surgical care.",
      path: "/treatments/nail-surgery",
      category: "other"
    },
    {
      name: "Hair Transplantation",
      description: "Regain fuller hair with advanced transplantation techniques.",
      path: "/treatments/hair-transplantation",
      category: "other"
    },
    {
      name: "Scalp Micropigmentation",
      description: "Create the look of thicker hair with this non-surgical solution.",
      path: "/treatments/scalp-micropigmentation",
      category: "other"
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
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-gray-100">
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
