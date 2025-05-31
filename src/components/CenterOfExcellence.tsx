import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import acneMainpage from "../assets/images/acne mainpage.jpg";
import skinWhitening from "../assets/images/54275.jpg";
import prp from "../assets/images/prp.jpg";
import hairTransplant from "../assets/images/11672123.jpg";

const CenterOfExcellence = () => {
  const excellenceTreatments = [
    {
      name: "Acne & Acne Scars Treatment",
      description: "Transform your skin with advanced treatments to reduce acne and scars.",
      image: acneMainpage,
      path: "/treatments/acne-scars"
    },
    {
      name: "Skin Whitening",
      description: "Brighten your complexion safely with our effective whitening treatments.",
      image: skinWhitening,
      path: "/treatments/skin-whitening"
    },
    {
      name: "PRP for Face and Hair",
      description: "Rejuvenate your face and stimulate hair growth with PRP.",
      image: prp,
      path: "/treatments/prp"
    },
    {
      name: "Hair Transplantation",
      description: "Regain fuller hair with advanced transplantation techniques.",
      image: hairTransplant,
      path: "/treatments/hair-transplantation"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
          Center of Excellence
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {excellenceTreatments.map((treatment, index) => (
            <Link key={index} to={treatment.path} className="block group">
              <Card className="hover:shadow-lg transition-all duration-300 bg-white border border-gray-200 group-hover:border-accent">
                <CardContent className="p-4">
                  <img 
                    src={treatment.image}
                    alt={`${treatment.name} at Dr. Varna's Clinic`}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                    loading="lazy"
                  />
                  <h3 className="text-xl font-bold text-black-text mb-3 group-hover:text-accent transition-colors duration-300">
                    {treatment.name}
                  </h3>
                  <p className="text-gray-text mb-4 text-sm leading-relaxed">
                    {treatment.description}
                  </p>
                  <Button 
                    className="bg-primary hover:brightness-90 text-white font-semibold w-full transition-all duration-300 hover:scale-105"
                  >
                    Know More
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CenterOfExcellence;
