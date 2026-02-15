import { Link } from "react-router-dom";
import logo from "../assets/images/logo1.jpg";

const Footer = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Procedures", path: "/specialities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blogs", path: "/blogs" },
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
                alt="Varna Skin, Laser & Hair Transplant Centre Logo"
                className="h-24 w-24 rounded-full bg-white shadow-md object-cover"
                loading="lazy"
              />
              <div className="flex flex-col">
                <span className="text-primary font-bold text-2xl leading-6" style={{fontFamily: 'Dancing Script, cursive'}}>Dr.Anusha</span>
                <span className="text-white text-base font-semibold underline decoration-primary decoration-2 mt-1">Dermatologist</span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-4 text-primary">Varna Skin, Laser & Hair Transplant Centre</h3>
            <p className="text-gray-300 mb-4">
              Expert Dermatology and Aesthetic Gynecology Care
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="flex items-center justify-start mb-4">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <div className="flex ml-4 space-x-3">
                {/* Replace # with actual links later */}
                <a href="https://www.instagram.com/varnaskin/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-300 hover:text-accent text-2xl">
                  {/* Instagram SVG */}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="28" height="28">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5zm5.13.62a1.13 1.13 0 1 1-2.25 0a1.13 1.13 0 0 1 2.25 0z"/>
                  </svg>
                </a>
                <a href="https://www.facebook.com/people/Varna-skin-clinic/61578285915588/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-300 hover:text-accent text-2xl">
                  {/* Facebook SVG */}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="28" height="28">
                    <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788c1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/>
                  </svg>
                </a>
              </div>
            </div>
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

          {/* Clinic Hours & Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Clinic Hours</h3>
            <div className="space-y-2 text-gray-300 mb-6">
              <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
              <p>Sunday: 10:00 AM - 12:00 PM</p>
            </div>
            <div className="space-y-2 text-gray-300">
              <p>Phone: +91 82475 34133</p>
              <p>Email: contact@varnaskin.com</p>
              <p>Address: 1st floor, above CumexDiagnostics, Palakottalu, Gayatrisestates, Kurnool - 518002</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-gray-300">
          <p className="mb-2">
            <Link to="/privacy-policy" className="text-gray-300 hover:text-accent underline mr-4">
              Privacy Policy
            </Link>
            <span className="text-gray-500">|</span>
            <Link to="/terms-and-conditions" className="text-gray-300 hover:text-accent underline ml-4">
              Terms & Conditions
            </Link>
          </p>
          <p>&copy; 2025  Varna's Skin, Hair & Laser Clinic. All rights reserved.</p>
          <p className="mt-2">
            Developed by <a href="https://www.techvitta.in/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">TechVitta Innovations Pvt Ltd. Hyderabad.</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
