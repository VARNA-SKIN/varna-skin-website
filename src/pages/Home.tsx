import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CenterOfExcellence from "@/components/CenterOfExcellence";
import doctor1 from "../assets/images/doctor1.jpg";
import drAnusha from "../assets/Doctor/Dr.Anusha.png";
import herobg from "../assets/images/herobackground.jpg";
import laserToningImg from "../assets/images/laser toning.jpg";
import pigmentationImg from "../assets/images/pigmentation.jpg";
import chemicalPeelImg from "../assets/images/Chemical peel.jpg";
import prpFaceHairImg from "../assets/images/PRP For Face And Hair.jpeg";

const LaserIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>
);
const ToningIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#F7931E" strokeWidth="2"><circle cx="12" cy="12" r="8"/><path d="M8 12h8"/></svg>
);
const PigmentIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>
);
const WrinkleIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#F7931E" strokeWidth="2"><path d="M4 16c4-4 12-4 16 0"/><path d="M8 12c2-2 6-2 8 0"/></svg>
);
const RejuvenationIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><rect x="6" y="6" width="12" height="12" rx="6"/></svg>
);
const FaceIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><ellipse cx="12" cy="12" rx="8" ry="10"/><path d="M8 15c1.5 1 6.5 1 8 0"/></svg>
);
const WhiteningIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#F7931E" strokeWidth="2"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg>
);
const PeelIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9l6 6"/></svg>
);
const HairIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><path d="M12 2c2 4 2 8 0 12s-2 8 0 8"/><ellipse cx="12" cy="20" rx="4" ry="2"/></svg>
);
const PrpIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#F7931E" strokeWidth="2"><ellipse cx="12" cy="12" rx="8" ry="10"/><circle cx="12" cy="16" r="2"/></svg>
);
const ScalpIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#00BFA6" strokeWidth="2"><ellipse cx="12" cy="12" rx="8" ry="10"/><path d="M8 16c1.5-2 6.5-2 8 0"/></svg>
);

