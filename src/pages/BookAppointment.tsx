import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    date: "",
    time: ""
  });

  const treatments = [
    "Acne & Acne Scars Treatment",
    "Pigmentation Treatment",
    "Skin Whitening",
    "Chemical Peel Treatment",
    "Hydradermabrasion Treatment",
    "Skin Rejuvenation",
    "Stretch Marks",
    "Carbon Toning",
    "Laser Hair Removal",
    "Laser Tattoo Removal",
    "Wrinkles Treatment",
    "Growth Factor Concentrate Therapy",
    "Corn/Wart/Skin Tag Removal by RF",
    "PRP for Face and Hair",
    "Permanent Eyebrows",
    "Laser Toning (Carbon Toning/Hollywood Facial)",
    "Nail Surgery",
    "Earlobe Repair",
    "Antiaging Treatments",
    "Hair Transplantation",
    "Scalp Micropigmentation",
    "Vitiligo Surgeries",
    "MNRF Treatment",
    "Aesthetic Gynecology",
    "Vaginal Rejuvenation",
    "Feminine Wellness"
  ];

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.treatment.trim() ||
      !formData.date.trim() ||
      !formData.time.trim()
    ) {
      toast({
        title: "Please fill all required fields.",
        description: "All fields are mandatory to book an appointment.",
        variant: "destructive",
      });
      return;
    }

    // Name validation: at least 3 characters, only letters and spaces
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    if (!nameRegex.test(formData.name.trim())) {
      toast({
        title: "Invalid name.",
        description: "Please enter a valid name (letters and spaces only, at least 3 characters).",
        variant: "destructive",
      });
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid email address.",
        description: "Please enter a valid email.",
        variant: "destructive",
      });
      return;
    }

    // Phone format validation (10-15 digits, optional +)
    const phoneRegex = /^\+?\d{10,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast({
        title: "Invalid phone number.",
        description: "Please enter a valid phone number.",
        variant: "destructive",
      });
      return;
    }

    // Google Sheets submission
    const data = {
      data: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        treatment: formData.treatment,
        date: formData.date,
        time: formData.time,
        type: "Appointment Booking"
      }
    };

    try {
      const response = await fetch('https://sheetdb.io/api/v1/nntgcivymc6mo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        toast({ 
          title: "Appointment request sent!", 
          description: "We'll contact you soon to confirm your appointment." 
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          treatment: "",
          date: "",
          time: ""
        });
      } else {
        toast({ 
          title: "Error", 
          description: "Failed to submit appointment request. Please try again.", 
          variant: "destructive" 
        });
      }
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to submit appointment request. Please try again.", 
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Book an Appointment</h1>
          <p className="text-lg text-gray-700">
            Schedule your consultation with our expert doctors
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-primary text-center">
                Schedule Your Appointment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+91 1234567890"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Treatment *
                </label>
                <Select onValueChange={(value) => handleSelectChange("treatment", value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a treatment" />
                  </SelectTrigger>
                  <SelectContent>
                    {treatments.map((treatment) => (
                      <SelectItem key={treatment} value={treatment}>
                        {treatment}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <Select onValueChange={(value) => handleSelectChange("time", value)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleSubmit}
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 text-lg"
              >
                Book Appointment
              </Button>

              <div className="text-center text-sm text-gray-600">
                <p>* Required fields</p>
                <p className="mt-2">
                  Our team will contact you within 24 hours to confirm your appointment.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-lg font-semibold text-primary mb-2">Quick Response</h3>
              <p className="text-gray-600">We'll confirm your appointment within 24 hours</p>
            </div>
            <div>
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-lg font-semibold text-primary mb-2">Modern Facility</h3>
              <p className="text-gray-600">State-of-the-art equipment and comfortable environment</p>
            </div>
            <div>
              <div className="text-4xl mb-4">👩‍⚕️</div>
              <h3 className="text-lg font-semibold text-primary mb-2">Expert Doctors</h3>
              <p className="text-gray-600">Experienced specialists in dermatology and aesthetic care</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookAppointment;
