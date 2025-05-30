
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const PigmentationPage = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">Pigmentation Treatment</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md">
            <CardContent className="p-8">
              <p className="text-[#4B5563] text-base leading-relaxed">
                Welcome to Dr. Varna's Skin, Hair & Laser Clinic, your premier destination for radiant, even-toned skin. Under the expert guidance of Dr. Anusha, we provide cutting-edge treatments to address pigmentation concerns, helping you achieve a flawless complexion with confidence.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Why Choose Dr. Varna's Skin, Hair & Laser Clinic?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Expert-Led Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Dr. Anusha, a renowned dermatologist, brings his extensive knowledge and experience in treating pigmentation issues, ensuring you receive the highest standard of care.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Customized Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We understand that pigmentation varies from person to person. Our tailored treatment plans target your specific concerns, delivering visible and lasting results.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Advanced Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Using the latest in dermatological advancements, our treatments are designed to be both effective and safe, minimizing downtime while maximizing outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Treatments Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Our Pigmentation Treatments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Laser Pigmentation Removal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Our advanced laser technology targets melanin deposits, effectively reducing dark spots, melasma, and sunspots for a more even skin tone.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Chemical Peels for Pigmentation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Specially formulated chemical peels exfoliate the skin, lightening pigmentation and revealing a brighter, more uniform complexion.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Brightening Serums</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We prescribe potent brightening serums that work to fade pigmentation over time, ensuring long-term improvement in skin tone.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Microneedling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Microneedling stimulates skin renewal, helping to fade pigmentation while improving overall skin texture and radiance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before and After */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Before and After Treatment Results
          </h2>
          <Card className="shadow-md">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#D1D5DB] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">Before Treatment</span>
                  </div>
                </div>
                <div className="hidden md:block w-px h-72 bg-gray-300"></div>
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#F3F4F6] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">After Treatment</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1E3A8A] mb-6">
            Ready to Achieve Even-Toned Skin?
          </h2>
          <p className="text-lg text-[#4B5563] mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-[#1E3A8A] hover:bg-[#3B82F6] text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PigmentationPage;
