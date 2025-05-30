
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Us</h1>
          <p className="text-lg text-gray-700">
            Dedicated to excellence in dermatological and aesthetic care
          </p>
        </div>
      </header>

      {/* Doctors Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
            Our Expert Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8">
                <img 
                  src="/src/assets/images/dr-varna.png" 
                  alt="Dr. Varna, Dermatologist"
                  className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-primary mb-4 text-center">Dr. Varna</h3>
                <p className="text-gray-700 leading-relaxed">
                  Dermatologist with over 15 years of experience in skin, hair, and laser treatments. 
                  Dr. Varna is dedicated to helping patients achieve flawless skin through personalized 
                  care and advanced technology. She specializes in cutting-edge laser treatments, 
                  aesthetic procedures, and comprehensive skin health management.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8">
                <img 
                  src="/src/assets/images/dr-anusha.png" 
                  alt="Dr. Anusha, Aesthetic Gynecologist"
                  className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-primary mb-4 text-center">Dr. Anusha</h3>
                <p className="text-gray-700 leading-relaxed">
                  Aesthetic Gynecologist with a focus on feminine wellness. Dr. Anusha combines 
                  expertise with compassion to provide safe, effective treatments for intimate concerns. 
                  She is committed to enhancing women's quality of life through innovative aesthetic 
                  gynecology procedures and holistic wellness approaches.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 max-w-4xl mx-auto">
              Our doctors believe in a holistic approach, combining cutting-edge technology with 
              personalized care to deliver natural, lasting results. Every treatment plan is 
              tailored to meet the unique needs and goals of our patients.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-secondary">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Expertise That Matters</h3>
                <p className="text-gray-700">
                  Our doctors are leaders in their fields, with years of experience and a deep 
                  understanding of dermatology and gynecology.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-secondary">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Tailored Treatment Plans</h3>
                <p className="text-gray-700">
                  We create personalized plans to address your unique concerns, ensuring the best 
                  possible outcomes for every patient.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-secondary">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Cutting-Edge Technology</h3>
                <p className="text-gray-700">
                  We use the latest advancements in medical technology for safe, effective treatments 
                  with minimal downtime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
