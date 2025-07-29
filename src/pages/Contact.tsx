import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      data: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      }
    };
    try {
      const response = await fetch('https://sheetdb.io/api/v1/nntgcivymc6mo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        toast({ title: "Message sent!", description: "We'll get back to you soon." });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    }
  };

  return (
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700">
            Get in touch with our team for any questions or appointments
          </p>
        </div>
      </header>

      {/* Contact Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                <Card className="bg-white border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary flex items-center">
                      📞 Phone
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">+91 82475 34133</p>
                    <p className="text-sm text-gray-500">Available Monday - Saturday, 10:00 AM - 6:00 PM</p>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary flex items-center">
                      ✉️ Email
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">contact@varnaskin.com</p>
                    <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary flex items-center">
                      📍 Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">1st floor, above CumexDiagnostics</p>
                    <p className="text-gray-700">Palakottalu, Gayatrisestates</p>
                    <p className="text-gray-700">Kurnool - 518002</p>
                    <p className="text-sm text-gray-500">Convenient parking available</p>
                  </CardContent>
                </Card>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-8">
                <div className="rounded-lg shadow-md overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.830786424928!2d78.03616177489839!3d15.81287398483007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5ddb24c87041d%3A0xb85017afa89edd3d!2sVarna%20skin%20laser%20and%20hair%20transplant%20centre!5e0!3m2!1sen!2sin!4v1753774743424!5m2!1sen!2sin"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Varna Skin, Laser & Hair Transplant Centre Location in Kurnool"
                    className="w-full md:h-[400px] h-[300px]"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+91 1234567890"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="How can we help you?"
                      required
                    />
                  </div>

                  <Button 
                    onClick={(e) => handleSubmit(e)}
                    className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 text-lg"
                  >
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Link to Services Page */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p>
            <Link to="/specialities" className="text-primary underline hover:text-accent text-lg">
              Explore our dermatology and hair transplant services
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Contact;
