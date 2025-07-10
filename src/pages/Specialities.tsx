import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SpecialitiesEnhanced from "@/components/SpecialitiesEnhanced";

const Specialities = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Procedures</h1>
          <p className="text-lg text-gray-text">
            Comprehensive treatments for all your skin, hair, and wellness needs
          </p>
        </div>
      </section>

      {/* Enhanced Treatments List with Search and Tabs */}
      <SpecialitiesEnhanced />

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-black-text mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-gray-text mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-primary hover:brightness-90 text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              Book Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* Internal Link to Contact Page */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p>
            <Link to="/contact" className="text-primary underline hover:text-accent text-lg">
              Book an appointment or find our clinic location in Kurnool
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Specialities;
