import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { 
  getDoctors,
  getAvailableSlots,
  checkAvailability, 
  createAppointment,
  type Doctor 
} from "@/services/clinicApi";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    treatment: "",
    date: "",
    time: "",
    doctor_id: ""
  });
  
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  
  const clinic_id = "varna-skin";
  
  // Fetch doctors on component mount
  useEffect(() => {
    const fetchDoctors = async () => {
      setIsLoadingDoctors(true);
      try {
        const doctorsList = await getDoctors(clinic_id);
        setDoctors(doctorsList);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        toast({
          title: "Error loading doctors",
          description: "Failed to load doctors. Please refresh the page.",
          variant: "destructive",
        });
      } finally {
        setIsLoadingDoctors(false);
      }
    };
    
    fetchDoctors();
  }, []);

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

  // Helper function to convert 12-hour time to minutes for comparison
  const timeToMinutes = (time12h: string): number => {
    const [timePart, period] = time12h.split(" ");
    const [hours, minutes] = timePart.split(":").map(Number);
    let hour24 = hours;
    
    if (period === "PM" && hour24 !== 12) {
      hour24 += 12;
    } else if (period === "AM" && hour24 === 12) {
      hour24 = 0;
    }
    
    return hour24 * 60 + minutes;
  };

  // Filter slots based on current time if date is today
  const filterSlotsByCurrentTime = (slots: string[], selectedDate: string): string[] => {
    const today = new Date();
    const selected = new Date(selectedDate + "T00:00:00");
    
    // If selected date is today, filter out past slots
    if (
      today.getFullYear() === selected.getFullYear() &&
      today.getMonth() === selected.getMonth() &&
      today.getDate() === selected.getDate()
    ) {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      
      // Filter slots that are after current time (with 30 min buffer)
      return slots.filter(slot => {
        const slotMinutes = timeToMinutes(slot);
        return slotMinutes > currentMinutes + 30; // 30 min buffer to allow booking
      });
    }
    
    // If selected date is in the future, return all slots
    return slots;
  };

  // Fetch available slots when date or doctor changes (from backend)
  useEffect(() => {
    const fetchSlots = async () => {
      if (formData.date && formData.doctor_id) {
        setIsLoadingSlots(true);
        try {
          const slots = await getAvailableSlots(formData.doctor_id, formData.date, clinic_id);
          // Filter slots based on current time if date is today
          const filteredSlots = filterSlotsByCurrentTime(slots, formData.date);
          setAvailableSlots(filteredSlots);
          // Clear selected time if it's no longer available
          if (formData.time && !filteredSlots.includes(formData.time)) {
            setFormData(prev => ({ ...prev, time: "" }));
          }
        } catch (error) {
          console.error("Error fetching slots:", error);
          setAvailableSlots([]);
        } finally {
          setIsLoadingSlots(false);
        }
      } else {
        setAvailableSlots([]);
      }
    };
    
    fetchSlots();
  }, [formData.date, formData.doctor_id]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.gender.trim() ||
      !formData.treatment.trim() ||
      !formData.date.trim() ||
      !formData.time.trim() ||
      !formData.doctor_id.trim()
    ) {
      toast({
        title: "Please fill all required fields.",
        description: "All fields including doctor selection are mandatory.",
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

    // Phone format validation (must include country code)
    const phoneRegex = /^\+?\d{10,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast({
        title: "Invalid phone number.",
        description: "Please enter a valid phone number with country code (e.g., +91 1234567890).",
        variant: "destructive",
      });
      return;
    }

    // Ensure phone has country code
    const phoneWithCountryCode = formData.phone.startsWith("+") 
      ? formData.phone 
      : `+91${formData.phone.replace(/\D/g, "")}`;

    setIsLoading(true);

    try {
      // Step 1: Check availability
      const availability = await checkAvailability(
        formData.doctor_id,
        formData.date,
        formData.time,
        clinic_id
      );

      if (!availability.available) {
        toast({
          title: "Slot not available",
          description: "This time slot is no longer available. Please select another time.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      // Step 2: Create appointment in clinic app
      const appointmentData = {
        clinic_id,
        doctor_id: formData.doctor_id,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: phoneWithCountryCode,
        gender: formData.gender,
        treatment: formData.treatment,
        date: formData.date,
        time: formData.time,
      };

      const appointmentResponse = await createAppointment(appointmentData);

      if (appointmentResponse.success && appointmentResponse.appointment_id) {
        // Step 3: Also save to Google Sheets as backup
        try {
          await fetch('https://sheetdb.io/api/v1/nntgcivymc6mo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              data: {
                name: formData.name,
                email: formData.email,
                phone: phoneWithCountryCode,
                treatment: formData.treatment,
                date: formData.date,
                time: formData.time,
                appointment_id: appointmentResponse.appointment_id,
                type: "Appointment Booking"
              }
            }),
          });
        } catch (sheetsError) {
          // Log but don't fail - appointment is already created
          console.error("Failed to save to Google Sheets:", sheetsError);
        }

        toast({ 
          title: "Appointment booked successfully!", 
          description: `Your appointment ID is: ${appointmentResponse.appointment_id}. We'll contact you soon to confirm.` 
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          gender: "",
          treatment: "",
          date: "",
          time: "",
          doctor_id: ""
        });
        setAvailableSlots([]);
      } else {
        throw new Error(appointmentResponse.message || "Failed to create appointment");
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Failed to book appointment. Please try again.", 
        variant: "destructive" 
      });
    } finally {
      setIsLoading(false);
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
                  Gender *
                </label>
                <Select 
                  value={formData.gender}
                  onValueChange={(value) => handleSelectChange("gender", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Doctor *
                  {isLoadingDoctors && (
                    <span className="ml-2 text-xs text-gray-500">(Loading...)</span>
                  )}
                </label>
                <Select 
                  value={formData.doctor_id}
                  onValueChange={(value) => handleSelectChange("doctor_id", value)}
                  disabled={isLoadingDoctors}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={
                      isLoadingDoctors 
                        ? "Loading doctors..." 
                        : doctors.length === 0 
                        ? "No doctors available" 
                        : "Select a doctor"
                    } />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.first_name} {doctor.last_name} 
                        {doctor.specialization && ` - ${doctor.specialization}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {doctors.length === 0 && !isLoadingDoctors && (
                  <p className="mt-1 text-xs text-gray-500">No doctors found for this clinic</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Treatment *
                </label>
                <Select 
                  value={formData.treatment}
                  onValueChange={(value) => handleSelectChange("treatment", value)}
                >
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
                  <Select 
                    value={formData.time}
                    onValueChange={(value) => handleSelectChange("time", value)}
                    disabled={!formData.date || !formData.doctor_id}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={
                        !formData.date || !formData.doctor_id 
                          ? "Select date and doctor first" 
                          : isLoadingSlots
                          ? "Loading slots..."
                          : "Select time"
                      } />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoadingSlots ? (
                        <div className="px-2 py-1.5 text-sm text-gray-500 text-center">
                          Loading available slots...
                        </div>
                      ) : availableSlots.length > 0 ? (
                        availableSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-2 py-1.5 text-sm text-gray-500 text-center">
                          No slots available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                  {formData.date && formData.doctor_id && availableSlots.length === 0 && (
                    <p className="mt-1 text-xs text-gray-500">No slots available for this date</p>
                  )}
                </div>
              </div>

              <Button 
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Booking Appointment..." : "Book Appointment"}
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
