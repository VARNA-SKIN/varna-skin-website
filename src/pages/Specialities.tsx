
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Specialities = () => {
  const treatments = [
    {
      name: "Acne & Acne Scars Treatment",
      description: "Transform your skin with advanced treatments to reduce acne and scars."
    },
    {
      name: "Pigmentation Treatment",
      description: "Fade dark spots and achieve an even skin tone with our specialized therapies."
    },
    {
      name: "Skin Whitening",
      description: "Brighten your complexion safely with our effective whitening treatments."
    },
    {
      name: "Chemical Peel Treatment",
      description: "Revitalize your skin with peels that reduce fine lines and pigmentation."
    },
    {
      name: "Hydradermabrasion Treatment",
      description: "Deeply hydrate and exfoliate for smooth, radiant skin."
    },
    {
      name: "Skin Rejuvenation",
      description: "Restore youthful skin with laser, microneedling, and PRP therapies."
    },
    {
      name: "Stretch Marks",
      description: "Minimize stretch marks with targeted laser and microneedling treatments."
    },
    {
      name: "Carbon Toning",
      description: "Brighten and refine your skin with this laser-based treatment."
    },
    {
      name: "Laser Hair Removal",
      description: "Achieve long-lasting smoothness with safe laser hair removal."
    },
    {
      name: "Laser Tattoo Removal",
      description: "Erase unwanted tattoos with advanced laser technology."
    },
    {
      name: "Wrinkles Treatment",
      description: "Smooth wrinkles with Botox, fillers, and laser therapies."
    },
    {
      name: "Growth Factor Concentrate Therapy",
      description: "Boost skin repair with this cutting-edge therapy."
    },
    {
      name: "Corn/Wart/Skin Tag Removal by RF",
      description: "Remove skin imperfections safely with radiofrequency."
    },
    {
      name: "PRP for Face and Hair",
      description: "Rejuvenate your face and stimulate hair growth with PRP."
    },
    {
      name: "Permanent Eyebrows",
      description: "Define your brows with microblading or micropigmentation."
    },
    {
      name: "Laser Toning (Carbon Toning/Hollywood Facial)",
      description: "Achieve a flawless complexion with laser toning."
    },
    {
      name: "Nail Surgery",
      description: "Address nail concerns with expert surgical care."
    },
    {
      name: "Earlobe Repair",
      description: "Restore torn earlobes with a quick, minimally invasive procedure."
    },
    {
      name: "Antiaging Treatments",
      description: "Combat aging with fillers, lasers, and more."
    },
    {
      name: "Hair Transplantation",
      description: "Regain fuller hair with advanced transplantation techniques."
    },
    {
      name: "Scalp Micropigmentation",
      description: "Create the look of thicker hair with this non-surgical solution."
    },
    {
      name: "Vitiligo Surgeries",
      description: "Restore skin pigmentation with specialized surgeries."
    },
    {
      name: "MNRF Treatment",
      description: "Enhance skin texture with Microneedling Radiofrequency."
    },
    {
      name: "Aesthetic Gynecology",
      description: "Enhance intimate wellness with personalized treatments."
    },
    {
      name: "Vaginal Rejuvenation",
      description: "Improve tone and comfort with laser and RF therapies."
    },
    {
      name: "Feminine Wellness",
      description: "Support your feminine health with holistic treatments."
    }
  ];

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Specialities</h1>
          <p className="text-lg text-gray-700">
            Comprehensive treatments for all your skin, hair, and wellness needs
          </p>
        </div>
      </section>

      {/* Treatments List */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((treatment, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{treatment.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{treatment.description}</p>
                  <Link to="/book-appointment">
                    <Button 
                      variant="outline" 
                      className="w-full hover:bg-primary hover:text-white"
                    >
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-3 text-lg">
              Book Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Specialities;
