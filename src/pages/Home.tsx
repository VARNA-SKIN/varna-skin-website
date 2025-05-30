
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CenterOfExcellence from "@/components/CenterOfExcellence";

const Home = () => {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 animate-fade-in">
            Welcome to Dr. Varna's Skin, Hair & Laser Clinic
          </h1>
          <p className="text-xl md:text-2xl text-accent mb-4 animate-fade-in font-semibold">
            Top Rated Skin, Hair, Laser & Aesthetic Gynecology Clinic
          </p>
          <p className="text-lg text-gray-text mb-8 animate-fade-in">
            Expert Dermatology and Aesthetic Gynecology Care
          </p>
          <Link to="/book-appointment">
            <Button className="bg-primary hover:brightness-90 text-white font-semibold px-8 py-3 text-lg animate-fade-in transition-all duration-300 hover:scale-105">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>

      {/* Specialists Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black-text mb-12">
            Meet Our Specialists
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8 text-center">
                <img 
                  src="/src/assets/images/dr-varna.png" 
                  alt="Dr. Varna, Dermatologist"
                  className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg object-cover"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-black-text mb-2">Dr. Varna</h3>
                <p className="text-accent font-semibold mb-4">
                  Dermatologist – Specializing in Skin, Hair & Laser Treatments
                </p>
                <p className="text-gray-text mb-6">
                  With years of expertise, Dr. Varna offers advanced treatments for all skin and hair concerns.
                </p>
                <Link to="/about">
                  <Button variant="outline" className="hover:bg-primary hover:text-white border-primary text-primary transition-all duration-300">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8 text-center">
                <img 
                  src="/src/assets/images/dr-anusha.png" 
                  alt="Dr. Anusha, Aesthetic Gynecologist"
                  className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg object-cover"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-black-text mb-2">Dr. Anusha</h3>
                <p className="text-accent font-semibold mb-4">
                  Aesthetic Gynecologist – Specializing in Feminine Wellness
                </p>
                <p className="text-gray-text mb-6">
                  Dr. Anusha provides compassionate care for intimate wellness and rejuvenation.
                </p>
                <Link to="/about">
                  <Button variant="outline" className="hover:bg-primary hover:text-white border-primary text-primary transition-all duration-300">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Center of Excellence Section */}
      <CenterOfExcellence />

      {/* Services Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black-text mb-6">
            Comprehensive Care Solutions
          </h2>
          <p className="text-lg text-gray-text mb-8 max-w-3xl mx-auto">
            From acne treatment to aesthetic gynecology, we offer a wide range of advanced solutions 
            tailored to your needs. Our state-of-the-art facility and experienced team ensure you 
            receive the highest quality care.
          </p>
          <Link to="/specialities">
            <Button className="bg-primary hover:brightness-90 text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              View All Specialities
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
