
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface PlaceholderTreatmentProps {
  title: string;
}

const PlaceholderTreatment = ({ title }: PlaceholderTreatmentProps) => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">{title}</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md">
            <CardContent className="p-8">
              <p className="text-[#4B5563] text-base leading-relaxed">
                Welcome to Dr. Varna's Skin, Hair & Laser Clinic, where we provide expert {title.toLowerCase()} services. Led by Dr. Anusha, our treatments are designed to deliver exceptional results with the highest standard of care.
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
                <CardTitle className="text-lg text-[#1E3A8A]">Expert Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Dr. Anusha's expertise ensures safe and effective treatments tailored to your specific needs.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Advanced Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We use the latest medical technology to deliver optimal results with minimal discomfort.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Personalized Approach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Each treatment plan is customized to address your unique concerns and goals.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before and After */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1E3A8A] mb-6">
            Ready to Start Your Treatment?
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

export default PlaceholderTreatment;
