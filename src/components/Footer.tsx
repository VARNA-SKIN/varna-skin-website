import { Link } from "react-router-dom";
import logo from "../assets/images/logo.jpg";

const Footer = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Specialities", path: "/specialities" },
    { name: "Blogs", path: "/blogs" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
    { name: "Book Appointment", path: "/book-appointment" },
  ];

  return (
    <footer className="bg-gradient-to-r from-navy-dark via-navy-light to-navy-dark text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Clinic Info + Logo */}
          <div className="flex flex-col items-start">
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src={logo}
                alt="Dr. Varna's Skin, Hair & Laser Clinic Logo"
                className="h-20 w-20 rounded-full bg-white p-1 shadow-md"
                loading="lazy"
              />
              <div className="flex flex-col">
                <span className="text-primary font-bold text-2xl font-[cursive] leading-6" style={{fontFamily: 'cursive, Poppins, sans-serif'}}>Dr. Varna</span>
                <span className="text-white text-base font-semibold underline decoration-primary decoration-2 mt-1">Dermatologist</span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-4 text-primary">Dr. Varna's Skin, Hair & Laser Clinic</h3>
            <p className="text-gray-300 mb-4">
              Expert Dermatology and Aesthetic Gynecology Care
            </p>
            <div className="space-y-2 text-gray-300">
              <p>Phone: +91 1234567890</p>
              <p>Email: contact@varnaskin.com</p>
              <p>Address: 1st floor, above CumexDiagnostics, Palakottalu, Gayatrisestates, Kurnool - 518002</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-gray-300 hover:text-accent transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Clinic Hours</h3>
            <div className="space-y-2 text-gray-300">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 9:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-gray-300">
          <p>&copy; 2025 Dr. Varna's Skin, Hair & Laser Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
