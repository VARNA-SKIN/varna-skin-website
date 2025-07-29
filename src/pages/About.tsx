import { Card, CardContent } from "@/components/ui/card";
import doctor1 from "../assets/images/doctor1.jpg";
import drAnusha from "../assets/images/Dr.AnushaNagral.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Us</h1>
          <p className="text-lg text-gray-text">
            Dedicated to excellence in dermatological and aesthetic care
          </p>
        </div>
      </header>

      {/* Doctors Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
            Our Expert Team
          </h2>
          

          {/* Dr. Anusha - Image on left, description on right */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
            <div className="w-full md:w-1/2">
              <img 
                src={drAnusha}
                alt="Dr. Anusha, Dermatologist at Dr. Varna's Clinic"
                className="w-full max-w-md mx-auto object-contain shadow-lg rounded-lg"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-bold text-black-text mb-4">Dr. Anusha Nagral Reddy</h3>
              <p className="text-gray-text leading-relaxed">
                Dermatologist with a focus on skin, hair, and laser treatments. Dr. Anusha is dedicated to helping patients achieve flawless skin through personalized care and advanced technology. She specializes in cutting-edge laser treatments, aesthetic procedures, and comprehensive skin health management.
              </p>
              <Link to="/about/dr-anusha">
                <Button className="mt-4">Learn More</Button>
              </Link>
            </div>
          </div>

          {/* Dr. Vijaya Lakshmi - Image on right, description on left */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16">
            <div className="w-full md:w-1/2">
              <img 
                src={doctor1}
                alt="Dr. Vijaya Lakshmi, Aesthetic Gynecologist at Dr. Varna's Clinic"
                className="w-full max-w-xs h-64 mx-auto object-cover shadow-lg"
                style={{ aspectRatio: '400/600' }}
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-bold text-black-text mb-4">Dr. Vijayalaxmi</h3>
              <p className="text-gray-text leading-relaxed">
                Aesthetic Gynecologist with a focus on feminine wellness. Dr. Vijayalaxmi combines expertise with compassion to provide safe, effective treatments for intimate concerns. She is committed to enhancing women's quality of life through innovative aesthetic gynecology procedures and holistic wellness approaches.
              </p>
              <Link to="/about/dr-vijayalakshmi">
                <Button className="mt-4">Learn More</Button>
              </Link>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-text max-w-4xl mx-auto">
              Our doctors believe in a holistic approach, combining cutting-edge technology with 
              personalized care to deliver natural, lasting results. Every treatment plan is 
              tailored to meet the unique needs and goals of our patients.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Expertise That Matters</h3>
                <p className="text-gray-text">
                  Our doctors are leaders in their fields, with years of experience and a deep 
                  understanding of dermatology and gynecology.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Tailored Treatment Plans</h3>
                <p className="text-gray-text">
                  We create personalized plans to address your unique concerns, ensuring the best 
                  possible outcomes for every patient.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Cutting-Edge Technology</h3>
                <p className="text-gray-text">
                  We use the latest advancements in medical technology for safe, effective treatments 
                  with minimal downtime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transformation Journey Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-primary font-semibold mb-2 text-lg">So, What Next?</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black-text mb-12">Navigate your Transformation journey with us!</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-[-32px] z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow">01</div>
              </div>
              <div className="bg-primary rounded-b-3xl rounded-tl-3xl rounded-tr-3xl pt-12 pb-8 px-6 flex flex-col items-center text-white min-h-[220px] w-full">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2" className="mb-4"><path d="M4 17v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <div className="text-center font-medium">Book an<br/>Appointment</div>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-[-32px] z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow">02</div>
              </div>
              <div className="bg-primary rounded-b-3xl rounded-tl-3xl rounded-tr-3xl pt-12 pb-8 px-6 flex flex-col items-center text-white min-h-[220px] w-full">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2" className="mb-4"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 10h6M9 14h6M9 6h.01M15 6h.01"/><circle cx="17" cy="17" r="3"/><path d="m21 21-1.5-1.5"/></svg>
                <div className="text-center font-medium">Get<br/>Assessment</div>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-[-32px] z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow">03</div>
              </div>
              <div className="bg-primary rounded-b-3xl rounded-tl-3xl rounded-tr-3xl pt-12 pb-8 px-6 flex flex-col items-center text-white min-h-[220px] w-full">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2" className="mb-4"><path d="M12 20v-6M12 14c-4.418 0-8-1.343-8-3V7c0-1.657 3.582-3 8-3s8 1.343 8 3v4c0 1.657-3.582 3-8 3z"/><path d="M15 10h.01M9 10h.01"/></svg>
                <div className="text-center font-medium">Know Treatment<br/>Options</div>
              </div>
            </div>
            {/* Step 4 */}
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-[-32px] z-10">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow">04</div>
              </div>
              <div className="bg-primary rounded-b-3xl rounded-tl-3xl rounded-tr-3xl pt-12 pb-8 px-6 flex flex-col items-center text-white min-h-[220px] w-full">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2" className="mb-4"><circle cx="12" cy="12" r="10"/><path d="M15 9c0 1.657-1.343 3-3 3s-3-1.343-3-3"/><path d="M9 15c0 1.657 1.343 3 3 3s3-1.343 3-3"/></svg>
                <div className="text-center font-medium">Enjoy the<br/>Transformation</div>
              </div>
            </div>
          </div>
          {/* Dotted line for desktop */}
          <div className="hidden md:block absolute left-0 right-0 mx-auto" style={{top: 'calc(50% - 80px)', zIndex: 0}}>
            <div className="border-t-2 border-dotted border-primary w-full"></div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