const Home = () => {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `url(${herobg})`
        }}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10 bg-white/70 rounded-2xl shadow-lg backdrop-blur-md p-8">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 animate-fade-in">
            Welcome to Varna Skin, Laser & Hair Transplant Centre
          </h1>
          <p className="text-xl md:text-2xl text-accent mb-4 animate-fade-in font-semibold">
            Top Rated Skin, Hair, Laser & Aesthetic Gynecology Centre
          </p>
          <p className="text-lg text-gray-text mb-6 animate-fade-in">
            Expert Dermatology and Aesthetic Gynecology Care
          </p>
          <div className="mb-6 animate-fade-in">
            <p className="text-sm font-semibold text-primary mb-2">Visit Us</p>
            <a 
              href="https://maps.app.goo.gl/ueCphWNeXfhRB2cL7"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm text-gray-700 mb-2 hover:text-primary transition-colors duration-300"
            >
              📍 1st floor, Plot no 83, Palakottalu, Gayathree Estates, Deva Nagar, Kurnool, Andhra Pradesh 518002
            </a>
            <a 
              href="tel:+918247534133"
              className="block text-sm text-gray-700 hover:text-primary transition-colors duration-300"
            >
              📞 Phone: +91 82475 34133
            </a>
          </div>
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
                  src={drAnusha}
                  alt="Dr. Anusha, Dermatologist"
                  className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg object-contain bg-gray-100"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-black-text mb-2">Dr. Anusha Nagral Reddy</h3>
                <p className="text-sm text-gray-text mb-2">M.B.B.S., M.D. (DVL),FAMD</p>
                <p className="text-accent font-semibold mb-4">
                  Dermatologist – Specializing in Skin, Hair & Laser Treatments
                </p>
                <p className="text-gray-text mb-6">
                  With years of expertise, Dr. Anusha offers advanced treatments for all skin and hair concerns.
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
                  src={doctor1}
                  alt="Dr. Vijaya Lakshmi, Aesthetic Gynecologist"
                  className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg object-cover"
                  loading="lazy"
                />
                <h3 className="text-2xl font-bold text-black-text mb-2">Dr. Vijayalaxmi</h3>
                <p className="text-sm text-gray-text mb-2">M.B.B.S., D.G.O., FRM</p>
                <p className="text-accent font-semibold mb-4">
                  Aesthetic Gynecologist – Specializing in Feminine Wellness
                </p>
                <p className="text-gray-text mb-6">
                  Dr. Vijayalaxmi provides compassionate care for intimate wellness and rejuvenation.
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

      {/* Laser Treatments Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Left: Treatments List */}
          <div className="flex-1 space-y-6 w-full">
            <h2 className="text-3xl font-bold text-primary mb-6">Laser Treatments</h2>
            <div className="space-y-4">
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><LaserIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Laser Hair Removal</h3>
                  <p className="text-gray-700">For smooth, hair-free skin with advanced laser technology.</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><ToningIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Carbon Toning</h3>
                  <p className="text-gray-700">Brighten and refine your skin with carbon laser toning.</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><PigmentIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Laser Toning</h3>
                  <p className="text-gray-700">Improve skin tone and texture with gentle laser treatments.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex justify-center w-full mt-8 md:mt-0">
            <img src={laserToningImg} className="rounded-full w-72 h-72 md:w-96 md:h-96 object-cover shadow-lg" alt="Laser Treatment" />
          </div>
        </div>
      </section>

      {/* Anti-Aging Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12">
          {/* Left: Treatments List */}
          <div className="flex-1 space-y-6 w-full">
            <h2 className="text-3xl font-bold text-primary mb-6">Anti-Aging</h2>
            <div className="space-y-4">
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><WrinkleIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Wrinkles Treatment</h3>
                  <p className="text-gray-700">Smooth wrinkles and fine lines for a youthful look.</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><RejuvenationIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Skin Rejuvenation</h3>
                  <p className="text-gray-700">Restore youthful skin with advanced rejuvenation treatments.</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><PigmentIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Pigmentation Treatment</h3>
                  <p className="text-gray-700">Fade dark spots and achieve an even skin tone.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex justify-center w-full mt-8 md:mt-0">
            <img src={pigmentationImg} className="rounded-full w-72 h-72 md:w-96 md:h-96 object-cover shadow-lg" alt="Anti-Aging" />
          </div>
        </div>
      </section>

      {/* Facial Procedures Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Left: Treatments List */}
          <div className="flex-1 space-y-6 w-full">
            <h2 className="text-3xl font-bold text-primary mb-6">Facial Procedures</h2>
            <div className="space-y-4">
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><FaceIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Acne & Acne Scars Treatment</h3>
                  <p className="text-gray-700">Reduce acne and scars for a clearer, smoother complexion.</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><WhiteningIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Skin Whitening</h3>
                  <p className="text-gray-700">Brighten your complexion safely and effectively.</p>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-6">
                <div className="mr-4"><PeelIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Chemical Peel Treatment</h3>
                  <p className="text-gray-700">Revitalize your skin with advanced chemical peels.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex justify-center w-full mt-8 md:mt-0">
            <img src={chemicalPeelImg} className="rounded-full w-72 h-72 md:w-96 md:h-96 object-cover shadow-lg" alt="Facial Procedures" />
          </div>
        </div>
      </section>

      {/* Hair Treatments Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12">
          {/* Left: Treatments List */}
          <div className="flex-1 space-y-6 w-full">
            <h2 className="text-3xl font-bold text-primary mb-6">Hair Treatments</h2>
            <div className="space-y-4">
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><HairIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Hair Transplantation</h3>
                  <p className="text-gray-700">Regain fuller hair with advanced transplantation techniques.</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><PrpIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">PRP for Hair</h3>
                  <p className="text-gray-700">Stimulate hair growth and rejuvenate your scalp with PRP.</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 rounded-xl shadow p-6">
                <div className="mr-4"><ScalpIcon /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary">Scalp Micropigmentation</h3>
                  <p className="text-gray-700">Create the look of thicker hair with non-surgical solutions.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex justify-center w-full mt-8 md:mt-0">
            <img src={prpFaceHairImg} className="rounded-full w-72 h-72 md:w-96 md:h-96 object-cover shadow-lg" alt="Hair Treatments" />
          </div>
        </div>
      </section>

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

      {/* Internal Links for SEO */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">
            <Link to="/specialities" className="text-primary underline hover:text-accent text-lg">
              See all our dermatology services in Kurnool
            </Link>
          </p>
          <p>
            <Link to="/contact" className="text-primary underline hover:text-accent text-lg">
              Find our location in Kurnool
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;

<style>
{`
@keyframes gradient-move {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.animate-gradient-move {
  background-size: 200% 200%;
  animation: gradient-move 10s ease-in-out infinite;
}
`}
</style>
