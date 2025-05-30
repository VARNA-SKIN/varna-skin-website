
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const LaserHairRemovalPage = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">Laser Hair Removal</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md">
            <CardContent className="p-8">
              <p className="text-[#4B5563] text-base leading-relaxed">
                Welcome to Dr. Varna's Skin, Hair & Laser Clinic, your solution for smooth, hair-free skin. Led by Dr. Anusha, our laser hair removal treatments are safe, effective, and tailored to your needs.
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
                <CardTitle className="text-lg text-[#1E3A8A]">Expert Precision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Dr. Anusha's expertise ensures precise and safe laser hair removal for all skin types.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Advanced Laser Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We use state-of-the-art lasers to deliver long-lasting results with minimal discomfort.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Customized Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Each treatment is tailored to your hair type and skin tone, ensuring optimal outcomes.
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
            Our Laser Hair Removal Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Diode Laser Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Our advanced diode lasers target hair follicles, providing effective and long-lasting hair removal.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Full-Body Treatments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  From legs to underarms, we offer comprehensive hair removal for all areas of the body.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Pain-Free Options</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Our cooling technology ensures a comfortable experience during each session.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Post-Treatment Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We provide guidance and products to maintain smooth, irritation-free skin after treatment.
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
            Ready for Smooth, Hair-Free Skin?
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

export default LaserHairRemovalPage;
