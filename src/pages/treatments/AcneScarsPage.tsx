
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const AcneScarsPage = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">Acne & Acne Scars Treatment</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md">
            <CardContent className="p-8">
              <p className="text-[#4B5563] text-base leading-relaxed">
                Welcome to Dr. Varna's Skin, Hair & Laser Clinic, your trusted partner in achieving blemish-free, flawless skin. Led by the esteemed Dr. Anusha, our clinic offers state-of-the-art treatments for acne and acne scars. With a focus on advanced technology and a commitment to delivering exceptional results, we stand as a beacon of hope for those struggling with skin imperfections.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Why Choose Dr. Varna's Skin, Hair & Laser Clinic?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Expertise That Matters</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Dr. Anusha is a distinguished dermatologist renowned for his proficiency in treating acne and acne scars. With years of experience and a deep understanding of dermatological science, he leads our team in providing the highest level of care.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Tailored Treatment Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We recognize that each individual's skin is unique. Our personalized treatment plans are meticulously crafted to address your specific concerns, ensuring a path to clearer, healthier skin.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Cutting-Edge Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Leveraging the latest advancements in dermatological technology, we employ techniques that are at the forefront of the industry. Our treatments are not only effective but also designed for minimal discomfort and downtime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Treatments Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Our Acne & Acne Scars Treatments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Advanced Laser Therapy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Experience the transformative power of laser technology in combating acne. Our advanced laser treatments target the root causes of acne, promoting clearer skin and preventing future breakouts.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Microneedling with PRP</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  This revolutionary treatment combines microneedling with platelet-rich plasma (PRP) to stimulate collagen production, reducing the appearance of acne scars and promoting overall skin rejuvenation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Chemical Peels</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  Our range of specialized chemical peels effectively exfoliates the skin, reducing acne, diminishing scars, and improving overall texture for a smoother complexion.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-[#1E3A8A]">Topical Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#4B5563]">
                  We offer a range of potent creams and serums specifically formulated to treat acne and minimize the appearance of scars, ensuring long-term skin health.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before and After */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Before and After Treatment Results
          </h2>
          <Card className="shadow-md">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#D1D5DB] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">Before Treatment</span>
                  </div>
                </div>
                <div className="hidden md:block w-px h-72 bg-gray-300"></div>
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#F3F4F6] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">After Treatment</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1E3A8A] mb-6">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-lg text-[#4B5563] mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-[#1E3A8A] hover:bg-[#3B82F6] text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AcneScarsPage;
